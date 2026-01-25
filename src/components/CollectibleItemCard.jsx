import React, { useState } from 'react';
import { StarIcon, EyeIcon, PencilIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const CollectibleItemCard = ({ item, type }) => {
  const [isFavorite, setIsFavorite] = useState(item.favorite);
  const [showBack, setShowBack] = useState(false);

  const getTypeLabel = (type) => {
    switch(type) {
      case 'coin': return 'Монета';
      case 'banknote': return 'Банкнота';
      case 'medal': return 'Медаль';
      default: return 'Предмет';
    }
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const toggleImageSide = () => {
    setShowBack(!showBack);
  };

  return (
    <div className="bg-apple-white rounded-xl shadow-md card-shadow overflow-hidden transition-all hover:shadow-xl border border-gray-200">
      <div className="relative">
        <img
          src={showBack ? item.images.back : item.images.front}
          alt={item.name}
          className="w-full h-48 object-contain p-4 bg-gray-50 cursor-pointer transition-transform duration-300 hover:scale-105"
          onClick={toggleImageSide}
        />
        <button
          onClick={toggleFavorite}
          className={`absolute top-2 right-2 p-1.5 rounded-full ${
            isFavorite ? 'text-yellow-500 bg-yellow-50' : 'text-gray-400 bg-white'
          } shadow-md hover:scale-110 transition-transform hover:shadow-lg`}
        >
          <StarIcon className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <button
          onClick={toggleImageSide}
          className="absolute bottom-2 right-2 p-1.5 rounded-full text-gray-600 bg-white shadow-md hover:bg-gray-50 hover:shadow-lg transition-all"
        >
          <ArrowPathIcon className="h-5 w-5" />
        </button>
        <div className="absolute top-2 left-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-apple-accent text-white">
            {getTypeLabel(type)}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-medium text-apple-primary truncate max-w-[70%]">{item.name}</h3>
            <p className="text-sm text-apple-secondary mt-1">{item.year} • {item.denomination}</p>
          </div>
          <span className="text-lg font-semibold text-apple-accent">${item.price}</span>
        </div>
        
        <p className="mt-2 text-sm text-apple-secondary line-clamp-2">{item.description}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="flex space-x-2">
            <button className="p-2 text-gray-500 hover:text-apple-primary rounded-lg hover:bg-gray-100 transition-colors">
              <EyeIcon className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-apple-accent rounded-lg hover:bg-blue-50 transition-colors">
              <PencilIcon className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors">
              <TrashIcon className="h-5 w-5" />
            </button>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {item.condition}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CollectibleItemCard;