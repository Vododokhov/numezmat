import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const DB_TYPE = process.env.DB_TYPE || 'sqlite';

async function setupDatabase() {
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

    try {
      // Создание таблиц
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          username VARCHAR(255) NOT NULL UNIQUE,
          email VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          role VARCHAR(50) DEFAULT 'user',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS collectible_items (
          id SERIAL PRIMARY KEY,
          user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
          type VARCHAR(50) NOT NULL,
          name VARCHAR(255) NOT NULL,
          description TEXT,
          year INTEGER,
          denomination VARCHAR(100),
          country VARCHAR(100),
          condition VARCHAR(50),
          market_price DECIMAL(10, 2),
          notes TEXT,
          front_image VARCHAR(500),
          back_image VARCHAR(500),
          tags TEXT,
          is_favorite BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS history_log (
          id SERIAL PRIMARY KEY,
          user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
          item_id INTEGER REFERENCES collectible_items(id) ON DELETE CASCADE,
          action VARCHAR(50) NOT NULL,
          table_name VARCHAR(100) NOT NULL,
          old_value JSONB,
          new_value JSONB,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log('✅ Таблицы PostgreSQL успешно созданы');
      await pool.end();
    } catch (err) {
      console.error('❌ Ошибка при создании таблиц PostgreSQL:', err);
      await pool.end();
      process.exit(1);
    }
  } else {
    // Настройка SQLite
    const sqlitePath = process.env.DB_PATH || './database.sqlite';
    
    const db = await open({
      filename: sqlitePath,
      driver: sqlite3.Database,
    });

    try {
      // Создание таблиц
      await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT NOT NULL UNIQUE,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          role TEXT DEFAULT 'user',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await db.exec(`
        CREATE TABLE IF NOT EXISTS collectible_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          type TEXT NOT NULL,
          name TEXT NOT NULL,
          description TEXT,
          year INTEGER,
          denomination TEXT,
          country TEXT,
          condition TEXT,
          market_price REAL,
          notes TEXT,
          front_image TEXT,
          back_image TEXT,
          tags TEXT,
          is_favorite BOOLEAN DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        );
      `);

      await db.exec(`
        CREATE TABLE IF NOT EXISTS history_log (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          item_id INTEGER,
          action TEXT NOT NULL,
          table_name TEXT NOT NULL,
          old_value TEXT,
          new_value TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
          FOREIGN KEY (item_id) REFERENCES collectible_items (id) ON DELETE CASCADE
        );
      `);

      console.log('✅ Таблицы SQLite успешно созданы');
      await db.close();
    } catch (err) {
      console.error('❌ Ошибка при создании таблиц SQLite:', err);
      await db.close();
      process.exit(1);
    }
  }
}

setupDatabase();