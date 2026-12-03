import { Router } from 'express';
import { roleController } from '../controllers/role.controller.js';
import { requireAuth } from '../middleware/require-auth.middleware.js';

export const roleRoutes = Router();

roleRoutes.get('/', roleController.getRoles);
roleRoutes.post('/', requireAuth, roleController.createRole);
