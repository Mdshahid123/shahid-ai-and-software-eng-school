import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import jwt from 'jsonwebtoken';

export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const user = req.user;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ error: 'Course not found' });

    const existing = await Enrollment.findOne({ user: user._id, course: courseId });
    if (existing) return res.status(400).json({ error: 'Already enrolled' });

    // Simulate payment – always succeeds
    const enrollment = new Enrollment({
      user: user._id,
      course: courseId,
      paymentStatus: 'completed',
    });
    await enrollment.save();

    user.enrolledCourses.push(courseId);
    await user.save();

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Enrollment successful',
      token,
      user: { id: user._id, name: user.name, email: user.email, enrolledCourses: user.enrolledCourses },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};