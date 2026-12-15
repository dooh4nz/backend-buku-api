import 'reflect-metadata';
import dotenv from 'dotenv';
import app from './app';
import { AppDataSource } from './config/data-source';

dotenv.config();

const PORT = process.env.PORT || 5000;

AppDataSource.initialize()
  .then(() => {
    console.log('✅ Koneksi PostgreSQL via TypeORM berhasil.');
    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Gagal menghubungkan ke database PostgreSQL:', error);
    process.exit(1);
  });