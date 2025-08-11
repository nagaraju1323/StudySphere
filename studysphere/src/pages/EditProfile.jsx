import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './EditProfile.css';

const EditProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const initialData = location.state || {};

  const [formData, setFormData] = useState({
    name: initialData.name || '',
    institution: initialData.institution || '',
    languages: initialData.languages || '',
    profileImage: initialData.profileImage || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save logic here
    navigate('/profile');
  };

  return (
    <div className="edit-profile-container">
      <h2>Edit Profile</h2>
      <form onSubmit={handleSubmit} className="edit-form">
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Institution:
          <input
            type="text"
            name="institution"
            value={formData.institution}
            onChange={handleChange}
          />
        </label>

        <label>
          Languages Used:
          <input
            type="text"
            name="languages"
            value={formData.languages}
            onChange={handleChange}
          />
        </label>

        <label>
          Profile Image URL:
          <input
            type="text"
            name="profileImage"
            value={formData.profileImage}
            onChange={handleChange}
          />
        </label>

        <button type="submit" className="save-btn">Save Changes</button>
      </form>
    </div>
  );
};

export default EditProfile;
