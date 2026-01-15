import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { membershipsApi } from '../../api/membershipsApi';

const UpdateMembership = () => {
  const [memberships, setMemberships] = useState([]);
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [formData, setFormData] = useState({
    membershipId: '',
    duration: '6m',
    remove: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadMemberships();
  }, []);

  const loadMemberships = async () => {
    try {
      const data = await membershipsApi.getAll();
      setMemberships(data);
    } catch (error) {
      setError('Failed to load memberships');
    }
  };

  const handleMembershipChange = (e) => {
    const id = e.target.value;
    const membership = memberships.find(m => m.id === id);
    setSelectedMembership(membership);
    setFormData(prev => ({ ...prev, membershipId: id }));
  };

  const handleSubmit = async () => {
    if (!formData.membershipId) {
      setError('Please select a membership');
      return;
    }

    setLoading(true);
    try {
      if (formData.remove) {
        await membershipsApi.update(formData.membershipId, { status: 'Inactive' });
      } else {
        let endDate = new Date(selectedMembership.endDate);
        if (formData.duration === '6m') endDate.setMonth(endDate.getMonth() + 6);
        if (formData.duration === '1y') endDate.setFullYear(endDate.getFullYear() + 1);
        if (formData.duration === '2y') endDate.setFullYear(endDate.getFullYear() + 2);
        
        await membershipsApi.update(formData.membershipId, { 
          endDate: endDate.toISOString().split('T')[0] 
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
      <h2>Update Membership</h2>
      <div className="form-group">
        <label>Membership Number *</label>
        <select 
          value={formData.membershipId}
          onChange={handleMembershipChange}
        >
          <option value="">Select Membership</option>
          {memberships.map(m => (
            <option key={m.id} value={m.id}>
              {m.id} - {m.firstName} {m.lastName} ({m.status})
            </option>
          ))}
        </select>
      </div>
      
      {selectedMembership && (
        <>
          <div className="info-display">
            <p><strong>Current End Date:</strong> {selectedMembership.endDate}</p>
            <p><strong>Status:</strong> {selectedMembership.status}</p>
          </div>
          
          <div className="form-group">
            <label>Membership Extension</label>
            <div className="radio-group">
              <label>
                <input 
                  type="radio" 
                  value="6m"
                  checked={formData.duration === '6m'}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                />
                Six months
              </label>
              <label>
                <input 
                  type="radio" 
                  value="1y"
                  checked={formData.duration === '1y'}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                />
                One year
              </label>
              <label>
                <input 
                  type="radio" 
                  value="2y"
                  checked={formData.duration === '2y'}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                />
                Two years
              </label>
            </div>
          </div>
          
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={formData.remove}
                onChange={(e) => setFormData({...formData, remove: e.target.checked})}
              />
              Remove Membership
            </label>
          </div>
        </>
      )}
      
      {error && <div className="error">{error}</div>}
      <button onClick={handleSubmit} disabled={loading || !formData.membershipId} className="btn-primary">
        {loading ? 'Updating...' : 'Confirm'}
      </button>
    </div>
  );
};

export default UpdateMembership;
