import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { currentUser, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!currentUser) return null;

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span>Logged in as: {currentUser.name || currentUser.id} ({currentUser.role})</span>
      </div>
      <div className="nav-center">
        <Link to={currentUser.role === 'admin' ? '/admin' : '/user'}>Home</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/reports">Reports</Link>
        {isAdmin && <Link to="/maintenance">Maintenance</Link>}
      </div>
      <div className="nav-right">
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
