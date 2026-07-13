import express from 'express';
import morgan from 'morgan';
import authRouter from './routes/auth.routes.js';
import cookieParser from 'cookie-parser';
import problemRouter from './routes/problem.routes.js';
import leaderboardRoutes from './routes/leaderboard.routes.js';
import aiRoutes from './routes/ai.routes.js';

import cors from 'cors';
const app = express();
app.use(cors({
  origin: "http://localhost:5173", // Vite's default dev port
  credentials: true,
}));
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use('/api/problems', problemRouter);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/ai', aiRoutes);



export default app;