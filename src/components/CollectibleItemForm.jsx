import React, { useState } from 'react';
import { XMarkIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { useStore } from '../store';

const CollectibleItemForm = ({ item = null, onSave, onCancel }) => {
  const { settings } = useStore();
  const [formData, setFormData] = useState({
    title: item?.title || '',
    description: item?.description || '',
    year: item?.year || new Date().getFullYear(),
    denomination: item?.denomination || '',
    country: item?.country || '',
    condition: item?.condition || 'very_fine',
    price: item?.price || 0,
    notes: item?.notes || '',
    favorite: item?.favorite || false,
    tags: item?.tags || [],
    category: item?.category || '',
    itemType: item?.itemType || 'coin',
    material: item?.material || '',
    diameter: item?.diameter || 0,
    weight: item?.weight || 0,
    serialNumber: item?.serialNumber || '',
    series: item?.series || '',
    edge: item?.edge || '',
    mintMark: item?.mintMark || '',
    designer: item?.designer || '',
    mintage: item?.mintage || 0
  });

  const [newTag, setNewTag] = useState('');
  const [frontImagePreview, setFrontImagePreview] = useState(item?.images?.front || null);
  const [backImagePreview, setBackImagePreview] = useState(item?.images?.back || null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleImageUpload = (e, side) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (side === 'front') {
          setFrontImagePreview(reader.result);
        } else {
          setBackImagePreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const itemData = {
      ...formData,
      images: {
        front: frontImagePreview,
        back: backImagePreview
      }
    };
    
    onSave(itemData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-gray-300">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-apple-primary">
              {item ? 'Редактировать предмет' : 'Добавить новый предмет'}
            </h2>
            <button 
              onClick={onCancel}
              className="text-apple-secondary hover:text-apple-primary"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Основная информация */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Название *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="input-field"
                  placeholder="Введите название"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Описание</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="input-field"
                  placeholder="Введите описание предмета"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-apple-primary mb-1">Год выпуска</label>
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    min="1"
                    max={new Date().getFullYear()}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-apple-primary mb-1">Номинал</label>
                  <input
                    type="text"
                    name="denomination"
                    value={formData.denomination}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Например: 1 рубль"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Страна происхождения</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Введите страну"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Тип предмета</label>
                <select
                  name="itemType"
                  value={formData.itemType}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="coin">Монета</option>
                  <option value="banknote">Банкнота</option>
                  <option value="medal">Медаль</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Состояние (сохранность)</label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="uncirculated">Необращавшаяся (Uncirculated)</option>
                  <option value="extremely_fine">Великолепная (Extremely Fine)</option>
                  <option value="very_fine">Очень хорошая (Very Fine)</option>
                  <option value="fine">Хорошая (Fine)</option>
                  <option value="very_good">Очень удовлетворительная (Very Good)</option>
                  <option value="good">Удовлетворительная (Good)</option>
                  <option value="fair">Посредственная (Fair)</option>
                  <option value="poor">Плохая (Poor)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Цена (в {settings.currency})</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Категория</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="">Выберите категорию</option>
                  {settings.categories.map((category, index) => (
                    <option key={index} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Дополнительная информация */}
            <div className="space-y-4">
              {formData.itemType === 'coin' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-apple-primary mb-1">Материал</label>
                    <input
                      type="text"
                      name="material"
                      value={formData.material}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Например: золото, серебро"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-apple-primary mb-1">Диаметр (мм)</label>
                      <input
                        type="number"
                        name="diameter"
                        value={formData.diameter}
                        onChange={handleInputChange}
                        min="0"
                        step="0.1"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-apple-primary mb-1">Вес (гр)</label>
                      <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleInputChange}
                        min="0"
                        step="0.1"
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-apple-primary mb-1">Гурт</label>
                    <input
                      type="text"
                      name="edge"
                      value={formData.edge}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Описание гурта"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-apple-primary mb-1">Клеймо монетного двора</label>
                    <input
                      type="text"
                      name="mintMark"
                      value={formData.mintMark}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Например: ММД"
                    />
                  </div>
                </>
              )}

              {formData.itemType === 'banknote' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-apple-primary mb-1">Серийный номер</label>
                    <input
                      type="text"
                      name="serialNumber"
                      value={formData.serialNumber}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Например: AB 123456"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-apple-primary mb-1">Серия</label>
                    <input
                      type="text"
                      name="series"
                      value={formData.series}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Например: АА"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Дизайнер</label>
                <input
                  type="text"
                  name="designer"
                  value={formData.designer}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Имя дизайнера"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1D1D1F] mb-1">Тираж (мintage)</label>
                <input
                  type="number"
                  name="mintage"
                  value={formData.mintage}
                  onChange={handleInputChange}
                  min="0"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Заметки</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="input-field"
                  placeholder="Дополнительная информация"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="favorite"
                  checked={formData.favorite}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-apple-accent focus:ring-apple-accent border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-apple-primary">
                  Добавить в избранное
                </label>
              </div>
            </div>
          </div>

          {/* Теги */}
          <div>
            <label className="block text-sm font-medium text-apple-primary mb-1">Теги</label>
            <div className="flex">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                className="input-field rounded-r-none"
                placeholder="Добавить тег"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="bg-apple-accent text-white px-4 rounded-r-lg hover:bg-blue-700"
              >
                Добавить
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-apple-bg text-apple-primary"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-2 text-apple-secondary hover:text-apple-primary"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Изображения */}
          <div>
            <label className="block text-sm font-medium text-apple-primary mb-1">Изображения</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Лицевая сторона</label>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-apple-bg hover:bg-gray-200">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <PhotoIcon className="w-8 h-8 text-apple-secondary" />
                        <p className="text-xs text-apple-secondary mt-2">Нажмите для загрузки</p>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, 'front')}
                      />
                    </label>
                  </div>
                  {frontImagePreview && (
                    <div className="w-16 h-16 border border-gray-300 rounded-lg overflow-hidden">
                      <img src={frontImagePreview} alt="Лицевая сторона" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-apple-primary mb-1">Оборотная сторона</label>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-apple-bg hover:bg-gray-200">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <PhotoIcon className="w-8 h-8 text-apple-secondary" />
                        <p className="text-xs text-apple-secondary mt-2">Нажмите для загрузки</p>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, 'back')}
                      />
                    </label>
                  </div>
                  {backImagePreview && (
                    <div className="w-16 h-16 border border-gray-300 rounded-lg overflow-hidden">
                      <img src={backImagePreview} alt="Оборотная сторона" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-300">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-outline"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              {item ? 'Сохранить изменения' : 'Добавить предмет'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CollectibleItemForm;