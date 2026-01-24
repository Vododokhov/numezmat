import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const DB_TYPE = process.env.DB_TYPE || 'sqlite';

async function runMigrations() {
  console.log('Запуск миграций...');

  if (DB_TYPE === 'postgres') {
    // Миграции для PostgreSQL
    const { Pool } = pg;
    const pool = new Pool({
      user: process.env.DB_USER || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      database: process.env.DB_NAME || 'numismatics_crm',
      password: process.env.DB_PASSWORD || 'password',
      port: parseInt(process.env.DB_PORT) || 5432,
    });

    try {
      // Пример миграции - добавление нового поля
      // await pool.query("ALTER TABLE collectible_items ADD COLUMN IF NOT EXISTS category VARCHAR(100);");

      console.log('✅ Миграции PostgreSQL успешно выполнены');
      await pool.end();
    } catch (err) {
      console.error('❌ Ошибка при выполнении миграций PostgreSQL:', err);
      await pool.end();
      process.exit(1);
    }
  } else {
    // Миграции для SQLite
    const sqlitePath = process.env.DB_PATH || './database.sqlite';
    
    const db = await open({
      filename: sqlitePath,
      driver: sqlite3.Database,
    });

    try {
      // Пример миграции - добавление нового поля
      // await db.exec("ALTER TABLE collectible_items ADD COLUMN category TEXT;");

      console.log('✅ Миграции SQLite успешно выполнены');
      await db.close();
    } catch (err) {
      console.error('❌ Ошибка при выполнении миграций SQLite:', err);
      await db.close();
      process.exit(1);
    }
  }
}

runMigrations();