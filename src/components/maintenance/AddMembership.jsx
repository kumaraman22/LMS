import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { membershipsApi } from '../../api/membershipsApi';

const AddMembership = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    contactNo: '',
    address: '',
    aadharNo: '',
    startDate: new Date().toISOString().split('T')[0],
    duration: '6m'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!formData.firstName || !formData.lastName || !formData.contactNo || 
        !formData.address || !formData.aadharNo || !formData.startDate) {
      setError('All fields are mandatory');
      return;
    }

    setLoading(true);
    try {
      let endDate = new Date(formData.startDate);
      if (formData.duration === '6m') endDate.setMonth(endDate.getMonth() + 6);
      if (formData.duration === '1y') endDate.setFullYear(endDate.getFullYear() + 1);
      if (formData.duration === '2y') endDate.setFullYear(endDate.getFullYear() + 2);
      
      await membershipsApi.add({
        ...formData,
        endDate: endDate.toISOString().split('T')[0],
        status: 'Active',
        pendingFine: 0
      });
      navigate('/confirmation');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Add Membership</h2>
      <div className="form-group">
        <label>First Name *</label>
        <input 
          value={formData.firstName}
          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Last Name *</label>
        <input 
          value={formData.lastName}
          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Contact Number *</label>
        <input 
          value={formData.contactNo}
          onChange={(e) => setFormData({...formData, contactNo: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Address *</label>
        <input 
          value={formData.address}
          onChange={(e) => setFormData({...formData, address: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Aadhar Card No *</label>
        <input 
          value={formData.aadharNo}
          onChange={(e) => setFormData({...formData, aadharNo: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Start Date *</label>
        <input 
          type="date"
          value={formData.startDate}
          onChange={(e) => setFormData({...formData, startDate: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Membership Duration *</label>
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
      {error && <div className="error">{error}</div>}
      <button onClick={handleSubmit} disabled={loading} className="btn-primary">
        {loading ? 'Adding...' : 'Confirm'}
      </button>
    </div>
  );
};

export default AddMembership;
