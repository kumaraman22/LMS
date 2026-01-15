import React from 'react';
import { Link } from 'react-router-dom';

const TransactionsHome = () => {
  return (
    <div className="page">
      <h2>Transactions</h2>
      <div className="transaction-grid">
        <Link to="/transactions/book-available" className="transaction-card">
          <h3>Is book available?</h3>
        </Link>
        <Link to="/transactions/book-issue" className="transaction-card">
          <h3>Issue book?</h3>
        </Link>
        <Link to="/transactions/return-book" className="transaction-card">
          <h3>Return book?</h3>
        </Link>
        <Link to="/transactions/pay-fine" className="transaction-card">
          <h3>Pay Fine?</h3>
        </Link>
      </div>
    </div>
  );
};

export default TransactionsHome;
