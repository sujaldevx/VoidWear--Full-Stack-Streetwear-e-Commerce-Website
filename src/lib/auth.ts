import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-prod';

export const signToken  = (payload: object) => jwt.sign(payload, SECRET, { expiresIn: '24h' });
export const verifyToken = (token: string): object | null => {
  try { return jwt.verify(token, SECRET) as object; }
  catch { return null; }
};

export function isAdminRequest(req: NextRequest): boolean {
  const header = req.headers.get('authorization');
  const token  = header?.startsWith('Bearer ') ? header.slice(7)
               : req.cookies.get('admin_token')?.value;
  return !!token && !!verifyToken(token);
}
