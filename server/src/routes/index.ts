import { Router } from 'express';
import { authRouter } from './auth.js';
import { documentsRouter } from './documents.js';
import { healthRouter } from './health.js';
import { physicalStorageRouter } from './physicalStorage.js';


export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/documents', documentsRouter);
apiRouter.use('/physical-storage', physicalStorageRouter);

