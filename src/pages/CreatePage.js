import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEntities } from '../context/EntitiesContext';
import EntityForm from '../components/EntityForm/EntityForm';

export default function CreatePage() {
  const { addEntity } = useEntities();
  const navigate = useNavigate();

  const handleSave = (newEntity) => {
    addEntity(newEntity);
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="page">
      <nav className="navbar">
        <h1>Create Product</h1>
        <button onClick={handleCancel}>Back to List</button>
      </nav>
      <div className="page-content">
        <EntityForm onSave={handleSave} onCancel={handleCancel} />
      </div>
    </div>
  );
}