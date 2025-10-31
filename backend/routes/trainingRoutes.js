import express from 'express';
import { getTraining, addTraining } from '../controllers/trainingController.js';

const router = express.Router();
router.get('/', getTraining);
router.post('/', addTraining);

export default router;
