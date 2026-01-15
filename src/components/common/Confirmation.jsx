import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Confirmation = () => {
  const { currentUser } = useAuth();
  const homePath = currentUser?.role === 'admin' ? '/admin' : '/user';

  return (
    <div className="page">
      <h2>✓ Transaction completed successfully</h2>
      <div className="confirmation-actions">
        <Link to={homePath} className="btn-primary">Go to Home</Link>
      </div>
    </div>
  );
};

export default Confirmation;
