import express from 'express';
import cors from 'cors';
import { healthRoute } from './routes/health.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', healthRoute);

app.get('/', (_req, res) => {
  res.status(200).json({ message: 'Backend service is running' });
});

export default app;