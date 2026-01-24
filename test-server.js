// Тестовый скрипт для проверки работоспособности сервера
import { initDB, runQuery } from './backend/config/db.js';
import User from './backend/models/User.js';
import CollectibleItem from './backend/models/CollectibleItem.js';
import History from './backend/models/History.js';

async function testConnection() {
  console.log('🧪 Запуск тестирования подключения к базе данных...');

  try {
    // Инициализация базы данных
    await initDB();
    console.log('✅ Подключение к базе данных установлено');

    // Тестовый запрос
    const result = await runQuery('SELECT 1 as test');
    console.log('✅ Тестовый запрос выполнен успешно:', result);

    // Проверка создания пользователя
    console.log('\n🧪 Тестирование создания пользователя...');
    
    // Удалим тестового пользователя, если он существует
    await runQuery("DELETE FROM users WHERE email = 'test@example.com'");
    
    const userId = await User.create({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      role: 'user'
    });
    
    console.log('✅ Пользователь создан с ID:', userId);

    // Проверка аутентификации
    console.log('\n🧪 Тестирование аутентификации...');
    const user = await User.findByEmail('test@example.com');
    if (user) {
      const isValid = await user.validatePassword('password123');
      console.log('✅ Аутентификация работает:', isValid);
      
      // Проверка генерации токена
      const token = user.generateToken();
      console.log('✅ Токен сгенерирован:', !!token);
    }

    // Проверка создания предмета коллекции
    console.log('\n🧪 Тестирование создания предмета коллекции...');
    const itemId = await CollectibleItem.create({
      userId: userId,
      type: 'coin',
      name: 'Тестовая монета',
      description: 'Описание тестовой монеты',
      year: 2023,
      denomination: '1 рубль',
      country: 'Россия',
      condition: 'UNC',
      marketPrice: 10.50,
      notes: 'Тестовая запись',
      tags: 'тест, монета',
      isFavorite: true
    });
    
    console.log('✅ Предмет коллекции создан с ID:', itemId);

    // Проверка получения предметов
    console.log('\n🧪 Тестирование получения предметов...');
    const items = await CollectibleItem.findAllByUser(userId);
    console.log('✅ Найдено предметов:', items.length);
    console.log('✅ Первый предмет:', items[0]?.name);

    // Проверка получения статистики
    console.log('\n🧪 Тестирование получения статистики...');
    const stats = await CollectibleItem.getUserStats(userId);
    console.log('✅ Статистика пользователя:', stats);

    // Проверка создания записи в истории
    console.log('\n🧪 Тестирование создания истории...');
    const historyId = await History.create({
      userId: userId,
      itemId: itemId,
      action: 'CREATE',
      tableName: 'collectible_items',
      oldValue: null,
      newValue: { name: 'Тестовая монета' }
    });
    
    console.log('✅ Запись в истории создана с ID:', historyId);

    // Проверка получения истории
    console.log('\n🧪 Тестирование получения истории...');
    const userHistory = await History.getHistoryByUser(userId);
    console.log('✅ Найдено записей в истории:', userHistory.length);

    // Удаление тестовых данных
    console.log('\n🧹 Очистка тестовых данных...');
    await runQuery("DELETE FROM collectible_items WHERE user_id = ?", [userId]);
    await runQuery("DELETE FROM history_log WHERE user_id = ?", [userId]);
    await runQuery("DELETE FROM users WHERE email = 'test@example.com'");
    
    console.log('✅ Тестовые данные удалены');

    console.log('\n🎉 Все тесты пройдены успешно!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Ошибка при тестировании:', error);
    process.exit(1);
  }
}

// Запуск теста при вызове скрипта напрямую
if (process.argv[1] === new URL(import.meta.url).pathname) {
  testConnection();
}

export default testConnection;