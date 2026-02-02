import React from 'react';

const BookCard = ({ book, toggleFavorite, isFav }) => {
  const author = book.author_name?.[0] || 'Unknown Author';
  const description = book.first_sentence?.[0]?.substring(0, 100);
  const title = book.title || 'Unknown Title';
  
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div style={{ height: '280px', overflow: 'hidden', background: '#f5f5f5' }}>
        <img 
          src={
            book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : "https://via.placeholder.com/150"
          } 
          className="card-img-top" 
          alt={title}
          style={{ height: '100%', objectFit: 'contain', padding: '40px' }} 
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h6 className="card-title" title={title}>{title}</h6>
        <p className="text-muted small mb-2">{author}</p>
        <p className="text-secondary small flex-grow-1" style={{ fontSize: '0.85rem' }}>{description}</p>
        <button 
          className={`btn btn-sm mt-auto ${isFav ? 'btn-danger' : 'btn-primary'}`}
          onClick={() => toggleFavorite(book)}
        >
          {isFav ? '❤️ Remove' : '🤍 Add to Favorites'}
        </button>
      </div>
    </div>
  );
};
export default BookCard;