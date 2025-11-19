import React from 'react';
import { Link } from 'react-router-dom';
import EntityList from '../components/EntityList/EntityList';

export default function HomePage() {
  return (
    <div>
      <nav className="navbar">
        <h1>Product Store</h1>
        <Link to="/create" className="create-btn">Add New Product</Link>
      </nav>
      <EntityList />
    </div>
  );
}