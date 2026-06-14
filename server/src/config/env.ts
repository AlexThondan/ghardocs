import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// repo root = <repoRoot>/server/src/config -> go up 3 levels
const projectRoot = path.resolve(__dirname, '../../../');

function resolveUploadDir(): string {
  const configured = process.env.UPLOAD_DIR;
  if (!configured || configured.trim() === '') return path.join(projectRoot, 'uploads');

  // If absolute path, use as-is; otherwise resolve relative to repo root.
  if (path.isAbsolute(configured)) return configured;
  return path.join(projectRoot, configured);
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: process.env.JWT_SECRET ?? 'dev-secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret',
  uploadDir: resolveUploadDir(),
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB ?? 10)
};
