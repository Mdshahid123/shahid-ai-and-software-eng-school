import axios from 'axios';
import { Course } from '../models/Course.js';

export const askAI = async (req, res) => {
  try {
    const { query, courseId } = req.body;
    if (!query || !courseId) {
      return res.status(400).json({ error: 'Missing query or courseId' });
    }

    const course = await Course.findById(courseId).select('syllabus courseName');
    if (!course) return res.status(404).json({ error: 'Course not found' });

    const payload = {
      query,
      courseName: course.courseName,
      syllabus: course.syllabus,
    };

    const pythonRes = await axios.post(`${process.env.AI_SERVICE_URL}/ask`, payload, {
      timeout: 10000,
    });

    res.json(pythonRes.data);
  } catch (err) {
    console.error('AI error:', err.message);
    res.status(500).json({ error: 'AI service unavailable' });
  }
};