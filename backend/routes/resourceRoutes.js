import express from 'express';
import { getResources, addResource } from '../controllers/resourceController.js';

const router = express.Router();

router.get('/', getResources);
router.post('/', addResource);

export default router;
