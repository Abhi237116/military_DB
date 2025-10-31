import express from 'express';
import { getPersonnel, addPersonnel } from '../controllers/personnelController.js';

const router = express.Router();

router.get('/', getPersonnel);
router.post('/', addPersonnel);

export default router;
