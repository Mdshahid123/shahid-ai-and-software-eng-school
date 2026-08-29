import express from 'express';
import { enrollCourse } from '../controllers/enrollmentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, enrollCourse);

export default router;