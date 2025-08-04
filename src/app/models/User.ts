
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  avatar: string;
  role: 'student' | 'lecturer' | 'admin';
}

const UserSchema: Schema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String },
  role: { type: String, enum: ['student', 'lecturer', 'admin'], default: 'student' },
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);