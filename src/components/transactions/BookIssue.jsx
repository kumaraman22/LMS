import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { membershipsApi } from '../../api/membershipsApi';
import { transactionsApi } from '../../api/transactionsApi';

const BookIssue = () => {
  const navigate = useNavigate();
  const [memberships, setMemberships] = useState([]);
  const [formData, setFormData] = useState({
    bookName: '',
    author: '',
    membershipId: '',
    issueDate: new Date().toISOString().split('T'),
    returnDate: '',
    remarks: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load selected book from session
    const serial = sessionStorage.getItem('selectedBookSerial');
    if (!serial) {
      navigate('/transactions/search-results');
      return;
    }

    // Load memberships
    loadMemberships();
    
    // Set return date 15 days from today
    const today = new Date();
    const returnDate = new Date(today.getTime() + 15 * 24 * 60 * 60 * 1000);
    setFormData(prev => ({
      ...prev,
      returnDate: returnDate.toISOString().split('T')
    }));
  }, [navigate]);

  const loadMemberships = async () => {
    try {
      const data = await membershipsApi.getActive();
      setMemberships(data);
    } catch (error) {
      setError('Failed to load memberships');
    }
  };

  const handleSubmit = async () => {
    if (!formData.bookName || !formData.author || !formData.membershipId || 
        !formData.issueDate || !formData.returnDate) {
      setError('All fields are required');
      return;
    }

    const today = new Date().toISOString().split('T');
    if (formData.issueDate < today) {
      setError('Issue date cannot be earlier than today');
      return;
    }

    const issueDate = new Date(formData.issueDate);
    const returnDate = new Date(formData.returnDate);
    const diffDays = (returnDate - issueDate) / (1000 * 60 * 60 * 24);
    if (diffDays > 15) {
      setError('Return date cannot be more than 15 days from issue date');
      return;
    }

    setLoading(true);
    try {
      const serial = sessionStorage.getItem('selectedBookSerial');
      await transactionsApi.issueBook({
        bookSerialNo: serial,
        membershipId: formData.membershipId,
        issueDate: formData.issueDate,
        returnDate: formData.returnDate,
        remarks: formData.remarks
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
      <h2>Book Issue</h2>
      <div className="form-group">
        <label>Book Name</label>
        <input value={formData.bookName} disabled />
      </div>
      <div className="form-group">
        <label>Author</label>
        <input value={formData.author} disabled />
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
      <div className="form-group">
        <label>Issue Date</label>
        <input 
          type="date" 
          value={formData.issueDate}
          onChange={(e) => setFormData({...formData, issueDate: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Return Date</label>
        <input 
          type="date" 
          value={formData.returnDate}
          onChange={(e) => setFormData({...formData, returnDate: e.target.value})}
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
      <button onClick={handleSubmit} disabled={loading} className="btn-primary">
        {loading ? 'Processing...' : 'Confirm Issue'}
      </button>
    </div>
  );
};

export default BookIssue;
