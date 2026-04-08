import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Expert.css'; // Add the specific CSS here

const Expert = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate('/login');
    } else {
      setUserName(user.name);
    }
  }, [navigate]);

  return (
    <div className="expert-dashboard-wrapper">
      <div className="sidebar">
        <h3>👨‍🌾 Expert Panel</h3>
        <button onClick={() => navigate('/expert-questions')}>
          📩 Farmer Questions
        </button>
        <button onClick={() => navigate('/expert-view')}>
          👤 My Profile
        </button>
      </div>

      <div className="content">
        <h2>Welcome Expert 👨‍🌾</h2>
      </div>

      <div className="profile">
        <img 
          src="images/ganesh.jpg" 
          alt="Profile" 
          onClick={() => navigate('/expert-view')}
          style={{ cursor: 'pointer' }}
        />
        <p>{userName}</p>
      </div>
    </div>
  );
};

export default Expert;