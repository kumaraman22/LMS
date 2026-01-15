import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const MaintenanceHome = () => {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <div className="page">
        <h2>Maintenance</h2>
        <p>Only admin can access maintenance features.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Maintenance</h2>
      <div className="maintenance-grid">
        <Link to="/maintenance/add-membership" className="maintenance-card">
          <h3>Add Membership</h3>
        </Link>
        <Link to="/maintenance/update-membership" className="maintenance-card">
          <h3>Update Membership</h3>
        </Link>
        <Link to="/maintenance/add-book" className="maintenance-card">
          <h3>Add Book/Movie</h3>
        </Link>
        <Link to="/maintenance/update-book" className="maintenance-card">
          <h3>Update Book/Movie</h3>
        </Link>
        <Link to="/maintenance/user-management" className="maintenance-card">
          <h3>User Management</h3>
        </Link>
      </div>
    </div>
  );
};

export default MaintenanceHome;
