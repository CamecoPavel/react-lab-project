import React, { useMemo, useState } from 'react';

export default function EntityFilters({ entities, onFilterChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');

  const categories = useMemo(() => {
    return [...new Set(entities.map(entity => entity.category))].sort();
  }, [entities]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    applyFilters(e.target.value, category);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    applyFilters(searchTerm, e.target.value);
  };

  const applyFilters = (search, cat) => {
    onFilterChange({
      searchTerm: search,
      category: cat,
    });
  };

  const resetFilters = () => {
    setSearchTerm('');
    setCategory('');
    applyFilters('', '');
  };

  return (
    <div className="filters">
      <div className="filter-group">
        <label>Search:</label>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <label>Category:</label>
        <select value={category} onChange={handleCategoryChange}>
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <button onClick={resetFilters} className="reset-btn">
        Reset Filters
      </button>
    </div>
  );
}