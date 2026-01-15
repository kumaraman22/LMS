import React, { useState, useEffect } from 'react';
import { booksApi } from '../../api/booksApi';

const MasterListBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const data = await booksApi.getAll();
        setBooks(data.filter(book => book.type === 'book'));
      } catch (err) {
        setError('Failed to load books');
      } finally {
        setLoading(false);
      }
    };
    loadBooks();
  }, []);

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page"><div className="error">{error}</div></div>;

  return (
    <div className="page">
      <h2>Master List of Books</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Serial No</th>
            <th>Name of Book</th>
            <th>Author</th>
            <th>Category</th>
            <th>Status</th>
            <th>Cost</th>
            <th>Procurement Date</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.serialNo}>
              <td>{book.serialNo}</td>
              <td>{book.name}</td>
              <td>{book.author}</td>
              <td>{book.category}</td>
              <td>{book.status}</td>
              <td>₹{book.cost}</td>
              <td>{book.procurementDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MasterListBooks;
