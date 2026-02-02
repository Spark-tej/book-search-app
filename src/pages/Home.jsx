import React, { useState, useRef } from 'react';
import BookCard from '../components/BookCard.jsx';

const Home = ({ toggleFavorite, favorites }) => {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const timeoutRef = useRef(null);
  // const cooldownRef = useRef(null);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query.trim() || cooldown > 0) return;

    // Clear previous timeout
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    setSearched(true);
    setLoading(true);
    setError("");

    // Add a 3 second delay to prevent rapid requests
    timeoutRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=40`);

        if (!res.ok) {
          setError("Failed to fetch books. Please try again.");
          setBooks([]);
          setLoading(false);
          return;
        }

        const data = await res.json();
        console.log('API Response:', data);
        setBooks(data.docs || []);
        setLoading(false);
      } catch (error) {
        console.error('Error searching books:', error);
        setError("Failed to search books. Please try again.");
        setBooks([]);
        setLoading(false);
      }
    }, 3000);
  };

  return (
    <div>
      <div className="hero-section d-flex align-items-center justify-content-center text-white text-center">
        <div className="hero-content">
          <h1 className="display-4 fw-bold">Search Open Library</h1>
          <p className="lead">One book can change your life.</p>
          <form onSubmit={searchBooks} className="search-form">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title, author, or keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={loading}
            />
            <button className="btn btn-primary" type="submit" disabled={loading || cooldown > 0}>
              {loading ? 'Searching...' : cooldown > 0 ? `Wait ${cooldown}s` : 'Search'}
            </button>
          </form>
        </div>
      </div>
      <div className="container my-5">
        {error && <div className="alert alert-danger alert-dismissible fade show" role="alert">{error}</div>}
        {books.length > 0 && (
          <div className="search-results-header">
            <div className="results-info">
              <h2>🔍 Search Results</h2>
              <p className="results-count">Found <span className="count-badge">{books.length}</span> books for "{query}"</p>
            </div>
          </div>
        )}
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Searching for books...</p>
          </div>
        )}
        <div className="books-grid">
          {books.length > 0 ? (
            books.map(book => (
              <BookCard key={book.key} book={book} toggleFavorite={toggleFavorite} isFav={favorites.some(f => f.key === book.key)} />
            ))
          ) : (
            searched && !loading && <p className="no-books-message">No books found. Try a different search.</p>
          )}
        </div>
      </div>
    </div>
  );
};
export default Home;