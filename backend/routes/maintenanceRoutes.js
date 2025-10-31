import express from 'express';
import { getMaintenance, addMaintenance } from '../controllers/maintenanceController.js';

const router = express.Router();
router.get('/', getMaintenance);
router.post('/', addMaintenance);

export default router;
