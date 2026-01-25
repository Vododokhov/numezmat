import React, { useMemo } from 'react';
import { useStore } from '../store';
import { ClockIcon, ArrowPathIcon, TrashIcon, PencilSquareIcon, PlusCircleIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const ActivityHistory = () => {
  const { activityLog, collectibles } = useStore();

  // Сортировка истории по дате (новые сверху)
  const sortedActivity = useMemo(() => {
    return [...activityLog].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [activityLog]);

  // Группировка по дням
  const groupedActivities = useMemo(() => {
    const groups = {};
    sortedActivity.forEach(activity => {
      const date = new Date(activity.timestamp).toLocaleDateString('ru-RU', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(activity);
    });
    return groups;
  }, [sortedActivity]);

  // Функция для получения описания действия
  const getActionDescription = (action, itemTitle) => {
    switch(action) {
      case 'add':
        return `Добавлен новый предмет: ${itemTitle}`;
      case 'edit':
        return `Изменен предмет: ${itemTitle}`;
      case 'delete':
        return `Удален предмет: ${itemTitle}`;
      case 'import':
        return `Импортированы данные: ${itemTitle || 'неизвестный источник'}`;
      case 'export':
        return `Экспортирована коллекция: ${itemTitle || 'неизвестный формат'}`;
      case 'add_to_favorite':
        return `Предмет добавлен в избранное: ${itemTitle}`;
      case 'remove_from_favorite':
        return `Предмет удален из избранного: ${itemTitle}`;
      default:
        return action;
    }
  };

  // Функция для получения иконки действия
  const getActionIcon = (action) => {
    switch(action) {
      case 'add':
        return <PlusCircleIcon className="h-5 w-5 text-green-600" />;
      case 'edit':
        return <PencilSquareIcon className="h-5 w-5 text-blue-600" />;
      case 'delete':
        return <TrashIcon className="h-5 w-5 text-red-600" />;
      case 'import':
        return <ArrowPathIcon className="h-5 w-5 text-purple-600" />;
      case 'export':
        return <ArrowPathIcon className="h-5 w-5 text-indigo-600" />;
      case 'add_to_favorite':
      case 'remove_from_favorite':
        return <UserCircleIcon className="h-5 w-5 text-yellow-600" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  // Функция для получения цвета фона
  const getActionColor = (action) => {
    switch(action) {
      case 'add':
        return 'bg-green-50 border-green-200';
      case 'edit':
        return 'bg-blue-50 border-blue-200';
      case 'delete':
        return 'bg-red-50 border-red-200';
      case 'import':
        return 'bg-purple-50 border-purple-200';
      case 'export':
        return 'bg-indigo-50 border-indigo-200';
      case 'add_to_favorite':
      case 'remove_from_favorite':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-apple-primary">История активности</h1>
        <p className="text-apple-secondary">Журнал всех действий в вашей коллекции</p>
      </div>

      <div className="card p-6 bg-white">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-apple-primary">Записи активности</h2>
          <div className="flex space-x-3">
            <button className="btn btn-outline">
              <ArrowPathIcon className="h-4 w-4 mr-2" />
              Обновить
            </button>
          </div>
        </div>

        {sortedActivity.length === 0 ? (
          <div className="text-center py-12">
            <ClockIcon className="mx-auto h-12 w-12 text-apple-secondary" />
            <h3 className="mt-2 text-sm font-medium text-apple-primary">История активности пуста</h3>
            <p className="mt-1 text-sm text-apple-secondary">
              Все действия с коллекцией будут отображаться здесь
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedActivities).map(([date, activities]) => (
              <div key={date}>
                <h3 className="text-lg font-medium text-apple-primary mb-4">{date}</h3>
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div 
                      key={activity.id} 
                      className={`border-l-4 pl-4 py-2 ${getActionColor(activity.action)}`}
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          {getActionIcon(activity.action)}
                        </div>
                        <div className="ml-3 flex-1">
                          <p className="text-sm font-medium text-apple-primary">
                            {getActionDescription(activity.action, activity.itemTitle)}
                          </p>
                          <p className="text-xs text-apple-secondary mt-1">
                            {new Date(activity.timestamp).toLocaleTimeString('ru-RU', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                          {activity.details && (
                            <p className="text-xs text-apple-secondary mt-1">
                              {activity.details}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Статистика активности */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4 bg-white">
          <div className="text-sm text-apple-secondary">Всего действий</div>
          <div className="text-2xl font-bold text-apple-primary">{activityLog.length}</div>
        </div>
        <div className="card p-4 bg-white">
          <div className="text-sm text-apple-secondary">Добавлено предметов</div>
          <div className="text-2xl font-bold text-apple-primary">
            {activityLog.filter(log => log.action === 'add').length}
          </div>
        </div>
        <div className="card p-4 bg-white">
          <div className="text-sm text-apple-secondary">Изменено предметов</div>
          <div className="text-2xl font-bold text-apple-primary">
            {activityLog.filter(log => log.action === 'edit').length}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityHistory;