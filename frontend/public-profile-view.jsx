import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PublicProfileView.css';

const PublicProfileView = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ phone: '-', location: '-', interests: '-' });
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Login required");
      navigate('/login');
      return;
    }

    setUserName(user.name || "User");

    const loadProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/public-profile/${user.id}`);
        const data = await res.json();

        if (data.exists) {
          setProfile({
            phone: data.phone || "-",
            location: data.location || "-",
            interests: data.interests || "-"
          });
        }
      } catch (err) {
        console.error("Profile error:", err);
      }
    };

    loadProfile();
  }, [navigate]);

  return (
    <div className="public-profile-view-wrapper">
      <div className="container">
        <div className="left">
          <img src="images/ganesh.jpg" alt="Profile" />
          <h2>{userName}</h2>
          <p>{profile.location}</p>
        </div>

        <div className="right">
          <h1>🌾 Public Profile</h1>
          <p><b>Phone:</b> <span>{profile.phone}</span></p>
          <p><b>Location:</b> <span>{profile.location}</span></p>
          <p><b>Interests:</b> <span>{profile.interests}</span></p>
          <button style={{marginTop: '20px', padding: '10px 20px', cursor: 'pointer', borderRadius: '5px', background: 'white'}} onClick={() => navigate('/public-dashboard')}>⬅ Back</button>
        </div>
      </div>
    </div>
  );
};

export default PublicProfileView;