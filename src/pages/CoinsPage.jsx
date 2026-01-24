import React, { useState } from 'react';
import { MagnifyingGlassIcon, FunnelIcon, PlusIcon, PhotoIcon } from '@heroicons/react/24/outline';
import CollectibleItemCard from '../components/CollectibleItemCard';

const CoinsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    country: '',
    condition: '',
    yearRange: ''
  });

  // Mock data for coins
  const coins = [
    {
      id: 1,
      name: 'Рубль СССР 1961 года',
      description: 'Серебряный рубль СССР, 900 пробы',
      year: 1961,
      denomination: '1 рубль',
      country: 'СССР',
      condition: 'XF',
      price: 45,
      notes: 'Хорошее состояние, без повреждений',
      images: {
        front: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iI2RkZCIgc3Ryb2tlPSIjYWFhIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSI1MCIgeT0iNTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk5OSI+c2VydmVyPC90ZXh0Pjwvc3ZnPg==',
        back: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iI2NjYyIgc3Ryb2tlPSIjYWFhIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSI1MCIgeT0iNTQiIGZvbnQtZmFtaWweIjE0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5Ij5CVUNLLTwvdGV4dD48L3N2Zz4='
      },
      favorite: true
    },
    {
      id: 2,
      name: 'Доллар США 2003 года',
      description: 'Купюра достоинством 1 доллар США',
      year: 2003,
      denomination: '1 USD',
      country: 'США',
      condition: 'UNC',
      price: 12,
      notes: 'Без изъянов, идеальное состояние',
      images: {
        front: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmZmYiLz48cmVjdCB4PSIxNSIgeT0iMTUiIHdpZHRoPSI3MCIgaGVpZ2h0PSI3MCIgZmlsbD0iI2ZmZmYwMCIgc3Ryb2tlPSIjYWFhIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSI1MCIgeT0iNTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzAwMCI+MVVTRDwvdGV4dD48L3N2Zz4=',
        back: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmZmYiLz48cmVjdCB4PSIxNSIgeT0iMTUiIHdpZHRoPSI3MCIgaGVpZ2h0PSI3MCIgZmlsbD0iI2ZmZmYwMCIgc3Ryb2tlPSIjYWFhIiBzdHJva2Utd2lkdGg9IiIvPjx0ZXh0IHg9IjUwIiB5PSI1NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMDAwIj5VTkM8L3RleHQ+PC9zdmc+'
      },
      favorite: false
    },
    {
      id: 3,
      name: 'Евро 2002 года',
      description: 'Евро первого выпуска',
      year: 2002,
      denomination: '1 EUR',
      country: 'ЕС',
      condition: 'AU',
      price: 18,
      notes: 'Премиум качество',
      images: {
        front: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iI2ZmZjUwMCIgc3Ryb2tlPSIjYWFhIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSI1MCIgeT0iNTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzAwMCI+RVVSPC90ZXh0Pjwvc3ZnPg==',
        back: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iI2ZmZjUwMCIgc3Ryb2tlPSIjYWFhIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSI1MCIgeT0iNTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzAwMCI+MVVVUjwvdGV4dD48L3N2Zz4='
      },
      favorite: true
    }
  ];

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const filteredCoins = coins.filter(coin => {
    const matchesSearch = coin.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         coin.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCountry = !selectedFilters.country || coin.country.includes(selectedFilters.country);
    const matchesCondition = !selectedFilters.condition || coin.condition.includes(selectedFilters.condition);
    
    return matchesSearch && matchesCountry && matchesCondition;
  });

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-apple-primary">Монеты</h1>
          <p className="mt-1 text-sm text-apple-secondary">Управление коллекцией монет</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-apple-accent hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-accent">
          <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
          Добавить монету
        </button>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 bg-apple-white p-4 rounded-lg card-shadow">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="relative flex-1 max-w-lg">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-apple-secondary" aria-hidden="true" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-apple-accent focus:border-apple-accent sm:text-sm"
              placeholder="Поиск монет..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <label htmlFor="country-filter" className="mr-2 text-sm text-apple-secondary">Страна:</label>
              <select
                id="country-filter"
                className="rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50 text-sm"
                value={selectedFilters.country}
                onChange={(e) => handleFilterChange('country', e.target.value)}
              >
                <option value="">Все</option>
                <option value="СССР">СССР</option>
                <option value="США">США</option>
                <option value="ЕС">ЕС</option>
                <option value="Россия">Россия</option>
              </select>
            </div>
            
            <div className="flex items-center">
              <label htmlFor="condition-filter" className="mr-2 text-sm text-apple-secondary">Состояние:</label>
              <select
                id="condition-filter"
                className="rounded-md border-gray-300 shadow-sm focus:border-apple-accent focus:ring focus:ring-apple-accent focus:ring-opacity-50 text-sm"
                value={selectedFilters.condition}
                onChange={(e) => handleFilterChange('condition', e.target.value)}
              >
                <option value="">Все</option>
                <option value="AU">AU (Uncirculated)</option>
                <option value="UNC">UNC (Uncirculated)</option>
                <option value="XF">XF (Extremely Fine)</option>
                <option value="VF">VF (Very Fine)</option>
                <option value="F">F (Fine)</option>
              </select>
            </div>
            
            <button className="p-2 text-apple-secondary hover:text-apple-primary rounded-md">
              <FunnelIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Coins Gallery */}
      {filteredCoins.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCoins.map((coin) => (
            <CollectibleItemCard key={coin.id} item={coin} type="coin" />
          ))}
        </div>
      ) : (
        <div className="bg-apple-white rounded-lg card-shadow p-12 text-center">
          <PhotoIcon className="mx-auto h-12 w-12 text-apple-secondary" />
          <h3 className="mt-2 text-sm font-medium text-apple-primary">Монеты не найдены</h3>
          <p className="mt-1 text-sm text-apple-secondary">
            По вашему запросу не найдено ни одной монеты.
          </p>
          <div className="mt-6">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-apple-accent hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-apple-accent"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
              Добавить монету
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoinsPage;