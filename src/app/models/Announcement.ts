import mongoose, { Schema, Document } from 'mongoose';

interface IAnnouncement extends Document {
  title: string;
  content: string;
  createdBy: string;
  createdAt: Date;
}

const AnnouncementSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true},
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Announcement || mongoose.model<IAnnouncement>('Announcement', AnnouncementSchema);


