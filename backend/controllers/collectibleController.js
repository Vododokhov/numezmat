import CollectibleItem from '../models/CollectibleItem.js';
import History from '../models/History.js';
import Joi from 'joi';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Для работы с __dirname в ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Настройка multer для загрузки изображений
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = process.env.UPLOAD_PATH || './public/uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Генерируем уникальное имя файла
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

export const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB по умолчанию
  },
  fileFilter: (req, file, cb) => {
    // Разрешаем только изображения
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Схема валидации для создания/обновления предмета
const itemSchema = Joi.object({
  type: Joi.string().valid('coin', 'banknote', 'medal').required(),
  name: Joi.string().min(1).max(255).required(),
  description: Joi.string().allow('').max(1000),
  year: Joi.number().integer().min(1).max(new Date().getFullYear()),
  denomination: Joi.string().max(100),
  country: Joi.string().max(100),
  condition: Joi.string().max(50),
  marketPrice: Joi.number().precision(2).min(0),
  notes: Joi.string().allow('').max(1000),
  tags: Joi.string().allow(''),
  isFavorite: Joi.boolean()
});

// Создание нового предмета коллекции
export const createItem = async (req, res) => {
  try {
    // Валидация входных данных
    const { error, value } = itemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Обработка загруженных изображений
    let frontImage = null;
    let backImage = null;

    if (req.files) {
      if (req.files.frontImage) {
        frontImage = `/uploads/${req.files.frontImage[0].filename}`;
      }
      if (req.files.backImage) {
        backImage = `/uploads/${req.files.backImage[0].filename}`;
      }
    }

    const itemData = {
      ...value,
      userId: req.user.id,
      frontImage,
      backImage
    };

    // Преобразование boolean значения
    itemData.isFavorite = itemData.isFavorite === true || itemData.isFavorite === 'true';

    // Создание нового предмета
    const newItemId = await CollectibleItem.create(itemData);

    // Запись в историю
    await History.create({
      userId: req.user.id,
      itemId: newItemId,
      action: 'CREATE',
      tableName: 'collectible_items',
      oldValue: null,
      newValue: itemData
    });

    res.status(201).json({
      message: 'Collectible item created successfully',
      id: newItemId
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Получение всех предметов пользователя
export const getAllItems = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Получение параметров фильтрации из запроса
    const filters = {
      type: req.query.type || null,
      search: req.query.search || null,
      country: req.query.country || null,
      yearFrom: req.query.yearFrom ? parseInt(req.query.yearFrom) : null,
      yearTo: req.query.yearTo ? parseInt(req.query.yearTo) : null,
      condition: req.query.condition || null,
      isFavorite: req.query.isFavorite === 'true' ? true : null
    };

    const items = await CollectibleItem.findAllByUser(userId, filters);

    res.status(200).json({
      items: items,
      count: items.length
    });
  } catch (error) {
    console.error('Get all items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Получение конкретного предмета
export const getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const item = await CollectibleItem.findById(id, userId);

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.status(200).json({ item });
  } catch (error) {
    console.error('Get item by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Обновление предмета коллекции
export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Проверяем существование предмета
    const existingItem = await CollectibleItem.findById(id, userId);
    if (!existingItem) {
      return res.status(404).json({ error: 'Item not found' });
    }

    // Валидация входных данных
    const { error, value } = itemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Сохраняем старые значения для истории
    const oldValue = {
      type: existingItem.type,
      name: existingItem.name,
      description: existingItem.description,
      year: existingItem.year,
      denomination: existingItem.denomination,
      country: existingItem.country,
      condition: existingItem.condition,
      marketPrice: existingItem.marketPrice,
      notes: existingItem.notes,
      frontImage: existingItem.frontImage,
      backImage: existingItem.backImage,
      tags: existingItem.tags,
      isFavorite: existingItem.isFavorite
    };

    // Обработка загруженных изображений
    let frontImage = existingItem.frontImage;
    let backImage = existingItem.backImage;

    if (req.files) {
      if (req.files.frontImage) {
        // Удаляем старое изображение, если оно существует
        if (frontImage) {
          const oldImagePath = path.join(__dirname, '../../public', frontImage);
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
        frontImage = `/uploads/${req.files.frontImage[0].filename}`;
      }
      if (req.files.backImage) {
        // Удаляем старое изображение, если оно существует
        if (backImage) {
          const oldImagePath = path.join(__dirname, '../../public', backImage);
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
        backImage = `/uploads/${req.files.backImage[0].filename}`;
      }
    }

    const updateData = {
      ...value,
      frontImage,
      backImage
    };

    // Преобразование boolean значения
    updateData.isFavorite = updateData.isFavorite === true || updateData.isFavorite === 'true';

    // Обновление предмета
    await CollectibleItem.update(id, userId, updateData);

    // Запись в историю
    await History.create({
      userId: req.user.id,
      itemId: parseInt(id),
      action: 'UPDATE',
      tableName: 'collectible_items',
      oldValue: oldValue,
      newValue: updateData
    });

    res.status(200).json({
      message: 'Collectible item updated successfully'
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Удаление предмета коллекции
export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Проверяем существование предмета
    const item = await CollectibleItem.findById(id, userId);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    // Сохраняем старые значения для истории
    const oldValue = {
      type: item.type,
      name: item.name,
      description: item.description,
      year: item.year,
      denomination: item.denomination,
      country: item.country,
      condition: item.condition,
      marketPrice: item.marketPrice,
      notes: item.notes,
      frontImage: item.frontImage,
      backImage: item.backImage,
      tags: item.tags,
      isFavorite: item.isFavorite
    };

    // Удаление изображений с диска
    if (item.frontImage) {
      const imagePath = path.join(__dirname, '../../public', item.frontImage);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }
    if (item.backImage) {
      const imagePath = path.join(__dirname, '../../public', item.backImage);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Удаление предмета
    await CollectibleItem.delete(id, userId);

    // Запись в историю
    await History.create({
      userId: req.user.id,
      itemId: parseInt(id),
      action: 'DELETE',
      tableName: 'collectible_items',
      oldValue: oldValue,
      newValue: null
    });

    res.status(200).json({
      message: 'Collectible item deleted successfully'
    });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Получение статистики пользователя
export const getUserStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const stats = await CollectibleItem.getUserStats(userId);

    res.status(200).json({
      stats
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};