import React, { useState, useEffect } from 'react';

export default function EntityForm({ entity, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    rating: '',
    brand: '',
    category: '',
    thumbnail: ''
  });

  useEffect(() => {
    if (entity) {
      setFormData({
        title: entity.title || '',
        description: entity.description || '',
        price: entity.price || '',
        rating: entity.rating || '',
        brand: entity.brand || '',
        category: entity.category || '',
        thumbnail: entity.thumbnail || ''
      });
    }
  }, [entity]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const entityData = {
      ...formData,
      id: entity?.id,
      price: parseFloat(formData.price),
      rating: parseFloat(formData.rating)
    };
    onSave(entityData);
  };

  return (
    <form onSubmit={handleSubmit} className="entity-form">
      <h2>{entity ? 'Edit Product' : 'Create Product'}</h2>
      
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      />
      
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        step="0.01"
        required
      />
      
      <input
        type="number"
        name="rating"
        placeholder="Rating"
        value={formData.rating}
        onChange={handleChange}
        step="0.1"
        min="0"
        max="5"
        required
      />
      
      <input
        type="text"
        name="brand"
        placeholder="Brand"
        value={formData.brand}
        onChange={handleChange}
        required
      />
      
      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />
      
      <input
        type="url"
        name="thumbnail"
        placeholder="Image URL"
        value={formData.thumbnail}
        onChange={handleChange}
        required
      />

      <div className="form-actions">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}