import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import { initDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import itemRoutes from './routes/items.js';
import historyRoutes from './routes/history.js';

dotenv.config();

// Для работы с __dirname в ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(helmet()); // Защита заголовков
app.use(cors()); // Разрешение кросс-доменных запросов
app.use(express.json({ limit: '10mb' })); // Парсинг JSON
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // Парсинг URL-encoded данных

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 100, // ограничение каждого IP до 100 запросов за windowMs
  message: 'Слишком много запросов с этого IP, повторите попытку позже.'
});
app.use(limiter);

// Сервировка статических файлов
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

let server;

// Инициализация базы данных и запуск сервера
initDB()
  .then(() => {
    console.log('✅ База данных успешно инициализирована');

    // Маршруты API
    app.use('/api/auth', authRoutes);
    app.use('/api/items', itemRoutes);
    app.use('/api/history', historyRoutes);

    // Обработка ошибок
    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({ error: 'Что-то пошло не так!' });
    });

    // Запуск сервера
    server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Сервер запущен на порту ${PORT}`);
      console.log(`🌍 Доступен по адресу http://localhost:${PORT}`);
      console.log(`📂 Загрузки файлов в: ${process.env.UPLOAD_PATH || './public/uploads'}`);
    });

    // Обработка ошибки при занятом порте
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`❌ Порт ${PORT} уже используется. Пожалуйста, закройте другое приложение, использующее этот порт.`);
        process.exit(1);
      } else {
        console.error('❌ Ошибка сервера:', err);
        process.exit(1);
      }
    });
  })
  .catch(err => {
    console.error('❌ Ошибка инициализации базы данных:', err);
    process.exit(1);
  });

// Обработка SIGINT для корректного завершения
process.on('SIGINT', () => {
  console.log('\nПолучен сигнал SIGINT. Завершение работы...');
  if (server) {
    server.close(() => {
      console.log('HTTP сервер корректно закрыт.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
});