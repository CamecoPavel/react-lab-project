import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function EntityCard({ entity }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${entity.id}`);
  };

  return (
    <div className="entity-card" onClick={handleCardClick}>
      <img src={entity.thumbnail} alt={entity.title} />
      <h3>{entity.title}</h3>
      <p className="price">${entity.price}</p>
      <p className="rating">Rating: {entity.rating}</p>
      <p className="category">{entity.category}</p>
    </div>
  );
}