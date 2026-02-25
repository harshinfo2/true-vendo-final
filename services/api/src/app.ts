import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import routes from './routes';
import { env } from './config/env';
import { logger } from './middlewares/logger';
import { errorHandler, notFound } from './middlewares/errorHandler';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());
app.use(logger);
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/v1', routes);
app.use(notFound);
app.use(errorHandler);
