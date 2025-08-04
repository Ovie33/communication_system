import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || '8A$k@1fB*Z9^Lm0X!Qp';

export function signJwt(payload: any) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

export function verifyJwt(token: string) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}