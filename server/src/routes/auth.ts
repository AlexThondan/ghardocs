import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { pool } from '../config/db.js';
import { signAccessToken, signRefreshToken } from '../utils/tokens.js';

export const authRouter = Router();

authRouter.post('/register', async (req, res, next) => {
  try {
    const { familyName, name, email, password } = req.body as {
      familyName?: string;
      name?: string;
      email?: string;
      password?: string;
    };

    if (!familyName || !name || !email || !password) {
      return res.status(400).json({ message: 'Family name, your name, email, and password are required' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const userId = randomUUID();
    await pool.execute(
      'INSERT INTO users (id, family_name, name, email, password_hash) VALUES (?, ?, ?, ?, ?)',
      [userId, familyName, name, email, passwordHash]
    );

    const user = { id: userId, email, familyName };


    res.status(201).json({
      user,
      accessToken: signAccessToken(user),
      refreshToken: signRefreshToken(user)
    });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const [rows] = await pool.execute(
      'SELECT id, email, family_name, password_hash FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    const user = (rows as Array<{ id: string; email: string; family_name: string; password_hash: string }>)[0];

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const payload = { id: user.id, email: user.email, familyName: user.family_name };
    res.json({
      user: payload,
      accessToken: signAccessToken(payload),
      refreshToken: signRefreshToken(payload)
    });
  } catch (error) {

    next(error);
  }
});