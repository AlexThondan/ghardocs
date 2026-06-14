import { randomUUID } from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signAccessToken(user: { id: string; email: string }) {
  return jwt.sign({ email: user.email }, env.jwtSecret, { subject: user.id, expiresIn: '24h' });
}

export function signRefreshToken(user: { id: string; email: string }) {
  return jwt.sign({ email: user.email }, env.jwtRefreshSecret, { subject: user.id, expiresIn: '30d' });
}

export function createShareToken() {
  return randomUUID();
}