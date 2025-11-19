import React from 'react';
import { useEntities } from '../../context/EntitiesContext';

export default function EntityList() {
  const { entities, loading, error } = useEntities();

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="entity-list">
      <div className="header">
        <h1>Products ({entities.length} found)</h1>
      </div>

      <div className="entities-grid">
        {entities.map(entity => (
          <div key={entity.id} className="entity-card">
            <img src={entity.thumbnail} alt={entity.title} />
            <h3>{entity.title}</h3>
            <p className="price">${entity.price}</p>
            <p className="rating">Rating: {entity.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
}