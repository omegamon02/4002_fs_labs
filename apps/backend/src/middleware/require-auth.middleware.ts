import { getAuth } from '@clerk/express';
import type { RequestHandler } from 'express';

export const requireAuth: RequestHandler = (request, response, next) => {
  if (!getAuth(request).userId) {
    response.status(401).json({ message: 'Authentication is required.' });
    return;
  }

  next();
};
