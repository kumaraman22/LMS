import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { booksApi } from '../../api/booksApi';

const CATEGORIES = ['Science', 'Economics', 'Fiction', 'Children', 'Personal Development'];

const AddBook = () => {
  const [formData, setFormData] = useState({
    type: 'book',
    name: '',
    author: '',
    category: 'Science',
    procurementDate: new Date().toISOString().split('T')[0],
    cost: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!formData.name || !formData.author || !formData.category || 
        !formData.procurementDate || !formData.cost) {
      setError('All fields are mandatory');
      return;
    }

    setLoading(true);
    try {
      await booksApi.add(formData);
      navigate('/confirmation');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Add Book/Movie</h2>
      <div className="form-group">
        <label>Type *</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              value="book"
              checked={formData.type === 'book'}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
            />
            Book
          </label>
          <label>
            <input 
              type="radio" 
              value="movie"
              checked={formData.type === 'movie'}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
            />
            Movie
          </label>
        </div>
      </div>
      <div className="form-group">
        <label>Name *</label>
        <input 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Author *</label>
        <input 
          value={formData.author}
          onChange={(e) => setFormData({...formData, author: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Category *</label>
        <select 
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Date of Procurement *</label>
        <input 
          type="date"
          value={formData.procurementDate}
          onChange={(e) => setFormData({...formData, procurementDate: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Cost *</label>
        <input 
          type="number"
          value={formData.cost}
          onChange={(e) => setFormData({...formData, cost: e.target.value})}
          min="0"
          step="0.01"
        />
      </div>
      {error && <div className="error">{error}</div>}
      <button onClick={handleSubmit} disabled={loading} className="btn-primary">
        {loading ? 'Adding...' : 'Confirm'}
      </button>
    </div>
  );
};

export default AddBook;
