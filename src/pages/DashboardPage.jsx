import React, { useMemo } from 'react';
import { useStore } from '../store';
import { 
  CircleStackIcon, 
  CurrencyDollarIcon, 
  HeartIcon, 
  ClockIcon,
  ArrowTrendingUpIcon,
  MapPinIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DashboardPage = () => {
  const { collectibles = [], settings = {} } = useStore();

  // Вычисляем статистику
  const stats = useMemo(() => {
    const totalItems = collectibles.length;
    const totalValue = collectibles.reduce((sum, item) => sum + (item.price || 0), 0);
    const favoriteCount = collectibles.filter(item => item.favorite).length;
    
    const itemsByType = {
      coin: collectibles.filter(item => item.itemType === 'coin').length,
      banknote: collectibles.filter(item => item.itemType === 'banknote').length,
      medal: collectibles.filter(item => item.itemType === 'medal').length
    };
    
    const itemsByCondition = collectibles.reduce((acc, item) => {
      acc[item.condition] = (acc[item.condition] || 0) + 1;
      return acc;
    }, {});
    
    const itemsByCountry = collectibles.reduce((acc, item) => {
      acc[item.country] = (acc[item.country] || 0) + 1;
      return acc;
    }, {});
    
    const recentAdditions = [...collectibles]
      .sort((a, b) => new Date(b.dateAdded || b.createdAt || new Date()) - new Date(a.dateAdded || a.createdAt || new Date()))
      .slice(0, 5);
    
    return {
      totalItems,
      totalValue,
      favoriteCount,
      itemsByType,
      itemsByCondition,
      itemsByCountry,
      recentAdditions
    };
  }, [collectibles]);

  // Подготовка данных для диаграмм
  const typeData = [
    { name: 'Монеты', value: stats.itemsByType?.coin || 0 },
    { name: 'Банкноты', value: stats.itemsByType?.banknote || 0 },
    { name: 'Медали', value: stats.itemsByType?.medal || 0 }
  ];

  const COLORS = ['#0071E3', '#34C759', '#FF9500'];

  const countryData = stats.itemsByCountry ? 
    Object.entries(stats.itemsByCountry)
      .map(([country, count]) => ({ name: country || 'Не указана', value: count }))
      .slice(0, 5) // Только топ-5 стран
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-apple-primary">Панель управления</h1>
        <p className="text-apple-secondary">Обзор вашей коллекции нумизматики</p>
      </div>

      {/* Статистические карточки */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6 bg-white">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-apple-bg">
              <CircleStackIcon className="h-6 w-6 text-apple-accent" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-apple-secondary">Всего предметов</p>
              <p className="text-2xl font-bold text-apple-primary">{stats?.totalItems || 0}</p>
            </div>
          </div>
        </div>

        <div className="card p-6 bg-white">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-apple-bg">
              <CurrencyDollarIcon className="h-6 w-6 text-green-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-apple-secondary">Общая стоимость</p>
              <p className="text-2xl font-bold text-apple-primary">
                {(stats?.totalValue || 0).toLocaleString('ru-RU')} {settings?.currency || 'RUB'}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6 bg-white">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-apple-bg">
              <HeartIcon className="h-6 w-6 text-red-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-apple-secondary">В избранном</p>
              <p className="text-2xl font-bold text-apple-primary">{stats?.favoriteCount || 0}</p>
            </div>
          </div>
        </div>

        <div className="card p-6 bg-white">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-apple-bg">
              <ArrowTrendingUpIcon className="h-6 w-6 text-purple-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-apple-secondary">Недавно добавлено</p>
              <p className="text-2xl font-bold text-apple-primary">
                {(stats?.recentAdditions?.length) || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Диаграммы */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Диаграмма по типам предметов */}
        <div className="card p-6 bg-white">
          <h2 className="text-lg font-semibold text-apple-primary mb-4">Распределение по типам</h2>
          {typeData.some(item => item.value > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Количество']} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-500">
              Недостаточно данных для отображения диаграммы
            </div>
          )}
        </div>

        {/* Диаграмма по странам */}
        <div className="card p-6 bg-white">
          <h2 className="text-lg font-semibold text-apple-primary mb-4">Распределение по странам</h2>
          {countryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={countryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0071E3" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-500">
              Недостаточно данных для отображения диаграммы
            </div>
          )}
        </div>
      </div>

      {/* Недавно добавленные предметы */}
      <div className="card p-6 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-apple-primary">Недавно добавленные</h2>
          <ClockIcon className="h-5 w-5 text-apple-secondary" />
        </div>
        
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Название</th>
                <th>Тип</th>
                <th>Страна</th>
                <th>Год</th>
                <th>Цена</th>
                <th>Дата добавления</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentAdditions && stats.recentAdditions.length > 0 ? (
                stats.recentAdditions.map((item) => (
                  <tr key={item.id}>
                    <td className="font-medium">{item.title || 'Без названия'}</td>
                    <td>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-apple-bg text-apple-primary">
                        {item.itemType === 'coin' && 'Монета'}
                        {item.itemType === 'banknote' && 'Банкнота'}
                        {item.itemType === 'medal' && 'Медаль'}
                        {!['coin', 'banknote', 'medal'].includes(item.itemType) && 'Неизвестный тип'}
                      </span>
                    </td>
                    <td>{item.country || 'Не указана'}</td>
                    <td>{item.year || 'Не указан'}</td>
                    <td>{item.price ? item.price.toLocaleString('ru-RU') : '0'} {settings.currency || ''}</td>
                    <td>{item.dateAdded ? new Date(item.dateAdded).toLocaleDateString('ru-RU') : 'Не указана'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">Нет недавно добавленных предметов</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;