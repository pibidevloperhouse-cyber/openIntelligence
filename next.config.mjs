/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  outputFileTracingIncludes: { '/api/admin/backup': ['./scripts/project_backup.py', './scripts/backup-recovery.md'] },
  allowedDevOrigins: [
    "localhost",
    "192.168.1.7",
    "*.ngrok-free.app",   // ngrok free tier domain
    "*.ngrok.io",
  ]
};

export default nextConfig;
