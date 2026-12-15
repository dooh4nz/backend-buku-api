import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes';
import bookRoutes from './routes/book.routes';
import { errorHandler } from './middlewares/error.middleware';

const app: Application = express();

// 1. CORS (Diizinkan lintas origin agar siap untuk Frontend Web & Mobile di tugas berikutnya)
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 2. Middleware Logger HTTP
app.use(morgan('dev'));

// 3. Body Parser JSON
app.use(express.json());

// 4. Health Check Route
app.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'API Sistem Manajemen Data Buku aktif dan berjalan.',
  });
});

// 5. Routing Utama
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

// 6. Handler 404 Not Found
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan.',
  });
});

// 7. Middleware Penanganan Error Terpusat
app.use(errorHandler);

export default app;