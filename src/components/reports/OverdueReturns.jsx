import React, { useState, useEffect } from 'react';
import { transactionsApi } from '../../api/transactionsApi';

const OverdueReturns = () => {
  const [overdue, setOverdue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOverdue = async () => {
      try {
        const data = await transactionsApi.getOverdueReturns();
        setOverdue(data);
      } catch (err) {
        setError('Failed to load overdue returns');
      } finally {
        setLoading(false);
      }
    };
    loadOverdue();
  }, []);

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page"><div className="error">{error}</div></div>;

  return (
    <div className="page">
      <h2>Overdue Returns</h2>
      {overdue.length === 0 ? (
        <p>No overdue returns</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Serial No Book</th>
              <th>Name of Book</th>
              <th>Membership Id</th>
              <th>Date of Issue</th>
              <th>Date of Return</th>
              <th>Fine Calculations</th>
            </tr>
          </thead>
          <tbody>
            {overdue.map((item) => (
              <tr key={item.id}>
                <td>{item.bookSerialNo}</td>
                <td>{item.bookName}</td>
                <td>{item.membershipId}</td>
                <td>{item.issueDate}</td>
                <td>{item.returnDate}</td>
                <td>₹{item.calculatedFine || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OverdueReturns;
