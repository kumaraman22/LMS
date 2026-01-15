import React, { useState, useEffect } from 'react';
import { transactionsApi } from '../../api/transactionsApi';

const IssueRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const data = await transactionsApi.getIssueRequests();
        setRequests(data);
      } catch (err) {
        setError('Failed to load issue requests');
      } finally {
        setLoading(false);
      }
    };
    loadRequests();
  }, []);

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page"><div className="error">{error}</div></div>;

  return (
    <div className="page">
      <h2>Pending Issue Requests</h2>
      {requests.length === 0 ? (
        <p>No pending issue requests</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Book Serial</th>
              <th>Member ID</th>
              <th>Requested Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id}>
                <td>{request.id}</td>
                <td>{request.bookSerialNo}</td>
                <td>{request.membershipId}</td>
                <td>{request.requestedDate}</td>
                <td>{request.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default IssueRequests;
