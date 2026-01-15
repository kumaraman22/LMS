import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const [selectedSerial, setSelectedSerial] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem('searchResults');
    if (stored) {
      setResults(JSON.parse(stored));
    } else {
      navigate('/transactions/book-available');
    }
  }, [navigate]);

  const handleIssueSelected = () => {
    if (!selectedSerial) {
      alert('Please select a book to issue');
      return;
    }
    sessionStorage.setItem('selectedBookSerial', selectedSerial);
    navigate('/transactions/book-issue');
  };

  return (
    <div className="page">
      <h2>Search Results</h2>
      {results.length === 0 ? (
        <p>No available books found</p>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>Book Name</th>
                <th>Author Name</th>
                <th>Serial Number</th>
                <th>Available</th>
                <th>Select</th>
              </tr>
            </thead>
            <tbody>
              {results.map((book) => (
                <tr key={book.serialNo}>
                  <td>{book.name}</td>
                  <td>{book.author}</td>
                  <td>{book.serialNo}</td>
                  <td>Yes</td>
                  <td>
                    <input
                      type="radio"
                      name="selectBook"
                      value={book.serialNo}
                      checked={selectedSerial === book.serialNo}
                      onChange={() => setSelectedSerial(book.serialNo)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button 
            onClick={handleIssueSelected} 
            disabled={!selectedSerial}
            className="btn-primary"
          >
            Issue Selected Book
          </button>
        </>
      )}
    </div>
  );
};

export default SearchResults;
