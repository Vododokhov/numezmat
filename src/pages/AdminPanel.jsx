import React, { useState } from 'react';
import { 
  ArrowDownTrayIcon, 
  ArrowUpTrayIcon, 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  EllipsisVerticalIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('items');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);

  // Mock data for collectible items
  const collectibleItems = [
    { id: 1, name: 'Рубль СССР 1961 года', type: 'coin', year: 1961, country: 'СССР', condition: 'XF', price: 45, status: 'active' },
    { id: 2, name: 'Доллар США 1928 года', type: 'banknote', year: 1928, country: 'США', condition: 'VF', price: 120, status: 'active' },
    { id: 3, name: 'Олимпийская медаль 1980', type: 'medal', year: 1980, country: 'СССР', condition: 'AU', price: 250, status: 'archived' },
    { id: 4, name: 'Евро 2002 года', type: 'coin', year: 2002, country: 'ЕС', condition: 'AU', price: 18, status: 'active' },
    { id: 5, name: 'Юбилейная медаль СССР', type: 'medal', year: 1997, country: 'СССР', condition: 'XF', price: 85, status: 'active' },
  ];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(collectibleItems.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleBulkDelete = () => {
    // In a real app, this would make an API call
    console.log('Deleting items:', selectedItems);
    setSelectedItems([]);
  };

  const getStatusBadge = (status) => {
    if (status === 'active') {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"><CheckCircleIcon className="h-3 w-3 mr-1" /> Активный</span>;
    } else {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"><XCircleIcon className="h-3 w-3 mr-1" /> Архивный</span>;
    }
  };

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-apple-primary">Админ-панель</h1>
          <p className="mt-1 text-sm text-apple-secondary">Управление коллекцией и пользователями</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('items')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'items'
                ? 'border-apple-accent text-apple-accent'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Предметы коллекции
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'users'
                ? 'border-apple-accent text-apple-accent'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Пользователи
          </button>
          <button
            onClick={() => setActiveTab('import')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'import'
                ? 'border-apple-accent text-apple-accent'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Импорт/Экспорт
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'items' && (
        <div className="bg-apple-white rounded-lg card-shadow overflow-hidden">
          {/* Bulk Actions Bar */}
          {selectedItems.length > 0 && (
            <div className="bg-blue-50 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-sm font-medium text-blue-700">
                  Выбрано {selectedItems.length} {selectedItems.length === 1 ? 'предмет' : selectedItems.length < 5 ? 'предмета' : 'предметов'}
                </span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={handleBulkDelete}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  <TrashIcon className="-ml-0.5 mr-1 h-4 w-4" />
                  Удалить
                </button>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-apple-accent focus:ring-apple-accent border-gray-300 rounded"
                      onChange={handleSelectAll}
                      checked={selectedItems.length === collectibleItems.length && collectibleItems.length > 0}
                    />
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Название
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Тип
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Год
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Страна
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Состояние
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Цена
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Статус
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {collectibleItems.map((item) => (
                  <tr key={item.id} className={selectedItems.includes(item.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-apple-accent focus:ring-apple-accent border-gray-300 rounded"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => handleSelectItem(item.id)}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-apple-primary">{item.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-apple-secondary capitalize">{item.type === 'coin' ? 'Монета' : item.type === 'banknote' ? 'Банкнота' : 'Медаль'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-apple-secondary">
                      {item.year}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-apple-secondary">
                      {item.country}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-apple-secondary">
                      {item.condition}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-apple-accent">
                      ${item.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button className="text-gray-500 hover:text-blue-600">
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        <button className="text-gray-500 hover:text-red-600">
                          <TrashIcon className="h-5 w-5" />
                        </button>
                        <button className="text-gray-500 hover:text-gray-700">
                          <EllipsisVerticalIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
              <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Назад
              </button>
              <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Вперед
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Показано <span className="font-medium">1</span> до <span className="font-medium">5</span> из{' '}
                  <span className="font-medium">5</span> результатов
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Назад</span>
                    &larr;
                  </button>
                  <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    1
                  </button>
                  <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Вперед</span>
                    &rarr;
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-apple-white rounded-lg card-shadow p-6">
          <h2 className="text-lg font-medium text-apple-primary mb-4">Управление пользователями</h2>
          <p className="text-sm text-apple-secondary">Здесь будет реализовано управление пользователями и доступами.</p>
        </div>
      )}

      {activeTab === 'import' && (
        <div className="bg-apple-white rounded-lg card-shadow p-6">
          <h2 className="text-lg font-medium text-apple-primary mb-4">Импорт/Экспорт данных</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-md font-medium text-apple-primary mb-4">Импорт данных</h3>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <ArrowDownTrayIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Загрузите файл</h3>
                  <p className="mt-1 text-xs text-gray-500">CSV, Excel или PDF</p>
                  <div className="mt-4">
                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-accent">
                      Выбрать файл
                    </button>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="import-method" className="block text-sm font-medium text-gray-700 mb-1">Метод импорта</label>
                  <select
                    id="import-method"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
                  >
                    <option>Добавить новые записи</option>
                    <option>Обновить существующие</option>
                    <option>Заменить все данные</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-md font-medium text-apple-primary mb-4">Экспорт данных</h3>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <ArrowUpTrayIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Экспортируйте коллекцию</h3>
                  <p className="mt-1 text-xs text-gray-500">Сохраните все данные в CSV</p>
                  <div className="mt-4">
                    <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-apple-accent hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-accent">
                      Экспорт в CSV
                    </button>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="export-format" className="block text-sm font-medium text-gray-700 mb-1">Формат экспорта</label>
                  <select
                    id="export-format"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50"
                  >
                    <option>CSV (Excel)</option>
                    <option>Excel (.xlsx)</option>
                    <option>PDF Report</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;