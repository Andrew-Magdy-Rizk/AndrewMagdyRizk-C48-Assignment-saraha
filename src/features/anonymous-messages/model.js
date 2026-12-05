import mongoose from 'mongoose';
const identityRequest = new mongoose.Schema({ _id: { type: mongoose.Schema.Types.ObjectId, auto: true }, status: { type: String, enum: ['pending','accepted','rejected'], required: true }, requestedAt: Date, decidedAt: Date }, { _id: false });
const conversation = new mongoose.Schema({ _id: { type: mongoose.Schema.Types.ObjectId, auto: true }, createdAt: Date }, { _id: false });
const schema = new mongoose.Schema({ senderId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true }, recipientId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true }, text: { type: String, required: true, trim: true }, identityRequest, conversation }, { timestamps: true });
schema.index({ recipientId: 1, createdAt: -1 }); schema.index({ 'conversation._id': 1 });
export const AnonymousMessage = mongoose.model('AnonymousMessage', schema);
