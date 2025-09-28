import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { ENV } from './config/env.js';
import healthRouter from './routes/health.route.js';
import authRouter from "./routes/auth.route.js"

const app = express();

//Genel middleware'lar
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

//Cors: frontend ile cookie paylaşımı için crediantals:true

app.use(
  cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
  })
);

//Rotalar
app.use('/health', healthRouter);
app.use("/api/auth",authRouter);
//Basit kök
app.get('/', (_req, res) => {
  res.status(200).json({ ok: true, service: 'login-form2 API' });
});
export default app;
