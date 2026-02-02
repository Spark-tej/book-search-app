import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Favorites from './pages/Favorites.jsx';
import './App.css';

const App = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('book-favs')) || [];
    setFavorites(saved);
  }, []);

  const toggleFavorite = (book) => {
    let updated;
    if (favorites.find(b => b.key === book.key)) {
      updated = favorites.filter(b => b.key !== book.key);
    } else {
      updated = [...favorites, book];
    }
    setFavorites(updated);
    localStorage.setItem('book-favs', JSON.stringify(updated));
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home toggleFavorite={toggleFavorite} favorites={favorites} />} />
        <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} />
      </Routes>
    </Router>
  );
};

export default App;