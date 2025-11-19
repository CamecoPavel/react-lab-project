import React, { createContext, useState, useEffect, useContext } from "react";

const EntitiesContext = createContext(null);

export function EntitiesProvider({ children }) {
  const [entities, setEntities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEntities();
  }, []);

  const fetchEntities = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("https://dummyjson.com/products?limit=20");
      const data = await res.json();
      setEntities(data.products);
    } catch (err) {
      setError("Ошибка загрузки данных");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getById = (id) => {
    return entities.find((item) => item.id === Number(id));
  };

  const addEntity = (newEntity) => {
    const entityWithId = {
      ...newEntity,
      id: Date.now(),
    };
    setEntities((prev) => [entityWithId, ...prev]);
  };

  const updateEntity = (updatedEntity) => {
    setEntities((prev) =>
      prev.map((item) =>
        item.id === updatedEntity.id ? updatedEntity : item
      )
    );
  };

  const deleteEntity = (id) => {
    setEntities((prev) => prev.filter((item) => item.id !== Number(id)));
  };

  const value = {
    entities,
    loading,
    error,
    fetchEntities,
    getById,
    addEntity,
    updateEntity,
    deleteEntity,
  };

  return (
    <EntitiesContext.Provider value={value}>
      {children}
    </EntitiesContext.Provider>
  );
}

export function useEntities() {
  return useContext(EntitiesContext);
}