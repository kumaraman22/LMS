import React from 'react';
import { Link } from 'react-router-dom';

const Cancel = () => {
  return (
    <div className="page">
      <h2>Transaction cancelled</h2>
      <div className="confirmation-actions">
        <Link to="/transactions" className="btn-primary">Transactions</Link>
        <Link to="/" className="btn-secondary">Home</Link>
      </div>
    </div>
  );
};

export default Cancel;
