import { runQuery, runInsert } from '../config/db.js';

class CollectibleItem {
  constructor(
    id,
    userId,
    type,
    name,
    description,
    year,
    denomination,
    country,
    condition,
    marketPrice,
    notes,
    frontImage,
    backImage,
    tags,
    isFavorite,
    createdAt,
    updatedAt
  ) {
    this.id = id;
    this.userId = userId;
    this.type = type;
    this.name = name;
    this.description = description;
    this.year = year;
    this.denomination = denomination;
    this.country = country;
    this.condition = condition;
    this.marketPrice = marketPrice;
    this.notes = notes;
    this.frontImage = frontImage;
    this.backImage = backImage;
    this.tags = tags;
    this.isFavorite = isFavorite;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  // Создание нового предмета коллекции
  static async create(itemData) {
    const query = `
      INSERT INTO collectible_items (
        user_id, type, name, description, year, denomination, country, 
        condition, market_price, notes, front_image, back_image, tags, is_favorite,
        created_at, updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `;

    const result = await runInsert(query, [
      itemData.userId,
      itemData.type,
      itemData.name,
      itemData.description,
      itemData.year,
      itemData.denomination,
      itemData.country,
      itemData.condition,
      itemData.marketPrice,
      itemData.notes,
      itemData.frontImage,
      itemData.backImage,
      itemData.tags,
      itemData.isFavorite
    ]);

    return result.lastID;
  }

  // Получение всех предметов пользователя
  static async findAllByUser(userId, filters = {}) {
    let query = 'SELECT * FROM collectible_items WHERE user_id = ?';
    const params = [userId];

    // Добавляем фильтры, если они предоставлены
    if (filters.type) {
      query += ' AND type = ?';
      params.push(filters.type);
    }

    if (filters.search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    if (filters.country) {
      query += ' AND country = ?';
      params.push(filters.country);
    }

    if (filters.yearFrom) {
      query += ' AND year >= ?';
      params.push(filters.yearFrom);
    }

    if (filters.yearTo) {
      query += ' AND year <= ?';
      params.push(filters.yearTo);
    }

    if (filters.condition) {
      query += ' AND condition = ?';
      params.push(filters.condition);
    }

    if (filters.isFavorite) {
      query += ' AND is_favorite = 1';
    }

    query += ' ORDER BY created_at DESC';

    const rows = await runQuery(query, params);

    return rows.map(row => new CollectibleItem(
      row.id,
      row.user_id,
      row.type,
      row.name,
      row.description,
      row.year,
      row.denomination,
      row.country,
      row.condition,
      row.market_price,
      row.notes,
      row.front_image,
      row.back_image,
      row.tags,
      row.is_favorite,
      row.created_at,
      row.updated_at
    ));
  }

  // Получение конкретного предмета по ID
  static async findById(id, userId) {
    const query = 'SELECT * FROM collectible_items WHERE id = ? AND user_id = ?';
    const rows = await runQuery(query, [id, userId]);

    if (rows.length > 0) {
      const item = rows[0];
      return new CollectibleItem(
        item.id,
        item.user_id,
        item.type,
        item.name,
        item.description,
        item.year,
        item.denomination,
        item.country,
        item.condition,
        item.market_price,
        item.notes,
        item.front_image,
        item.back_image,
        item.tags,
        item.is_favorite,
        item.created_at,
        item.updated_at
      );
    }

    return null;
  }

  // Обновление предмета коллекции
  static async update(id, userId, updateData) {
    const fields = [];
    const params = [];

    Object.keys(updateData).forEach(key => {
      if (key !== 'id' && key !== 'userId' && key !== 'createdAt' && key !== 'updatedAt') {
        fields.push(`${key} = ?`);
        params.push(updateData[key]);
      }
    });

    params.push(id);
    params.push(userId);

    const query = `UPDATE collectible_items SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?`;
    
    await runQuery(query, params);
    return id;
  }

  // Удаление предмета коллекции
  static async delete(id, userId) {
    const query = 'DELETE FROM collectible_items WHERE id = ? AND user_id = ?';
    await runQuery(query, [id, userId]);
    return true;
  }

  // Получение статистики коллекции пользователя
  static async getUserStats(userId) {
    const query = `
      SELECT 
        COUNT(*) as totalItems,
        SUM(market_price) as totalValue,
        COUNT(CASE WHEN is_favorite = 1 THEN 1 END) as favoriteCount,
        COUNT(CASE WHEN type = 'coin' THEN 1 END) as coinCount,
        COUNT(CASE WHEN type = 'banknote' THEN 1 END) as banknoteCount,
        COUNT(CASE WHEN type = 'medal' THEN 1 END) as medalCount
      FROM collectible_items 
      WHERE user_id = ?
    `;

    const stats = await runQuery(query, [userId]);
    return stats[0];
  }
}

export default CollectibleItem;