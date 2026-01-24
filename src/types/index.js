// Типы данных для коллекционных предметов
export const ItemType = {
  COIN: 'coin',
  BANKNOTE: 'banknote',
  MEDAL: 'medal'
};

// Тип сохранности предмета
export const ConditionType = {
  UNCIRCULATED: 'uncirculated',
  EXTREMELY_FINE: 'extremely_fine',
  VERY_FINE: 'very_fine',
  FINE: 'fine',
  VERY_GOOD: 'very_good',
  GOOD: 'good',
  FAIR: 'fair',
  POOR: 'poor'
};

// Примеры объектов для документирования структуры данных

// Пример коллекционного предмета
export const exampleCollectibleItem = {
  id: 'string',
  title: 'string',
  description: 'string',
  year: 2023,
  denomination: 'string', // номинал
  country: 'string',
  condition: 'string', // одно из значений ConditionType
  price: 0,
  notes: 'string',
  images: {
    front: 'string',
    back: 'string'
  },
  favorite: false,
  tags: ['string'],
  category: 'string',
  dateAdded: new Date(),
  lastModified: new Date(),
  itemType: 'string', // одно из значений ItemType
  material: 'string', // материал (для монет)
  diameter: 0, // диаметр в мм (для монет)
  weight: 0, // вес в граммах (для монет)
  serialNumber: 'string', // серийный номер (для банкнот)
  series: 'string', // серия (для банкнот)
  edge: 'string', // гурт (для монет)
  mintMark: 'string', // клеймо монетного двора
  designer: 'string', // дизайнер
  mintage: 0 // тираж
};

// Пример статистики коллекции
export const exampleCollectionStats = {
  totalItems: 0,
  totalValue: 0,
  itemsByType: {
    coin: 0,
    banknote: 0,
    medal: 0
  },
  itemsByCondition: {},
  itemsByCountry: {},
  recentAdditions: []
};

// Пример опций фильтров
export const exampleFilterOptions = {
  searchTerm: 'string',
  itemType: 'string', // одно из значений ItemType
  country: 'string',
  condition: 'string', // одно из значений ConditionType
  yearRange: { min: 0, max: 0 },
  priceRange: { min: 0, max: 0 },
  sortBy: 'dateAdded', // 'dateAdded', 'year', 'price', 'title'
  sortOrder: 'asc', // 'asc', 'desc'
  favoriteOnly: false,
  tags: ['string']
};

// Пример записи истории действий
export const exampleActivityLogEntry = {
  id: 'string',
  action: 'add', // 'add', 'edit', 'delete', 'import', 'export', 'login', 'logout'
  itemId: 'string',
  itemTitle: 'string',
  timestamp: new Date(),
  userId: 'string',
  details: 'string'
};

// Пример пользователя
export const exampleUser = {
  id: 'string',
  username: 'string',
  email: 'string',
  role: 'user', // 'admin', 'user'
  permissions: ['string'],
  createdAt: new Date(),
  lastLogin: new Date()
};