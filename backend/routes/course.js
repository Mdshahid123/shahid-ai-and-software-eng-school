import express from 'express';
import { getCoursePublic, getCourseFull } from '../controllers/courseController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/:id', getCoursePublic);
router.get('/:id/full', protect, getCourseFull);

export default router;