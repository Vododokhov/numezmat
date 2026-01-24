import rateLimit from 'express-rate-limit';

// Конфигурация ограничения частоты запросов
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 5, // ограничение на 5 попыток входа на IP за 15 минут
  message: {
    error: 'Слишком много попыток входа с этого IP, повторите попытку позже.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 100, // ограничение каждого IP до 100 запросов за windowMs
  message: {
    error: 'Слишком много запросов с этого IP, повторите попытку позже.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Функция для очистки чувствительных данных пользователя
export const sanitizeUser = (user) => {
  const sanitized = { ...user };
  delete sanitized.password;
  return sanitized;
};

// Функция для проверки прав доступа к ресурсу
export const checkResourceOwnership = (resourceUserId, currentUserId, userRole) => {
  // Администраторы могут получить доступ к любому ресурсу
  if (userRole === 'admin') {
    return true;
  }
  
  // Пользователи могут получить доступ только к своим ресурсам
  return resourceUserId === currentUserId;
};

// Функция для валидации типа предмета коллекции
export const isValidItemType = (type) => {
  return ['coin', 'banknote', 'medal'].includes(type);
};

// Функция для валидации состояния предмета
export const isValidCondition = (condition) => {
  const validConditions = [
    'Poor', 'Fair', 'Good', 'Very Good', 
    'Fine', 'Very Fine', 'Extremely Fine', 
    'About Uncirculated', 'Uncirculated', 'Proof'
  ];
  
  // Проверяем, содержит ли переданное состояние одно из допустимых значений (частичное совпадение)
  return validConditions.some(validCond => 
    condition.toLowerCase().includes(validCond.toLowerCase()) ||
    validCond.toLowerCase().includes(condition.toLowerCase())
  ) || condition.trim() === '';
};

// Функция для форматирования цены
export const formatPrice = (price, currency = 'USD') => {
  try {
    const numPrice = parseFloat(price);
    if (isNaN(numPrice)) {
      return 'N/A';
    }
    
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(numPrice);
  } catch (error) {
    return price;
  }
};