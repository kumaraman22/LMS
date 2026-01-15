import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersApi } from '../../api/usersApi';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [mode, setMode] = useState('new');
  const [formData, setFormData] = useState({
    userId: '',
    name: '',
    password: '',
    isActive: true,
    isAdmin: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await usersApi.getAll();
      setUsers(data);
    } catch (error) {
      setError('Failed to load users');
    }
  };

  const handleSubmit = async () => {
    if (!formData.name) {
      setError('Name is mandatory');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'new') {
        await usersApi.add({
          userId: formData.userId || formData.name.toLowerCase().replace(/\s+/g, ''),
          password: formData.password || 'password',
          name: formData.name,
          isActive: formData.isActive,
          isAdmin: formData.isAdmin
        });
      } else {
        await usersApi.update(formData.userId, {
          name: formData.name,
          active: formData.isActive,
          role: formData.isAdmin ? 'admin' : 'user'
        });
      }
      navigate('/confirmation');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>User Management</h2>
      <div className="form-group">
        <label>Mode</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              value="new"
              checked={mode === 'new'}
              onChange={(e) => {
                setMode(e.target.value);
                setFormData({ userId: '', name: '', password: '', isActive: true, isAdmin: false });
              }}
            />
            New User
          </label>
          <label>
            <input 
              type="radio" 
              value="existing"
              checked={mode === 'existing'}
              onChange={(e) => {
                setMode(e.target.value);
                setFormData({ userId: '', name: '', password: '', isActive: true, isAdmin: false });
              }}
            />
            Existing User
          </label>
        </div>
      </div>

      {mode === 'existing' && (
        <div className="form-group">
          <label>Select User</label>
          <select 
            value={formData.userId}
            onChange={(e) => {
              const user = users.find(u => u.id === e.target.value);
              if (user) {
                setFormData({
                  userId: user.id,
                  name: user.name || user.id,
                  isActive: user.active !== false,
                  isAdmin: user.role === 'admin'
                });
              }
            }}
          >
            <option value="">--Select--</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>
                {user.id} - {user.name || user.id} ({user.role})
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="form-group">
        <label>Name *</label>
        <input 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>
      {mode === 'new' && (
        <>
          <div className="form-group">
            <label>User ID</label>
            <input 
              value={formData.userId}
              onChange={(e) => setFormData({...formData, userId: e.target.value})}
              placeholder="Will auto-generate if empty"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Default: password"
            />
          </div>
        </>
      )}
      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
          />
          Active
        </label>
      </div>
      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={formData.isAdmin}
            onChange={(e) => setFormData({...formData, isAdmin: e.target.checked})}
          />
          Admin
        </label>
      </div>
      {error && <div className="error">{error}</div>}
      <button onClick={handleSubmit} disabled={loading || !formData.name} className="btn-primary">
        {loading ? 'Processing...' : 'Confirm'}
      </button>
    </div>
  );
};

export default UserManagement;
