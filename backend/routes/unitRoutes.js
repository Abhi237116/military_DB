import express from 'express';
import { getUnits, addUnit } from '../controllers/unitController.js';
const router = express.Router();

router.get('/', getUnits);
router.post('/', addUnit);

export default router;
