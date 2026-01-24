import React, { useState } from 'react';
import { SunIcon, MoonIcon, LanguageIcon, CurrencyDollarIcon, TagIcon } from '@heroicons/react/24/outline';

const SettingsPage = () => {
  const [formData, setFormData] = useState({
    currency: 'USD',
    language: 'ru',
    theme: 'light',
    tags: ['Исторические', 'Современные', 'Редкие']
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // In a real app, this would save settings to backend
    alert('Настройки сохранены!');
  };

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-apple-primary">Настройки</h1>
          <p className="mt-1 text-sm text-apple-secondary">Настройте приложение под свои предпочтения</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* General Settings */}
          <div className="bg-apple-white rounded-lg card-shadow p-6">
            <h2 className="text-lg font-medium text-apple-primary mb-4">Общие настройки</h2>
            
            <form onSubmit={handleSave}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                    <CurrencyDollarIcon className="h-4 w-4 mr-2 text-apple-secondary" />
                    Валюта отображения
                  </label>
                  <select
                    id="currency"
                    value={formData.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
                  >
                    <option value="USD">Доллар США ($)</option>
                    <option value="EUR">Евро (€)</option>
                    <option value="RUB">Российский рубль (₽)</option>
                    <option value="GBP">Британский фунт (£)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                    <LanguageIcon className="h-4 w-4 mr-2 text-apple-secondary" />
                    Язык интерфейса
                  </label>
                  <select
                    id="language"
                    value={formData.language}
                    onChange={(e) => handleInputChange('language', e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
                  >
                    <option value="ru">Русский</option>
                    <option value="en">English</option>
                    <option value="de">Deutsch</option>
                    <option value="fr">Français</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="theme" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                    <SunIcon className="h-4 w-4 mr-2 text-apple-secondary" />
                    Тема оформления
                  </label>
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => handleInputChange('theme', 'light')}
                      className={`flex items-center px-4 py-2 rounded-md border ${
                        formData.theme === 'light'
                          ? 'border-apple-accent bg-blue-50 text-apple-accent'
                          : 'border-gray-300 text-gray-700'
                      }`}
                    >
                      <SunIcon className="h-4 w-4 mr-2" />
                      Светлая
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInputChange('theme', 'dark')}
                      className={`flex items-center px-4 py-2 rounded-md border ${
                        formData.theme === 'dark'
                          ? 'border-apple-accent bg-blue-50 text-apple-accent'
                          : 'border-gray-300 text-gray-700'
                      }`}
                    >
                      <MoonIcon className="h-4 w-4 mr-2" />
                      Темная
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-apple-accent hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-accent"
                >
                  Сохранить изменения
                </button>
              </div>
            </form>
          </div>

          {/* Tags Management */}
          <div className="bg-apple-white rounded-lg card-shadow p-6">
            <h2 className="text-lg font-medium text-apple-primary mb-4">Теги и категории</h2>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="newTag" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <TagIcon className="h-4 w-4 mr-2 text-apple-secondary" />
                  Добавить новый тег
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    id="newTag"
                    placeholder="Введите название тега"
                    className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
                  />
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-apple-accent hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-accent">
                    Добавить
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Существующие теги</h3>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-apple-accent"
                    >
                      {tag}
                      <button className="ml-2 text-blue-800 hover:text-blue-900">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-apple-white rounded-lg card-shadow p-6">
            <h2 className="text-lg font-medium text-apple-primary mb-4">Быстрые действия</h2>
            
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="font-medium text-apple-primary">Экспорт данных</div>
                <div className="text-sm text-apple-secondary mt-1">Создать резервную копию коллекции</div>
              </button>
              
              <button className="w-full text-left px-4 py-3 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="font-medium text-apple-primary">Импорт данных</div>
                <div className="text-sm text-apple-secondary mt-1">Добавить предметы из файла</div>
              </button>
              
              <button className="w-full text-left px-4 py-3 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="font-medium text-apple-primary">Очистить кэш</div>
                <div className="text-sm text-apple-secondary mt-1">Удалить временные файлы</div>
              </button>
              
              <button className="w-full text-left px-4 py-3 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="font-medium text-apple-primary">Сброс настроек</div>
                <div className="text-sm text-apple-secondary mt-1">Вернуть стандартные значения</div>
              </button>
            </div>
          </div>

          <div className="bg-apple-white rounded-lg card-shadow p-6">
            <h2 className="text-lg font-medium text-apple-primary mb-4">Информация о приложении</h2>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-apple-secondary">Версия</span>
                <span className="text-apple-primary font-medium">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-apple-secondary">Последнее обновление</span>
                <span className="text-apple-primary font-medium">24 янв 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-apple-secondary">Разработчик</span>
                <span className="text-apple-primary font-medium">Numismatic CRM Team</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;