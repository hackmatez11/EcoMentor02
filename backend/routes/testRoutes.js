import express from 'express';
import { 
  createTest, 
  generateAITest, 
  getTests, 
  getTestById, 
  submitTest, 
  getSubmissions 
} from '../controllers/testController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Create test (teachers only)
router.post('/', authenticate, authorize('teacher', 'admin'), createTest);

// Generate AI test (teachers only)
router.post('/generate-ai', authenticate, authorize('teacher', 'admin'), generateAITest);

// Get all tests
router.get('/', authenticate, getTests);

// Get specific test
router.get('/:id', authenticate, getTestById);

// Submit test (students only)
router.post('/:testId/submit', authenticate, authorize('student'), submitTest);

// Get submissions for a test
router.get('/:testId/submissions', authenticate, getSubmissions);

export default router;
