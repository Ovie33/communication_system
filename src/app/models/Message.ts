import mongoose, { Schema, Document } from 'mongoose';

interface IMessage extends Document {
  sender: string;
  receiver: string;
  text: string;
  createdAt: Date;
}

const MessageSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.models.Message || mongoose.model('Message', MessageSchema);