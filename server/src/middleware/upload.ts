import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { env } from '../config/env.js';

if (!fs.existsSync(env.uploadDir)) {
  fs.mkdirSync(env.uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, env.uploadDir),
  filename: (_req, file, callback) => {
    const stamp = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    callback(null, `${stamp}${path.extname(file.originalname)}`);
  }
});

export const upload = multer({
  storage,
  limits: { fileSize: env.maxUploadMb * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    const allowed = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowed.includes(file.mimetype)) {
      return callback(new Error('Only JPG, PNG, and PDF files are allowed'));
    }
    callback(null, true);
  }
});