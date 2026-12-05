import { ZodError } from 'zod';
import { ValidationError } from '../errors/AppError.js';
export const parse = (schema, data) => { try { return schema.parse(data); } catch (e) { if (e instanceof ZodError) throw new ValidationError(); throw e; } };
