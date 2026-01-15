import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { membershipsApi } from '../../api/membershipsApi';
import { transactionsApi } from '../../api/transactionsApi';

const ReturnBook = () => {
  const [memberships, setMemberships] = useState([]);
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    bookSerialNo: '',
    membershipId: '',
    issueDate: '',
    expectedReturnDate: '',
    remarks: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [mems, allBooks] = await Promise.all([
        membershipsApi.getActive(),
        // You'd fetch books from booksApi here
      ]);
      setMemberships(mems);
      setBooks(allBooks || []);
    } catch (error) {
      setError('Failed to load data');
    }
  };

  const handleLoadIssueDetails = async () => {
    if (!formData.bookSerialNo || !formData.membershipId) {
      setError('Please select Book Serial No and Membership ID');
      return;
    }

    setLoading(true);
    try {
      const transaction = await transactionsApi.prepareReturn(
        formData.bookSerialNo, 
        formData.membershipId
      );
      
      if (transaction) {
        setFormData(prev => ({
          ...prev,
          issueDate: transaction.issueDate,
          expectedReturnDate: transaction.returnDate
        }));
        setError('');
      } else {
        setError('No active issue found for this book and membership');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    if (!formData.issueDate || !formData.expectedReturnDate) {
      setError('Please load issue details first');
      return;
    }
    sessionStorage.setItem('returnTransaction', JSON.stringify(formData));
    navigate('/transactions/pay-fine');
  };

  return (
    <div className="page">
      <h2>Return Book</h2>
      <div className="form-group">
        <label>Book Serial No (mandatory)</label>
        <select 
          value={formData.bookSerialNo}
          onChange={(e) => setFormData({...formData, bookSerialNo: e.target.value})}
        >
          <option value="">Select Book</option>
          {books.map(book => (
            <option key={book.serialNo} value={book.serialNo}>
              {book.serialNo} - {book.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Membership ID</label>
        <select 
          value={formData.membershipId}
          onChange={(e) => setFormData({...formData, membershipId: e.target.value})}
        >
          <option value="">Select Membership</option>
          {memberships.map(m => (
            <option key={m.id} value={m.id}>
              {m.id} - {m.firstName} {m.lastName}
            </option>
          ))}
        </select>
      </div>
      <button 
        onClick={handleLoadIssueDetails} 
        disabled={loading}
        className="btn-secondary"
      >
        {loading ? 'Loading...' : 'Load Issue Details'}
      </button>
      
      <div className="form-group">
        <label>Issue Date (auto, non-editable)</label>
        <input type="date" value={formData.issueDate} disabled />
      </div>
      <div className="form-group">
        <label>Return Date (expected)</label>
        <input 
          type="date" 
          value={formData.expectedReturnDate} 
          disabled 
        />
      </div>
      <div className="form-group">
        <label>Remarks (optional)</label>
        <textarea 
          value={formData.remarks}
          onChange={(e) => setFormData({...formData, remarks: e.target.value})}
        />
      </div>
      {error && <div className="error">{error}</div>}
      <button onClick={handleConfirm} className="btn-primary">
        Confirm & Go to Pay Fine
      </button>
    </div>
  );
};

export default ReturnBook;
