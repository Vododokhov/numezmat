#!/usr/bin/env node
// Simple database initialization script that creates a basic SQLite file
// This is a workaround when the sqlite3 package installation fails

const fs = require('fs');
const path = require('path');

// Check if we should use SQLite or PostgreSQL
const DB_TYPE = process.env.DB_TYPE || 'sqlite';
const DB_PATH = process.env.DB_PATH || './database.sqlite';

if (DB_TYPE === 'sqlite') {
  console.log(`Creating SQLite database at ${DB_PATH}`);
  
  // Create an empty database file
  // The actual schema will be created by the application when it first runs
  // This just ensures the file exists
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, '');
    console.log('✅ Empty SQLite database file created successfully');
  } else {
    console.log('ℹ️  SQLite database file already exists');
  }
  
  console.log('✅ Database setup completed');
} else {
  console.log('Switching to PostgreSQL mode - no local file creation needed');
  console.log('Make sure your PostgreSQL server is running and configured properly');
}