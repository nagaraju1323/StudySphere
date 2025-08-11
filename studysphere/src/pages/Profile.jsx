import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';
import { FaTrophy, FaPen, FaCheckCircle, FaStar } from 'react-icons/fa';
import { BsBarChartFill } from 'react-icons/bs';

const Profile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Initial profile data
  const [profileData, setProfileData] = useState({
    username: 'abc',
    initial: 'Z',
    streak: 1,
    totalDays: 1468,
    institution: 'GRADUATE APTITUDE TEST IN ENGINEERING ',
    rank: 194,
    languages: 'Jee Main, GATE, NEET, NDA',
    codingScore: 1024,
    problemsSolved: 518,
    contestRating: '—',
  });
  
  // State for handling image previews and saving
  const [profileImage, setProfileImage] = useState(null); // Holds the final saved image
  const [tempImage, setTempImage] = useState(null); // Holds the temporary preview image

  const streakPercentage = (profileData.streak / profileData.totalDays) * 100;

  // Function to trigger file input click
  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  // Function to handle file selection and create a preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTempImage(URL.createObjectURL(file));
    }
  };

  // Function to save the previewed image
  const handleSaveImage = () => {
    setProfileImage(tempImage);
    setTempImage(null);
  };

  // Function to navigate to the edit profile page
  const handleEditClick = () => {
    navigate('/edit-profile', { state: { profileData, profileImage } });
  };

  return (
    <div className="profile-body">
      <div className="profile-card">
        <button className="edit-profile-btn" onClick={handleEditClick}>
          <FaPen /> Edit Profile
        </button>
        
        <div className="profile-content">
          {/* Left Section */}
          <div className="profile-left">
            <div className="profile-avatar-container">
              <div className="profile-avatar clickable" onClick={handleImageClick}>
                {tempImage || profileImage ? (
                  <img 
                    src={tempImage || profileImage} 
                    alt="Profile" 
                    className="avatar-image"
                  />
                ) : (
                  profileData.initial
                )}
                <div className="avatar-edit-icon">
                  <FaPen />
                </div>
              </div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
            {tempImage && (
              <button className="save-image-btn" onClick={handleSaveImage}>
                Save Image
              </button>
            )}

            <h1 className="profile-username">{profileData.username}</h1>
            <a href="#" className="potd-link">Current POTD Streak</a>
            <div className="streak-container">
              <div className="streak-circle" style={{'--percentage': `${streakPercentage}deg`}}>
                <div className="streak-text">
                  <span className="streak-count">0{profileData.streak}</span>
                  <span className="streak-total">/{profileData.totalDays} days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="profile-right">
             <div className="profile-info">
              <div className="info-item">
                <p className="info-label">Current Course</p>
                <p className="info-value institution-name">{profileData.institution}</p>
                <div className="rank">
                  <FaTrophy className="rank-icon" /> {profileData.rank} Rank
                </div>
              </div>
              <div className="info-item language-item">
                <p className="info-label">Courses Used</p>
                <p className="info-value">{profileData.languages}</p>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <p className="stat-label">Coding Score</p>
                <div className="stat-value-container">
                  <p className="stat-value">{profileData.codingScore}</p>
                  <BsBarChartFill className="stat-icon" />
                </div>
              </div>
              <div className="stat-card">
                <p className="stat-label">Problem Solved</p>
                <div className="stat-value-container">
                  <p className="stat-value">{profileData.problemsSolved}</p>
                  <FaCheckCircle className="stat-icon solved" />
                </div>
              </div>
              <div className="stat-card">
                <p className="stat-label">Contest Rating</p>
                <div className="stat-value-container">
                  <p className="stat-value">{profileData.contestRating}</p>
                  <FaStar className="stat-icon rating" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* The footer section has been completely removed */}

      </div>
    </div>
  );
};

export default Profile;