import mongoose from 'mongoose';
const schema = new mongoose.Schema({ username: { type: String, required: true, unique: true }, usernameNormalized: { type: String, required: true, unique: true }, email: { type: String, required: true, unique: true }, passwordHash: { type: String, required: true } }, { timestamps: true });
export const User = mongoose.model('User', schema);
