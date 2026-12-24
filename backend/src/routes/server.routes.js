import { Router } from 'express';
import * as serverController from '../controllers/server.controller.js';
import authenticate from '../middleware/authenticate.js';

const router = Router();

router.post('/', authenticate, serverController.createServer);

export default router;
