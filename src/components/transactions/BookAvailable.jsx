import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { transactionsApi } from '../../api/transactionsApi';

const BookAvailable = () => {
  const [name, setName] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!name && !author) {
      setError('Please enter Book Name or Author before search');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const results = await transactionsApi.searchAvailableBooks({ name, author });
      // Store results in sessionStorage for next screen
      sessionStorage.setItem('searchResults', JSON.stringify(results));
      navigate('/transactions/search-results');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Book Availability</h2>
      <div className="form-group">
        <label>Book Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter book name"
        />
      </div>
      <div className="form-group">
        <label>Author Name</label>
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Enter author name"
        />
      </div>
      {error && <div className="error">{error}</div>}
      <button 
        onClick={handleSearch} 
        disabled={loading}
        className="btn-primary"
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </div>
  );
};

export default BookAvailable;
