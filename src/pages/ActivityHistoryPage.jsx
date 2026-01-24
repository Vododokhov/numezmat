import React, { useState } from 'react';
import { ClockIcon, UserCircleIcon, DocumentTextIcon, PlusCircleIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';

const ActivityHistoryPage = () => {
  const [timeRange, setTimeRange] = useState('all');
  const [activityType, setActivityType] = useState('all');

  // Mock data for activity history
  const activities = [
    {
      id: 1,
      user: 'Администратор',
      action: 'added',
      target: 'Монета',
      description: 'Добавлена новая монета: Рубль СССР 1961 года',
      timestamp: '2023-06-15T10:30:00Z',
      details: 'Серебряный рубль СССР, 900 пробы'
    },
    {
      id: 2,
      user: 'Администратор',
      action: 'updated',
      target: 'Банкнота',
      description: 'Обновлена информация о банкноте: Доллар США 1928 года',
      timestamp: '2023-06-14T15:45:00Z',
      details: 'Изменена рыночная цена с $100 на $120'
    },
    {
      id: 3,
      user: 'Администратор',
      action: 'deleted',
      target: 'Медаль',
      description: 'Удалена медаль: Юбилейная медаль СССР',
      timestamp: '2023-06-12T09:15:00Z',
      details: 'Медаль "В память 850-летия Москвы"'
    },
    {
      id: 4,
      user: 'Администратор',
      action: 'imported',
      target: 'Collection',
      description: 'Импортированы данные из CSV файла',
      timestamp: '2023-06-10T14:20:00Z',
      details: 'Импортировано 25 новых предметов'
    },
    {
      id: 5,
      user: 'Администратор',
      action: 'exported',
      target: 'Collection',
      description: 'Экспортирована коллекция в CSV',
      timestamp: '2023-06-08T11:30:00Z',
      details: 'Экспортировано 142 предмета'
    },
    {
      id: 6,
      user: 'Администратор',
      action: 'added',
      target: 'Медаль',
      description: 'Добавлена новая медаль: Олимпийская медаль 1980',
      timestamp: '2023-06-05T16:00:00Z',
      details: 'Памятная медаль XXII Олимпийских игр'
    }
  ];

  const getActionIcon = (action) => {
    switch(action) {
      case 'added':
        return <PlusCircleIcon className="h-5 w-5 text-green-500" />;
      case 'updated':
        return <PencilSquareIcon className="h-5 w-5 text-blue-500" />;
      case 'deleted':
        return <TrashIcon className="h-5 w-5 text-red-500" />;
      case 'imported':
      case 'exported':
        return <DocumentTextIcon className="h-5 w-5 text-purple-500" />;
      default:
        return <UserCircleIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getActionText = (action) => {
    switch(action) {
      case 'added':
        return 'Добавлено';
      case 'updated':
        return 'Обновлено';
      case 'deleted':
        return 'Удалено';
      case 'imported':
        return 'Импортировано';
      case 'exported':
        return 'Экспортировано';
      default:
        return 'Действие';
    }
  };

  const getTargetColor = (target) => {
    switch(target) {
      case 'Монета':
        return 'bg-yellow-100 text-yellow-800';
      case 'Банкнота':
        return 'bg-green-100 text-green-800';
      case 'Медаль':
        return 'bg-blue-100 text-blue-800';
      case 'Collection':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Filter activities based on selected filters
  const filteredActivities = activities.filter(activity => {
    const matchesTimeRange = timeRange === 'all' || 
      (timeRange === 'week' && new Date(activity.timestamp) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)) ||
      (timeRange === 'month' && new Date(activity.timestamp) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));
    
    const matchesActivityType = activityType === 'all' || activity.action === activityType;
    
    return matchesTimeRange && matchesActivityType;
  });

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-apple-primary">История изменений</h1>
          <p className="mt-1 text-sm text-apple-secondary">Журнал всех действий с коллекцией</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-apple-white rounded-lg card-shadow p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="time-range" className="block text-sm font-medium text-gray-700 mb-1">Период времени</label>
            <select
              id="time-range"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
            >
              <option value="all">Все время</option>
              <option value="week">Последняя неделя</option>
              <option value="month">Последний месяц</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="activity-type" className="block text-sm font-medium text-gray-700 mb-1">Тип действия</label>
            <select
              id="activity-type"
              value={activityType}
              onChange={(e) => setActivityType(e.target.value)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
            >
              <option value="all">Все действия</option>
              <option value="added">Добавление</option>
              <option value="updated">Обновление</option>
              <option value="deleted">Удаление</option>
              <option value="imported">Импорт</option>
              <option value="exported">Экспорт</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button className="w-full px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-apple-accent hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-accent">
              Применить фильтры
            </button>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="bg-apple-white rounded-lg card-shadow overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => (
              <li key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex space-x-4">
                  <div className="flex-shrink-0">
                    {getActionIcon(activity.action)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-apple-primary truncate">
                        {activity.user}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(activity.timestamp).toLocaleString('ru-RU', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="mt-1">
                      <p className="text-sm text-gray-800">
                        <span className="font-medium">{getActionText(activity.action)}</span> {activity.description}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">
                        {activity.details}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTargetColor(activity.target)}`}>
                        {activity.target}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="p-12 text-center">
              <ClockIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Действий не найдено</h3>
              <p className="mt-1 text-sm text-gray-500">
                По вашему запросу не найдено ни одного действия.
              </p>
            </li>
          )}
        </ul>
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <PlusCircleIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Добавлено</h3>
              <p className="text-2xl font-semibold text-apple-primary">12</p>
            </div>
          </div>
        </div>

        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <PencilSquareIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Обновлено</h3>
              <p className="text-2xl font-semibold text-apple-primary">8</p>
            </div>
          </div>
        </div>

        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-red-100">
              <TrashIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Удалено</h3>
              <p className="text-2xl font-semibold text-apple-primary">3</p>
            </div>
          </div>
        </div>

        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <DocumentTextIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Импорт/Экспорт</h3>
              <p className="text-2xl font-semibold text-apple-primary">5</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityHistoryPage;