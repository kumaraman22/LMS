import React, { useState, useEffect } from 'react';
import { transactionsApi } from '../../api/transactionsApi';

const ActiveIssues = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadIssues = async () => {
      try {
        const data = await transactionsApi.getActiveIssues();
        setIssues(data);
      } catch (err) {
        setError('Failed to load active issues');
      } finally {
        setLoading(false);
      }
    };
    loadIssues();
  }, []);

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page"><div className="error">{error}</div></div>;

  return (
    <div className="page">
      <h2>Active Issues</h2>
      {issues.length === 0 ? (
        <p>No active issues found</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Serial No</th>
              <th>Name of Book/Movie</th>
              <th>Membership Id</th>
              <th>Date of Issue</th>
              <th>Date of Return</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id}>
                <td>{issue.bookSerialNo}</td>
                <td>{issue.bookName}</td>
                <td>{issue.membershipId}</td>
                <td>{issue.issueDate}</td>
                <td>{issue.returnDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ActiveIssues;
