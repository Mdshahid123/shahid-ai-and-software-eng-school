import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';

export const getCoursePublic = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCourseFull = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });

    const enrolled = await Enrollment.findOne({ user: req.user._id, course: course._id });
    if (!enrolled) return res.status(403).json({ error: 'Not enrolled' });

    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};