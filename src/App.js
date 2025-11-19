import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EntitiesProvider } from './context/EntitiesContext';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import EditPage from './pages/EditPage';
import DetailsPage from './pages/DetailPage'; // Изменил на DetailPage
import './App.css';

function App() {
  return (
    <Router>
      <EntitiesProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/edit/:id" element={<EditPage />} />
            <Route path="/product/:id" element={<DetailsPage />} />
          </Routes>
        </div>
      </EntitiesProvider>
    </Router>
  );
}

export default App;