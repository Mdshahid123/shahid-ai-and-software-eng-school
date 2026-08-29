import mongoose from 'mongoose';

const lectureSchema = new mongoose.Schema({
  lectureTitle: String,
  lectureDescription: String,
  videoUrl: String,
  videoDuration: String,
});

const moduleSchema = new mongoose.Schema({
  moduleTitle: String,
  moduleDescription: String,
  lectures: [lectureSchema],
});

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  courseDescription: String,
  longDescription: String,
  image: String,
  price: Number,
  originalPrice: Number,
  duration: String,
  level: String,
  category: String,
  whatYouLearn: [String],
  requirements: [String],
  syllabus: [moduleSchema],
  instructor: {
    name: String,
    bio: String,
    profilePicture: String,
  },
}, { timestamps: true });

export const Course = mongoose.model('Course', courseSchema);