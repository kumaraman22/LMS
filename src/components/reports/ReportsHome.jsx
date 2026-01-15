import React from 'react';
import { Link } from 'react-router-dom';

const ReportsHome = () => {
  return (
    <div className="page">
      <h2>Available Reports</h2>
      <div className="reports-grid">
        <Link to="/reports/master-books" className="report-card">
          <h3>Master List of Books</h3>
        </Link>
        <Link to="/reports/master-movies" className="report-card">
          <h3>Master List of Movies</h3>
        </Link>
        <Link to="/reports/master-memberships" className="report-card">
          <h3>Master List of Memberships</h3>
        </Link>
        <Link to="/reports/active-issues" className="report-card">
          <h3>Active Issues</h3>
        </Link>
        <Link to="/reports/overdue-returns" className="report-card">
          <h3>Overdue Returns</h3>
        </Link>
        <Link to="/reports/issue-requests" className="report-card">
          <h3>Pending Issue Requests</h3>
        </Link>
      </div>
    </div>
  );
};

export default ReportsHome;
