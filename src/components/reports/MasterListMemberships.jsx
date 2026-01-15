import React, { useState, useEffect } from 'react';
import { membershipsApi } from '../../api/membershipsApi';

const MasterListMemberships = () => {
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMemberships = async () => {
      try {
        const data = await membershipsApi.getActive();
        setMemberships(data);
      } catch (err) {
        setError('Failed to load memberships');
      } finally {
        setLoading(false);
      }
    };
    loadMemberships();
  }, []);

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page"><div className="error">{error}</div></div>;

  return (
    <div className="page">
      <h2>Master List of Memberships (Active)</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Membership Id</th>
            <th>Name</th>
            <th>Contact No</th>
            <th>Address</th>
            <th>Aadhar</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Pending Fine</th>
          </tr>
        </thead>
        <tbody>
          {memberships.map((membership) => (
            <tr key={membership.id}>
              <td>{membership.id}</td>
              <td>{membership.firstName} {membership.lastName}</td>
              <td>{membership.contactNo}</td>
              <td>{membership.address}</td>
              <td>{membership.aadharNo}</td>
              <td>{membership.startDate}</td>
              <td>{membership.endDate}</td>
              <td>{membership.status}</td>
              <td>₹{membership.pendingFine || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MasterListMemberships;
