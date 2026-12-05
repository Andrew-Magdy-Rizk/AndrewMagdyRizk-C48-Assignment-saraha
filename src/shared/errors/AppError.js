export class AppError extends Error { constructor(status, code, message) { super(message); this.status = status; this.code = code; } }
export class ValidationError extends AppError { constructor(message = 'Invalid input') { super(400, 'VALIDATION_ERROR', message); } }
export class AuthError extends AppError { constructor(message = 'Authentication failed') { super(401, 'AUTHENTICATION_ERROR', message); } }
export class NotFoundError extends AppError { constructor(message = 'Resource not found') { super(404, 'NOT_FOUND', message); } }
export class ConflictError extends AppError { constructor(message = 'Conflict') { super(409, 'CONFLICT', message); } }
export class UnsupportedMediaError extends AppError { constructor(message = 'Unsupported media type') { super(415, 'UNSUPPORTED_MEDIA_TYPE', message); } }
