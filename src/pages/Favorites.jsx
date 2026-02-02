import React from 'react';
import BookCard from '../components/BookCard.jsx';
import '../styles/Favorites.css';

const Favorites = ({ favorites, toggleFavorite }) => {
  return (
    <div>
      <div className="favorites-hero">
        <div className="favorites-hero-content">
          <h1>❤️ My Favorite Books</h1>
          <p>Your personal collection of cherished reads</p>
        </div>
      </div>
      
      <div className="container my-5">
        {favorites.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h2>No Favorite Books Yet</h2>
            <p>Start searching and add your favorite books to build your personal collection!</p>
          </div>
        ) : (
          <div>
            <div className="results-header">
              <h2>Your Collection ({favorites.length})</h2>
            </div>
            <div className="books-grid">
              {favorites.map(book => (
                <BookCard key={book.id} book={book} toggleFavorite={toggleFavorite} isFav={true} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
