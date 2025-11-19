import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEntities } from '../context/EntitiesContext';

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getById, deleteEntity } = useEntities();
  const entity = getById(id);

  if (!entity) {
    return (
      <div className="page">
        <div className="error">Product not found</div>
        <button onClick={() => navigate('/')}>Back to List</button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteEntity(id);
    navigate('/');
  };

  return (
    <div className="page">
      <nav className="navbar">
        <h1>Product Details</h1>
        <div>
          <Link to={`/edit/${id}`} className="edit-btn">Edit</Link>
          <button onClick={handleDelete}>Delete</button>
          <button onClick={() => navigate('/')}>Back to List</button>
        </div>
      </nav>
      
      <div className="product-details">
        <img src={entity.thumbnail} alt={entity.title} />
        <div className="details-content">
          <h2>{entity.title}</h2>
          <p className="description">{entity.description}</p>
          <div className="details-grid">
            <div className="detail-item">
              <strong>Price:</strong> ${entity.price}
            </div>
            <div className="detail-item">
              <strong>Rating:</strong> {entity.rating}/5
            </div>
            <div className="detail-item">
              <strong>Brand:</strong> {entity.brand}
            </div>
            <div className="detail-item">
              <strong>Category:</strong> {entity.category}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}