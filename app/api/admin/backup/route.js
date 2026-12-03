import { execFile } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { promisify } from 'node:util';
import { verifyWhatsAppAdminSession, whatsappAdminCookie } from '@/lib/whatsapp-admin-session';

export const runtime = 'nodejs';
export const maxDuration = 800;
const run = promisify(execFile);
let preparing = false;

function error(message, status) {
  return new Response(message, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

export async function POST(request) {
  const session = request.cookies.get('admin_session')?.value;
  if (!verifyWhatsAppAdminSession(session, request.cookies.get(whatsappAdminCookie)?.value) ||
      JSON.parse(session).backupAccess !== true) {
    return error('Sign in again with a database admin account or the configured admin password to download a backup.', 403);
  }
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return error('Open the backup from the admin dashboard.', 403);
  }
  if (preparing) return error('A backup is being prepared. Please try again after it finishes.', 409);
  preparing = true;
  let dir;
  let streaming = false;
  try {
    dir = await mkdtemp(path.join(tmpdir(), 'oi-backup-'));
    const file = path.join(dir, 'backup.zip');
    await run(process.env.BACKUP_PYTHON || (process.platform === 'win32' ? 'python' : 'python3'),
      [path.join(process.cwd(), 'scripts', 'project_backup.py'), 'create', file],
      { windowsHide: true, timeout: 750000, signal: request.signal });
    const { size } = await stat(file);
    const stream = createReadStream(file);
    stream.once('close', () => rm(dir, { recursive: true, force: true }).catch(() => {}));
    const date = new Date().toISOString().replace(/[:.]/g, '-');
    const response = new Response(Readable.toWeb(stream), { headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="open-intelligence-${date}.zip"`,
      'Content-Length': String(size),
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    } });
    streaming = true;
    return response;
  } catch (cause) {
    const reason = cause.stderr?.trim();
    return error(cause.code === 'ENOENT' ? 'Backup server needs Python 3.' :
      (reason?.startsWith('Backup failed:') ? reason : 'Backup could not finish. Check server configuration and retry.'), 503);
  } finally {
    preparing = false;
    if (dir && !streaming) await rm(dir, { recursive: true, force: true });
  }
}
