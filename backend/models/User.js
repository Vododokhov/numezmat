import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { runQuery, runInsert } from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

class User {
  constructor(id, username, email, password, role, createdAt, updatedAt) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.password = password;
    this.role = role || 'user';
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  // Хеширование пароля
  static async hashPassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }

  // Создание нового пользователя
  static async create(userData) {
    const hashedPassword = await User.hashPassword(userData.password);
    
    const query = `
      INSERT INTO users (username, email, password, role, created_at, updated_at)
      VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `;
    
    const result = await runInsert(query, [
      userData.username,
      userData.email,
      hashedPassword,
      userData.role || 'user'
    ]);
    
    return result.lastID;
  }

  // Получение пользователя по email
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const rows = await runQuery(query, [email]);
    
    if (rows.length > 0) {
      const user = rows[0];
      return new User(
        user.id,
        user.username,
        user.email,
        user.password,
        user.role,
        user.created_at,
        user.updated_at
      );
    }
    
    return null;
  }

  // Получение пользователя по ID
  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = ?';
    const rows = await runQuery(query, [id]);
    
    if (rows.length > 0) {
      const user = rows[0];
      return new User(
        user.id,
        user.username,
        user.email,
        user.password,
        user.role,
        user.created_at,
        user.updated_at
      );
    }
    
    return null;
  }

  // Проверка пароля
  async validatePassword(plainPassword) {
    return await bcrypt.compare(plainPassword, this.password);
  }

  // Генерация JWT токена
  generateToken() {
    return jwt.sign(
      { id: this.id, email: this.email, role: this.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
  }
}

export default User;