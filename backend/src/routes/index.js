import { Router } from 'express';
import authRoutes from './auth.routes.js';
import serverRoutes from './server.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/servers', serverRoutes);

export default router;
