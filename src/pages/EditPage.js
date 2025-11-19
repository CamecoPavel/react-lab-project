import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEntities } from '../context/EntitiesContext';
import EntityForm from '../components/EntityForm/EntityForm';

export default function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getById, updateEntity } = useEntities();
  const [entity, setEntity] = useState(null);

  useEffect(() => {
    const foundEntity = getById(id);
    if (foundEntity) {
      setEntity(foundEntity);
    } else {
      navigate('/');
    }
  }, [id, getById, navigate]);

  const handleSave = (updatedEntity) => {
    updateEntity(updatedEntity);
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (!entity) {
    return <div>Loading...</div>;
  }

  return (
    <div className="page">
      <nav className="navbar">
        <h1>Edit Product</h1>
        <button onClick={handleCancel}>Back to List</button>
      </nav>
      <div className="page-content">
        <EntityForm entity={entity} onSave={handleSave} onCancel={handleCancel} />
      </div>
    </div>
  );
}