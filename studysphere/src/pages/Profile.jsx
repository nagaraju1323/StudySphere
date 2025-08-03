import { useState } from 'react';
import './Profile.css';

const Profile = () => {
  const [profileImage, setProfileImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-wrapper">
        <h2 className="profile-heading">👤 Your Profile</h2>

        <form className="profile-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="Enter your full name" />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="you@example.com" />
          </div>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" placeholder="@yourhandle" />
          </div>

          <div className="form-group">
            <label htmlFor="bio">Bio</label>
            <textarea id="bio" rows="3" placeholder="Tell us something about yourself..." />
          </div>

          <div className="form-group">
            <label>Profile Picture</label>
            <label htmlFor="profileImage" className="profile-pic-placeholder cursor-pointer">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="profile-preview" />
              ) : (
                '📷'
              )}
            </label>
            <input
              type="file"
              id="profileImage"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
          </div>

          <button type="submit" className="save-button">Save Changes</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
