import jwt from 'jsonwebtoken';
import { errorResponse } from '../utils/response.js';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return errorResponse(res, 'Akses ditolak. Token autentikasi tidak ditemukan.', 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'sarpras_super_secret_jwt_key_2026_production_ready');
    req.user = decoded;
    next();
  } catch (err) {
    return errorResponse(res, 'Token tidak valid atau telah kedaluwarsa.', 403);
  }
};

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return errorResponse(res, 'Anda tidak memiliki hak akses untuk tindakan ini.', 403);
    }
    next();
  };
};
