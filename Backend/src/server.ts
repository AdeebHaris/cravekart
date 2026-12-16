import express from 'express'
import dotenv from 'dotenv'
import router from './routes/subRoutes.ts';
import cors from 'cors'

dotenv.config();

const app = express();

const allowedOrigins = process.env.FRONTEND_ORIGIN
  ? process.env.FRONTEND_ORIGIN.split(',').map((origin) => origin.trim().replace(/\/$/, ''))
  : [];

app.use(cors({ origin: allowedOrigins.length > 0 ? allowedOrigins : true, credentials: true }));

app.use(express.json());

app.use('/api', router);

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => console.log(`server is running on port ${PORT}`));