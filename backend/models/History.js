import { runQuery, runInsert } from '../config/db.js';

class History {
  constructor(
    id,
    userId,
    itemId,
    action,
    tableName,
    oldValue,
    newValue,
    createdAt
  ) {
    this.id = id;
    this.userId = userId;
    this.itemId = itemId;
    this.action = action;
    this.tableName = tableName;
    this.oldValue = oldValue;
    this.newValue = newValue;
    this.createdAt = createdAt;
  }

  // Создание записи в истории
  static async create(historyData) {
    const query = `
      INSERT INTO history_log (
        user_id, item_id, action, table_name, old_value, new_value, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `;

    const result = await runInsert(query, [
      historyData.userId,
      historyData.itemId,
      historyData.action,
      historyData.tableName,
      JSON.stringify(historyData.oldValue),
      JSON.stringify(historyData.newValue)
    ]);

    return result.lastID;
  }

  // Получение истории изменений пользователя
  static async getHistoryByUser(userId, limit = 50, offset = 0) {
    const query = `
      SELECT * FROM history_log 
      WHERE user_id = ? 
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `;

    const rows = await runQuery(query, [userId, limit, offset]);

    return rows.map(row => new History(
      row.id,
      row.user_id,
      row.item_id,
      row.action,
      row.table_name,
      JSON.parse(row.old_value),
      JSON.parse(row.new_value),
      row.created_at
    ));
  }

  // Получение истории изменений конкретного предмета
  static async getHistoryByItem(itemId, userId) {
    const query = `
      SELECT * FROM history_log 
      WHERE item_id = ? AND user_id = ? 
      ORDER BY created_at DESC
    `;

    const rows = await runQuery(query, [itemId, userId]);

    return rows.map(row => new History(
      row.id,
      row.user_id,
      row.item_id,
      row.action,
      row.table_name,
      JSON.parse(row.old_value),
      JSON.parse(row.new_value),
      row.created_at
    ));
  }
}

export default History;