import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

// Начальное состояние
const initialState = {
  collectibles: [],
  users: [
    { id: '1', username: 'Коллекционер', email: 'numismat@example.com', role: 'admin', permissions: ['read', 'write', 'delete', 'import', 'export'], createdAt: new Date(), lastLogin: new Date() }
  ],
  activityLog: [],
  settings: {
    currency: 'RUB',
    language: 'ru',
    theme: 'light',
    tags: ['редкость', 'историческое значение', 'ошибка чекана', 'первый выпуск'],
    categories: ['советские монеты', 'иностранная валюта', 'юбилейные монеты', 'инвестиционные монеты']
  }
};

// Генерация начальных данных для демонстрации
const generateSampleData = () => {
  const sampleItems = [
    {
      id: uuidv4(),
      title: 'Двуглавый орел',
      description: 'Золотой червонец СССР 1923 года',
      year: 1923,
      denomination: '10 рублей',
      country: 'СССР',
      condition: 'very_fine',
      price: 150000,
      notes: 'Один из первых советских золотых монет, выпущенных после революции',
      images: {
        front: '',
        back: ''
      },
      favorite: true,
      tags: ['редкость', 'историческое значение'],
      category: 'советские монеты',
      dateAdded: new Date(2023, 5, 15),
      lastModified: new Date(2023, 5, 15),
      itemType: 'coin',
      material: 'золото',
      diameter: 19,
      weight: 8.6,
      mintage: 4000000,
      designer: 'Александр Бакшеев'
    },
    {
      id: uuidv4(),
      title: 'Красная площадь',
      description: 'Банкнота СССР 1961 года номиналом 1 рубль',
      year: 1961,
      denomination: '1 рубль',
      country: 'СССР',
      condition: 'extremely_fine',
      price: 8000,
      notes: 'Без подклейки, яркие цвета, отличная сохранность',
      images: {
        front: '',
        back: ''
      },
      favorite: false,
      tags: ['редкость'],
      category: 'советские деньги',
      dateAdded: new Date(2023, 6, 20),
      lastModified: new Date(2023, 6, 20),
      itemType: 'banknote',
      serialNumber: 'АН 123456',
      series: 'АН'
    },
    {
      id: uuidv4(),
      title: 'Олимпиада-80',
      description: 'Памятная медаль СССР к Олимпиаде 1980 года',
      year: 1980,
      denomination: '',
      country: 'СССР',
      condition: 'uncirculated',
      price: 1500,
      notes: 'Медаль в идеальном состоянии, с оригинальной ленточкой',
      images: {
        front: '',
        back: ''
      },
      favorite: true,
      tags: ['историческое значение'],
      category: 'спортивные награды',
      dateAdded: new Date(2023, 7, 5),
      lastModified: new Date(2023, 7, 5),
      itemType: 'medal',
      material: 'латунь',
      diameter: 32,
      weight: 15.6
    }
  ];
  
  return sampleItems;
};

// Создание хранилища
export const useStore = create(
  persist(
    (set, get) => ({
      // Состояние
      ...initialState,
      collectibles: generateSampleData(),

      // Методы для работы с коллекционными предметами
      addCollectible: (item) => set((state) => {
        const newItem = {
          ...item,
          id: uuidv4(),
          dateAdded: new Date(),
          lastModified: new Date()
        };
        
        // Добавляем запись в историю
        const logEntry = {
          id: uuidv4(),
          action: 'add',
          itemId: newItem.id,
          itemTitle: newItem.title,
          timestamp: new Date(),
          userId: state.users[0].id,
          details: `Добавлен новый ${item.itemType === 'coin' ? 'экземпляр монеты' : item.itemType === 'banknote' ? 'экземпляр банкноты' : 'экземпляр медали'}`
        };

        return {
          collectibles: [...state.collectibles, newItem],
          activityLog: [logEntry, ...state.activityLog]
        };
      }),

      updateCollectible: (id, updates) => set((state) => {
        const updatedCollectibles = state.collectibles.map(item =>
          item.id === id ? { ...item, ...updates, lastModified: new Date() } : item
        );

        // Добавляем запись в историю
        const originalItem = state.collectibles.find(item => item.id === id);
        const logEntry = {
          id: uuidv4(),
          action: 'edit',
          itemId: id,
          itemTitle: originalItem?.title || 'Неизвестный предмет',
          timestamp: new Date(),
          userId: state.users[0].id,
          details: `Обновлен ${originalItem?.itemType === 'coin' ? 'экземпляр монеты' : originalItem?.itemType === 'banknote' ? 'экземпляр банкноты' : 'экземпляр медали'}`
        };

        return {
          collectibles: updatedCollectibles,
          activityLog: [logEntry, ...state.activityLog]
        };
      }),

      deleteCollectible: (id) => set((state) => {
        const itemToDelete = state.collectibles.find(item => item.id === id);
        const updatedCollectibles = state.collectibles.filter(item => item.id !== id);

        // Добавляем запись в историю
        const logEntry = {
          id: uuidv4(),
          action: 'delete',
          itemId: id,
          itemTitle: itemToDelete?.title || 'Неизвестный предмет',
          timestamp: new Date(),
          userId: state.users[0].id,
          details: `Удален ${itemToDelete?.itemType === 'coin' ? 'экземпляр монеты' : itemToDelete?.itemType === 'banknote' ? 'экземпляр банкноты' : 'экземпляр медали'}`
        };

        return {
          collectibles: updatedCollectibles,
          activityLog: [logEntry, ...state.activityLog]
        };
      }),

      toggleFavorite: (id) => set((state) => {
        const updatedCollectibles = state.collectibles.map(item =>
          item.id === id ? { ...item, favorite: !item.favorite } : item
        );
        
        const toggledItem = updatedCollectibles.find(item => item.id === id);
        const logEntry = {
          id: uuidv4(),
          action: toggledItem.favorite ? 'add_to_favorite' : 'remove_from_favorite',
          itemId: id,
          itemTitle: toggledItem.title,
          timestamp: new Date(),
          userId: state.users[0].id,
          details: `${toggledItem.favorite ? 'Добавлен в избранное' : 'Удален из избранного'}`
        };

        return {
          collectibles: updatedCollectibles,
          activityLog: [logEntry, ...state.activityLog]
        };
      }),

      // Методы для работы с настройками
      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      addTag: (tag) => set((state) => {
        if (!state.settings.tags.includes(tag)) {
          return {
            settings: {
              ...state.settings,
              tags: [...state.settings.tags, tag]
            }
          };
        }
        return state;
      }),

      addCategory: (category) => set((state) => {
        if (!state.settings.categories.includes(category)) {
          return {
            settings: {
              ...state.settings,
              categories: [...state.settings.categories, category]
            }
          };
        }
        return state;
      }),

      // Методы для работы с историей
      addActivityLog: (entry) => set((state) => ({
        activityLog: [{...entry, id: uuidv4(), timestamp: new Date()}, ...state.activityLog]
      })),
      
      clearActivityLog: () => set({ activityLog: [] }),

      // Методы для работы с пользователями
      addUser: (userData) => set((state) => ({
        users: [...state.users, { ...userData, id: uuidv4(), createdAt: new Date(), lastLogin: new Date() }]
      }))
    }),
    {
      name: 'numismatic-storage', // имя ключа в localStorage
    }
  )
);