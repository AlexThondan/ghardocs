import { Router } from 'express';
import { randomUUID } from 'crypto';
import { pool } from '../config/db.js';
import { authRequired } from '../middleware/auth.js';
import type { AuthenticatedRequest } from '../middleware/auth.js';

export const physicalStorageRouter = Router();


physicalStorageRouter.use(authRequired);

physicalStorageRouter.get('/', async (req: AuthenticatedRequest, res, next) => {
  try {

    const values = [req.user!.id] as any[];
    const [rows] = await pool.execute(
      'SELECT id, location_text, location_note FROM family_storage_locations WHERE user_id = ? LIMIT 1',
      values
    );


    const row = (rows as Array<{ id: string; location_text: string; location_note: string | null }>)[0];

    if (!row) {
      return res.json({ locationText: '', locationNote: '' });
    }

    res.json({
      locationText: row.location_text,
      locationNote: row.location_note ?? ''
    });
  } catch (error) {
    next(error);
  }
});

physicalStorageRouter.post('/', async (req: AuthenticatedRequest, res, next) => {
  try {
    const body = req.body as { locationText?: string; locationNote?: string };

    const locationText = (body.locationText ?? '').trim();

    if (!locationText) {
      return res.status(400).json({ message: 'Location text is required' });
    }

    const userId = req.user!.id;



    const values = [userId] as any[];
    const [existingRows] = await pool.execute(
      'SELECT id FROM family_storage_locations WHERE user_id = ? LIMIT 1',
      values
    );



    const existing = (existingRows as Array<{ id: string }>)[0];

    if (!existing) {
      const id = randomUUID();
      await pool.execute(
        'INSERT INTO family_storage_locations (id, user_id, location_text, location_note) VALUES (?, ?, ?, ?)',
        [id, userId, locationText, body.locationNote ?? null]
      );
    } else {
      await pool.execute(
        'UPDATE family_storage_locations SET location_text = ?, location_note = ? WHERE user_id = ?',
        [locationText, body.locationNote ?? null, userId]
      );
    }

    res.status(201).json({ message: 'Saved' });
  } catch (error) {
    next(error);
  }
});

