import React from 'react';
import { Link } from 'react-router-dom';

const AdminHome = () => {
  return (
    <div className="page">
      <h2>Admin Home Page</h2>
      <div className="home-grid">
        <Link to="/maintenance" className="home-card">
          <h3>Maintenance</h3>
          <p>Add/Update Books, Memberships, Users</p>
        </Link>
        <Link to="/reports" className="home-card">
          <h3>Reports</h3>
          <p>All reports available</p>
        </Link>
        <Link to="/transactions" className="home-card">
          <h3>Transactions</h3>
          <p>Issue/Return books</p>
        </Link>
      </div>

      <h3>Product Details (Code Ranges)</h3>
      <div className="code-ranges">
        <table className="table">
          <thead>
            <tr>
              <th>Code No From</th>
              <th>Code No To</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>SCBM000001</td><td>SCBM000004</td><td>Science</td></tr>
            <tr><td>ECBM000001</td><td>ECBM000004</td><td>Economics</td></tr>
            <tr><td>FCBM000001</td><td>FCBM000004</td><td>Fiction</td></tr>
            <tr><td>CHBM000001</td><td>CHBM000004</td><td>Children</td></tr>
            <tr><td>PDBM000001</td><td>PDBM000004</td><td>Personal Development</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminHome;
