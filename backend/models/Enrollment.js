import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  progress: { type: Number, default: 0 },
  completedLectures: [{ type: mongoose.Schema.Types.ObjectId }],
  paymentStatus: { type: String, enum: ['pending', 'completed'], default: 'completed' },
}, { timestamps: true });

export const Enrollment = mongoose.model('Enrollment', enrollmentSchema);