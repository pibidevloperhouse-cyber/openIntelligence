"""Private, read-only project backup. The web route supplies environment variables."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from urllib.parse import quote, unquote, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from urllib.error import HTTPError
from zipfile import ZIP_DEFLATED, ZipFile


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


http = build_opener(NoRedirect)
INVENTORY = """
SELECT json_build_object(
  'buckets', (SELECT coalesce(json_agg(b ORDER BY b.id), '[]') FROM storage.buckets b),
  'objects', (SELECT coalesce(json_agg(json_build_object(
    'bucket', bucket_id, 'name', name, 'id', id, 'version', version,
    'updated_at', updated_at, 'metadata', metadata) ORDER BY bucket_id, name), '[]')
    FROM storage.objects))
"""


def pg(tool, args, env):
    directory = os.getenv('BACKUP_PG_BIN')
    binary = shutil.which(str(Path(directory) / tool) if directory else tool)
    if not binary:
        raise ValueError('Install PostgreSQL client tools on the backup server.')
    result = subprocess.run([binary, *args], env=env, capture_output=True)
    if result.returncode:
        raise ValueError(f'{tool} failed. Check database access, permissions and PostgreSQL client version.')
    return result.stdout


def pg_environment():
    db = urlsplit(os.environ['DIRECT_URL'])
    return {**os.environ, 'PGHOST': db.hostname, 'PGPORT': str(db.port or 5432),
            'PGDATABASE': unquote(db.path[1:]), 'PGUSER': unquote(db.username),
            'PGPASSWORD': unquote(db.password), 'PGSSLMODE': 'require',
            'PGCONNECT_TIMEOUT': '20', 'PGOPTIONS': '-c default_transaction_read_only=on'}


def inventory(env):
    return json.loads(pg('psql', ['-XAtw', '-v', 'ON_ERROR_STOP=1', '-c', INVENTORY], env))


def transfer(source, destination=None):
    digest = hashlib.sha256()
    size = 0
    while chunk := source.read(1024 * 1024):
        digest.update(chunk)
        size += len(chunk)
        if destination:
            destination.write(chunk)
    return {'size': size, 'sha256': digest.hexdigest()}


def add_entry(archive, name, source):
    with archive.open(name, 'w', force_zip64=True) as writer:
        return transfer(source, writer)


def verify(file):
    with ZipFile(file) as archive:
        manifest = json.loads(archive.read('manifest.json'))
        entries = manifest['entries']
        expected = {'database.dump', 'RECOVERY.md'} | {o['entry'] for o in manifest['objects']}
        if (manifest['format'] != 1 or set(entries) != expected or
                sorted(archive.namelist()) != sorted([*entries, 'manifest.json'])):
            raise ValueError('Invalid backup contents.')
        for name, recorded in entries.items():
            with archive.open(name) as reader:
                if transfer(reader) != recorded:
                    raise ValueError('Archive checksum verification failed.')
    return manifest


def create(file):
    env = pg_environment()
    url = os.environ['NEXT_PUBLIC_SUPABASE_URL'].rstrip('/')
    if urlsplit(url).scheme != 'https':
        raise ValueError('Configure the HTTPS Supabase project URL.')
    key = os.environ['SUPABASE_SERVICE_ROLE_KEY']
    before = inventory(env)
    entries = {}
    with tempfile.TemporaryDirectory(dir=file.parent) as temp:
        db = Path(temp) / 'database.dump'
        pg('pg_dump', ['-w', '-Fc', '--lock-wait-timeout=30s', '-f', str(db)], env)
        pg('pg_restore', ['--list', str(db)], env)
        partial = Path(temp) / 'building.zip'
        with ZipFile(partial, 'x', compression=ZIP_DEFLATED, compresslevel=1) as archive:
            with db.open('rb') as reader:
                entries['database.dump'] = add_entry(archive, 'database.dump', reader)
            for index, obj in enumerate(before['objects']):
                key_path = quote(obj['bucket'], safe='') + '/' + quote(obj['name'], safe='/')
                request = Request(url + '/storage/v1/object/authenticated/' + key_path,
                                  headers={'Authorization': 'Bearer ' + key, 'apikey': key})
                name = f'objects/{index:09d}'
                with http.open(request, timeout=90) as reader:
                    entries[name] = add_entry(archive, name, reader)
                size = (obj['metadata'] or {}).get('size')
                if size is not None and entries[name]['size'] != int(size):
                    raise ValueError('A stored file had an unexpected size. Retry the backup.')
                obj['entry'] = name
            after = inventory(env)
            if (before['buckets'] != after['buckets'] or
                    [{k: v for k, v in o.items() if k != 'entry'} for o in before['objects']] != after['objects']):
                raise ValueError('Storage changed during backup. Retry the download.')
            with Path(__file__).with_name('backup-recovery.md').open('rb') as reader:
                entries['RECOVERY.md'] = add_entry(archive, 'RECOVERY.md', reader)
            archive.writestr('manifest.json', json.dumps({
                'format': 1, 'project': url, 'created': datetime.now(timezone.utc).isoformat(),
                **before, 'entries': entries}, ensure_ascii=False))
        verify(partial)
        if file.exists():
            raise ValueError('Destination already exists.')
        os.link(partial, file)


def restore_files(file):
    manifest = verify(file)
    target = os.environ['RECOVERY_SUPABASE_URL'].rstrip('/')
    host = urlsplit(target)
    if (host.scheme != 'https' or host.path or host.username or host.query or host.fragment
            or host.hostname == urlsplit(manifest['project']).hostname):
        raise ValueError('Choose a separate HTTPS recovery project.')
    key = os.environ['RECOVERY_SERVICE_ROLE_KEY']
    headers = {'Authorization': 'Bearer ' + key, 'apikey': key}
    with ZipFile(file) as archive:
        for obj in manifest['objects']:
            path = quote(obj['bucket'], safe='') + '/' + quote(obj['name'], safe='/')
            endpoint = target + '/storage/v1/object/'
            record = manifest['entries'][obj['entry']]
            def read_remote():
                with http.open(Request(endpoint + 'authenticated/' + path, headers=headers), timeout=90) as reader:
                    return transfer(reader)
            try:
                existing = read_remote()
            except HTTPError as exc:
                detail = exc.read(8192)
                if exc.code != 404 and not (exc.code == 400 and
                        str(json.loads(detail).get('statusCode')) == '404'):
                    raise
            else:
                if existing != record:
                    raise ValueError('Recovery file already exists with different contents.')
                continue
            metadata = obj['metadata'] or {}
            upload_headers = {**headers, 'Content-Type': metadata.get('mimetype') or 'application/octet-stream',
                              'Content-Length': str(record['size']), 'x-upsert': 'false'}
            if metadata.get('cacheControl'):
                upload_headers['Cache-Control'] = metadata['cacheControl']
            with archive.open(obj['entry']) as reader:
                upload = Request(endpoint + path, data=reader, method='POST', headers=upload_headers)
                with http.open(upload, timeout=180):
                    pass
            if read_remote() != record:
                raise ValueError('Restored file checksum mismatch.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['create', 'verify', 'restore-files'])
    parser.add_argument('archive', type=Path)
    args = parser.parse_args()
    try:
        if args.action == 'create':
            create(args.archive)
        elif args.action == 'restore-files':
            restore_files(args.archive)
        else:
            result = verify(args.archive)
            print(f"Verified database archive and {len(result['objects'])} storage files.")
    except Exception as exc:
        if args.action != 'create':
            print(f'Recovery stopped ({type(exc).__name__}): {exc}', file=sys.stderr)
            sys.exit(1)
        # Only our fixed validation messages may be returned to the browser.
        message = str(exc) if type(exc) is ValueError and exc.__traceback__.tb_next else ''
        safe = ('Install PostgreSQL', 'psql failed.', 'pg_dump failed.', 'pg_restore failed.',
                'A stored file', 'Storage changed', 'Configure the HTTPS')
        print('Backup failed: ' + (message if message.startswith(safe) else
              'Could not complete verification or transfer. Check configuration and retry.'), file=sys.stderr)
        sys.exit(1)
