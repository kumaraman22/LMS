import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Logout = () => {
  const { logout } = useAuth();

  React.useEffect(() => {
    logout();
  }, [logout]);

  return (
    <div className="page">
      <h2>You have successfully logged out</h2>
    </div>
  );
};

export default Logout;
