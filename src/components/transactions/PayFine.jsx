import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { transactionsApi } from '../../api/transactionsApi';

const PayFine = () => {
  const [transaction, setTransaction] = useState(null);
  const [formData, setFormData] = useState({
    actualReturnDate: new Date().toISOString().split('T')[0],
    finePaid: false,
    remarks: ''
  });
  const [error, setError] = useState('');
  const [fineAmount, setFineAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem('returnTransaction');
    if (stored) {
      setTransaction(JSON.parse(stored));
    } else {
      navigate('/transactions/return-book');
    }
  }, [navigate]);

  useEffect(() => {
    if (transaction?.expectedReturnDate) {
      const expected = new Date(transaction.expectedReturnDate);
      const actual = new Date(formData.actualReturnDate);
      const diffDays = Math.max(0, Math.floor((actual - expected) / (1000 * 60 * 60 * 24)));
      setFineAmount(diffDays * 5); // ₹5 per day
    }
  }, [transaction, formData.actualReturnDate]);

  const handleConfirm = async () => {
    if (fineAmount > 0 && !formData.finePaid) {
      setError('Fine must be marked as paid before confirming');
      return;
    }

    setLoading(true);
    try {
      await transactionsApi.payFine({
        transactionId: transaction.id,
        actualReturnDate: formData.actualReturnDate,
        finePaid: formData.finePaid,
        remarks: formData.remarks,
        fineAmount
      });
      sessionStorage.removeItem('returnTransaction');
      navigate('/confirmation');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!transaction) return <div>Loading...</div>;

  return (
    <div className="page">
      <h2>Pay Fine</h2>
      <div className="form-group">
        <label>Book Name</label>
        <input value={transaction.bookName || ''} disabled />
      </div>
      <div className="form-group">
        <label>Author</label>
        <input value={transaction.author || ''} disabled />
      </div>
      <div className="form-group">
        <label>Serial No</label>
        <input value={transaction.bookSerialNo || ''} disabled />
      </div>
      <div className="form-group">
        <label>Issue Date</label>
        <input type="date" value={transaction.issueDate} disabled />
      </div>
      <div className="form-group">
        <label>Return Date (expected)</label>
        <input type="date" value={transaction.expectedReturnDate} disabled />
      </div>
      <div className="form-group">
        <label>Actual Return Date</label>
        <input 
          type="date"
          value={formData.actualReturnDate}
          onChange={(e) => setFormData({...formData, actualReturnDate: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Fine Calculated</label>
        <input value={`₹${fineAmount}`} disabled />
      </div>
      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={formData.finePaid}
            onChange={(e) => setFormData({...formData, finePaid: e.target.checked})}
          />
          Fine Paid
        </label>
      </div>
      <div className="form-group">
        <label>Remarks (optional)</label>
        <textarea 
          value={formData.remarks}
          onChange={(e) => setFormData({...formData, remarks: e.target.value})}
        />
      </div>
      {error && <div className="error">{error}</div>}
      <button onClick={handleConfirm} disabled={loading} className="btn-primary">
        {loading ? 'Processing...' : 'Confirm'}
      </button>
    </div>
  );
};

export default PayFine;
