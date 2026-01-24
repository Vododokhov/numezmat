import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Определение типа базы данных из переменной окружения
const DB_TYPE = process.env.DB_TYPE || 'sqlite'; // По умолчанию используем SQLite

let db;

// Инициализация базы данных в зависимости от типа
export const initDB = async () => {
  if (DB_TYPE === 'postgres') {
    // Настройка PostgreSQL
    const { Pool } = pg;
    const pool = new Pool({
      user: process.env.DB_USER || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      database: process.env.DB_NAME || 'numismatics_crm',
      password: process.env.DB_PASSWORD || 'password',
      port: parseInt(process.env.DB_PORT) || 5432,
    });

    // Проверка подключения
    try {
      await pool.query('SELECT NOW()');
      console.log('Подключено к PostgreSQL');
    } catch (err) {
      console.error('Ошибка подключения к PostgreSQL:', err);
      throw err;
    }

    db = pool;
  } else {
    // Настройка SQLite (по умолчанию)
    const sqlitePath = process.env.DB_PATH || './database.sqlite';
    
    try {
      db = await open({
        filename: sqlitePath,
        driver: sqlite3.Database,
      });
      
      console.log('Подключено к SQLite');
    } catch (err) {
      console.error('Ошибка подключения к SQLite:', err);
      throw err;
    }
  }

  return db;
};

// Функция для выполнения SQL запросов
export const runQuery = async (query, params = []) => {
  if (DB_TYPE === 'postgres') {
    // Для PostgreSQL используем параметризованные запросы
    const res = await db.query(query, params);
    return res.rows;
  } else {
    // Для SQLite используем библиотеку sqlite
    if (query.trim().toUpperCase().startsWith('SELECT')) {
      // Если это SELECT запрос
      return await db.all(query, params);
    } else {
      // Если это INSERT, UPDATE, DELETE
      return await db.run(query, params);
    }
  }
};

// Функция для выполнения запроса с возвратом ID последней вставленной строки
export const runInsert = async (query, params = []) => {
  if (DB_TYPE === 'postgres') {
    const res = await db.query(query, params);
    return res.rows;
  } else {
    const result = await db.run(query, params);
    return { lastID: result.lastID };
  }
};

export default db;