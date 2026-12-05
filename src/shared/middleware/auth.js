import { AuthError } from '../errors/AppError.js';
export const authenticate = (tokens) => (req, res, next) => {
  try { const raw = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1]; if (!raw) throw new Error(); req.user = tokens.verifyAccess(raw); next(); } catch { next(new AuthError()); }
};
