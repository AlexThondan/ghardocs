import { Router } from 'express';
import { randomUUID } from 'crypto';
import { pool } from '../config/db.js';
import { authRequired } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { createShareToken } from '../utils/tokens.js';

export const documentsRouter = Router();

documentsRouter.use(authRequired);

documentsRouter.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM documents WHERE user_id = ? ORDER BY created_at DESC',
      [req.user?.id]
    );
    res.json({ documents: rows });
  } catch (error) {
    next(error);
  }
});

documentsRouter.post('/', upload.single('file'), async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: 'A document file is required' });
    }

    const body = req.body as Record<string, string>;
    const documentId = randomUUID();
    await pool.execute(
      `INSERT INTO documents
      (id, user_id, family_member_id, title, category, doc_number, issue_date, expiry_date, issuing_authority, notes, file_name, file_path, mime_type, tags, starred)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)` ,
      [
        documentId,
        req.user?.id,
        body.familyMemberId ?? null,
        body.title,
        body.category,
        body.docNumber ?? null,
        body.issueDate ?? null,
        body.expiryDate ?? null,
        body.issuingAuthority ?? null,
        body.notes ?? null,
        file.originalname,
        file.path,
        file.mimetype,
        JSON.stringify((body.tags ?? '').split(',').filter(Boolean)),
        0
      ]
    );

    res.status(201).json({ message: 'Document saved' });
  } catch (error) {
    next(error);
  }
});

documentsRouter.post('/:id/share', async (_req, res, next) => {
  try {
    const token = createShareToken();
    res.status(201).json({ token, expiresIn: '24h' });
  } catch (error) {
    next(error);
  }
});