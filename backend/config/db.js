import betterSqlite3 from 'better-sqlite3';
const { Database } = betterSqlite3;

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
      db = new Database(sqlitePath);
      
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
    // Для SQLite используем better-sqlite3
    if (query.trim().toUpperCase().startsWith('SELECT')) {
      // Если это SELECT запрос
      return db.prepare(query).all(...params);
    } else {
      // Если это INSERT, UPDATE, DELETE
      return db.prepare(query).run(...params);
    }
  }
};

// Функция для выполнения запроса с возвратом ID последней вставленной строки
export const runInsert = async (query, params = []) => {
  if (DB_TYPE === 'postgres') {
    const res = await db.query(query, params);
    return res.rows;
  } else {
    const result = db.prepare(query).run(...params);
    return { lastID: result.lastInsertRowid };
  }
};

export default db;