import { Router } from 'express';
import { employeeController } from '../controllers/employee.controller.js';
import { requireAuth } from '../middleware/require-auth.middleware.js';

export const employeeRoutes = Router();

employeeRoutes.get('/departments', employeeController.getDepartments);
employeeRoutes.post('/', requireAuth, employeeController.createEmployee);
