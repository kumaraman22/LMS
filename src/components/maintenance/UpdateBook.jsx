import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { booksApi } from '../../api/booksApi';

const UpdateBook = () => {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    serialNo: '',
    status: 'Available',
    procurementDate: new Date().toISOString().split('T')[0]
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const data = await booksApi.getAll();
      setBooks(data);
    } catch (error) {
      setError('Failed to load books');
    }
  };

  const handleSubmit = async () => {
    if (!formData.serialNo || !formData.status || !formData.procurementDate) {
      setError('All fields are required');
      return;
    }

    setLoading(true);
    try {
      await booksApi.update(formData.serialNo, {
        status: formData.status,
        procurementDate: formData.procurementDate
      });
      navigate('/confirmation');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Update Book/Movie</h2>
      <div className="form-group">
        <label>Serial No *</label>
        <select 
          value={formData.serialNo}
          onChange={(e) => setFormData({...formData, serialNo: e.target.value})}
        >
          <option value="">Select Book</option>
          {books.map(book => (
            <option key={book.serialNo} value={book.serialNo}>
              {book.serialNo} - {book.name} ({book.status})
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Status *</label>
        <select 
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value})}
        >
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
      <div className="form-group">
        <label>Date *</label>
        <input 
          type="date"
          value={formData.procurementDate}
          onChange={(e) => setFormData({...formData, procurementDate: e.target.value})}
        />
      </div>
      {error && <div className="error">{error}</div>}
      <button onClick={handleSubmit} disabled={loading || !formData.serialNo} className="btn-primary">
        {loading ? 'Updating...' : 'Confirm'}
      </button>
    </div>
  );
};

export default UpdateBook;
