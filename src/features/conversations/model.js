import mongoose from 'mongoose';
const attachment = new mongoose.Schema({ bytes: { type: Buffer, required: true, select: false }, originalName: String, contentType: String, size: Number, downloadName: String }, { _id: false });
const schema = new mongoose.Schema({ conversationId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true }, authorId: { type: mongoose.Schema.Types.ObjectId, required: true }, text: { type: String, trim: true, default: '' }, attachment }, { timestamps: true });
schema.index({ conversationId: 1, createdAt: 1, _id: 1 }); export const ConversationMessage = mongoose.model('ConversationMessage', schema);
