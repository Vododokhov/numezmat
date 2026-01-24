import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('year');

  // Mock data for analytics
  const countryDistribution = [
    { name: 'СССР', value: 45 },
    { name: 'США', value: 25 },
    { name: 'ЕС', value: 15 },
    { name: 'Россия', value: 10 },
    { name: 'Другие', value: 5 },
  ];

  const conditionDistribution = [
    { name: 'AU', value: 30 },
    { name: 'UNC', value: 25 },
    { name: 'XF', value: 20 },
    { name: 'VF', value: 15 },
    { name: 'F', value: 10 },
  ];

  const monthlyGrowth = [
    { month: 'Янв', items: 12, value: 1200 },
    { month: 'Фев', items: 8, value: 800 },
    { month: 'Мар', items: 15, value: 1500 },
    { month: 'Апр', items: 10, value: 1000 },
    { month: 'Май', items: 22, value: 2200 },
    { month: 'Июн', items: 18, value: 1800 },
    { month: 'Июл', items: 25, value: 2500 },
    { month: 'Авг', items: 14, value: 1400 },
    { month: 'Сен', items: 19, value: 1900 },
    { month: 'Окт', items: 16, value: 1600 },
    { month: 'Ноя', items: 21, value: 2100 },
    { month: 'Дек', items: 17, value: 1700 },
  ];

  const collectionByType = [
    { name: 'Монеты', count: 85, value: 4500 },
    { name: 'Банкноты', count: 35, value: 3000 },
    { name: 'Медали', count: 22, value: 5000 },
  ];

  const COLORS = ['#0071E3', '#86868B', '#C7C7CC', '#BB86FC', '#03DAC6'];
  const TYPE_COLORS = ['#0071E3', '#FF9800', '#4CAF50'];

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-apple-primary">Аналитика</h1>
          <p className="mt-1 text-sm text-apple-secondary">Статистика и аналитика вашей коллекции</p>
        </div>
        
        <div className="mt-3 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
          >
            <option value="week">За неделю</option>
            <option value="month">За месяц</option>
            <option value="quarter">За квартал</option>
            <option value="year">За год</option>
            <option value="all">За всё время</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <svg className="h-6 w-6 text-apple-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Всего предметов</h3>
              <p className="text-2xl font-semibold text-apple-primary">142</p>
            </div>
          </div>
        </div>

        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Общая стоимость</h3>
              <p className="text-2xl font-semibold text-apple-primary">$12,500</p>
            </div>
          </div>
        </div>

        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-yellow-100">
              <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Монеты</h3>
              <p className="text-2xl font-semibold text-apple-primary">85</p>
            </div>
          </div>
        </div>

        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Банкноты</h3>
              <p className="text-2xl font-semibold text-apple-primary">35</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Items Growth Over Time */}
        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <h2 className="text-lg font-medium text-apple-primary mb-4">Рост коллекции</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyGrowth}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="items" stackId="1" stroke="#0071E3" fill="#0071E3" name="Предметы" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Value Growth Over Time */}
        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <h2 className="text-lg font-medium text-apple-primary mb-4">Рост стоимости коллекции</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyGrowth}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Стоимость']} />
                <Legend />
                <Area type="monotone" dataKey="value" stackId="1" stroke="#4CAF50" fill="#4CAF50" name="Стоимость ($)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* More Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Collection by Type */}
        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <h2 className="text-lg font-medium text-apple-primary mb-4">Распределение по типам</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={collectionByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {collectionByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={TYPE_COLORS[index % TYPE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name, props) => [`${value} предметов`, name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Country Distribution */}
        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <h2 className="text-lg font-medium text-apple-primary mb-4">Распределение по странам</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={countryDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {countryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name, props) => [`${value}%`, name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Condition Distribution */}
        <div className="bg-apple-white p-6 rounded-lg card-shadow">
          <h2 className="text-lg font-medium text-apple-primary mb-4">Распределение по состоянию</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={conditionDistribution}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#0071E3" name="Количество" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-apple-white rounded-lg card-shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-apple-primary">Детальная статистика</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Тип
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Количество
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Общая стоимость
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Средняя стоимость
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Процент от коллекции
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {collectionByType.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-apple-primary">{item.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-apple-secondary">{item.count}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-apple-accent">${item.value.toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-apple-secondary">${Math.round(item.value / item.count).toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-apple-secondary">{Math.round((item.count / 142) * 100)}%</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;