import express from 'express';
import cors from 'cors';
import { db } from './db.js';

import unitRoutes from './routes/unitRoutes.js';
import personnelRoutes from './routes/personnelRoutes.js';
import equipmentRoutes from './routes/equipmentRoutes.js';
import maintenanceRoutes from './routes/maintenanceRoutes.js';
import resourceRoutes from './routes/resourceRoutes.js';
import trainingRoutes from './routes/trainingRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

// register routes
app.use('/api/units', unitRoutes);
app.use('/api/personnel', personnelRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/training', trainingRoutes);

app.listen(5000, () => console.log('🚀 Backend running at http://localhost:5000'));
