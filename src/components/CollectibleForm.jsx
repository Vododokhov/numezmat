import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const CollectibleForm = ({ isEditing = false, initialData = null }) => {
  const [formData, setFormData] = useState({
    type: 'coin',
    name: '',
    description: '',
    year: '',
    denomination: '',
    country: '',
    condition: '',
    marketPrice: '',
    notes: '',
    tags: '',
    isFavorite: false
  });
  
  const [frontImagePreview, setFrontImagePreview] = useState('');
  const [backImagePreview, setBackImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const { id } = useParams();

  // Загрузка начальных данных при редактировании
  useEffect(() => {
    if (isEditing && initialData) {
      setFormData({
        type: initialData.type || 'coin',
        name: initialData.name || '',
        description: initialData.description || '',
        year: initialData.year || '',
        denomination: initialData.denomination || '',
        country: initialData.country || '',
        condition: initialData.condition || '',
        marketPrice: initialData.marketPrice || '',
        notes: initialData.notes || '',
        tags: initialData.tags || '',
        isFavorite: initialData.isFavorite || false
      });
      
      if (initialData.frontImage) {
        setFrontImagePreview(initialData.frontImage);
      }
      if (initialData.backImage) {
        setBackImagePreview(initialData.backImage);
      }
    }
  }, [isEditing, initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e, imageType) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (imageType === 'front') {
          setFrontImagePreview(reader.result);
        } else {
          setBackImagePreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const submitData = new FormData();
      
      // Добавляем все текстовые поля
      Object.keys(formData).forEach(key => {
        if (key !== 'frontImage' && key !== 'backImage') {
          submitData.append(key, formData[key]);
        }
      });

      // Добавляем изображения, если они были выбраны
      const frontImageInput = document.getElementById('frontImage');
      const backImageInput = document.getElementById('backImage');
      
      if (frontImageInput?.files[0]) {
        submitData.append('frontImage', frontImageInput.files[0]);
      }
      
      if (backImageInput?.files[0]) {
        submitData.append('backImage', backImageInput.files[0]);
      }

      if (isEditing) {
        await api.itemsService.update(id, submitData);
        alert('Предмет успешно обновлен!');
      } else {
        await api.itemsService.create(submitData);
        alert('Предмет успешно добавлен!');
      }
      
      navigate('/items');
    } catch (err) {
      setError(err.message || 'Произошла ошибка при сохранении');
      console.error('Ошибка при сохранении:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {isEditing ? 'Редактировать предмет' : 'Добавить новый предмет'}
      </h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Тип предмета */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Тип *</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="coin">Монета</option>
            <option value="banknote">Банкнота</option>
            <option value="medal">Медаль</option>
          </select>
        </div>
        
        {/* Название */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Название *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Введите название"
          />
        </div>
        
        {/* Описание */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Введите описание предмета"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Год выпуска */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Год выпуска</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="1"
              max={new Date().getFullYear()}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="YYYY"
            />
          </div>
          
          {/* Номинал */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Номинал</label>
            <input
              type="text"
              name="denomination"
              value={formData.denomination}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Например: 1 рубль"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Страна */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Страна</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Введите страну"
            />
          </div>
          
          {/* Состояние */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Состояние</label>
            <input
              type="text"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Например: UNC, XF, VF"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Рыночная цена */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Рыночная цена ($)</label>
            <input
              type="number"
              name="marketPrice"
              value={formData.marketPrice}
              onChange={handleChange}
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
            />
          </div>
          
          {/* Избранное */}
          <div className="flex items-center pt-6">
            <input
              type="checkbox"
              name="isFavorite"
              checked={formData.isFavorite}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">Добавить в избранное</label>
          </div>
        </div>
        
        {/* Теги */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Теги</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Введите теги через запятую"
          />
        </div>
        
        {/* Заметки */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Заметки</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Любые дополнительные заметки"
          />
        </div>
        
        {/* Загрузка изображений */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Лицевая сторона */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Фото лицевой стороны</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                {frontImagePreview ? (
                  <img 
                    src={frontImagePreview} 
                    alt="Предварительный просмотр" 
                    className="mx-auto h-32 w-32 object-contain rounded-md"
                  />
                ) : (
                  <div className="flex items-center justify-center h-32 w-32 bg-gray-200 rounded-md overflow-hidden">
                    <span className="text-gray-500">Нет изображения</span>
                  </div>
                )}
                <div>
                  <input
                    id="frontImage"
                    name="frontImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, 'front')}
                    className="hidden"
                  />
                  <label
                    htmlFor="frontImage"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                  >
                    Выберите файл
                  </label>
                </div>
              </div>
            </div>
          </div>
          
          {/* Оборотная сторона */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Фото оборотной стороны</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                {backImagePreview ? (
                  <img 
                    src={backImagePreview} 
                    alt="Предварительный просмотр" 
                    className="mx-auto h-32 w-32 object-contain rounded-md"
                  />
                ) : (
                  <div className="flex items-center justify-center h-32 w-32 bg-gray-200 rounded-md overflow-hidden">
                    <span className="text-gray-500">Нет изображения</span>
                  </div>
                )}
                <div>
                  <input
                    id="backImage"
                    name="backImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, 'back')}
                    className="hidden"
                  />
                  <label
                    htmlFor="backImage"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                  >
                    Выберите файл
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Кнопки */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={() => navigate('/items')}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? 'Сохранение...' : (isEditing ? 'Обновить' : 'Создать')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CollectibleForm;