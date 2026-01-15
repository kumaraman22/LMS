import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="page">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <div className="confirmation-actions">
        <Link to="/" className="btn-primary">Go to Login</Link>
      </div>
    </div>
  );
};

export default NotFound;
