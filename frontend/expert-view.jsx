import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ExpertView.css';

const ExpertView = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    specialization: '-',
    experience: '-',
    qualification: '-',
    location: '-',
    phone: '-'
  });
  
  const [expertName, setExpertName] = useState("Expert");

  useEffect(() => {
    const loadProfile = async () => {
      const viewExpertId = localStorage.getItem("viewExpertId");
      const viewExpertName = localStorage.getItem("viewExpertName");

      if (!viewExpertId) {
        alert("Login required or expert not selected");
        navigate('/login');
        return;
      }

      setExpertName(viewExpertName || "Expert");

      try {
        const res = await fetch(`http://localhost:5000/api/users/expert-profile/${viewExpertId}`);
        
        if (!res.ok) {
          alert("Server error (API not working)");
          return;
        }

        const data = await res.json();

        if (!data.exists) {
          alert("Profile not created");
          navigate('/expert-profile');
          return;
        }

        setProfile({
          specialization: data.specialization || "-",
          experience: data.experience || "-",
          qualification: data.qualification || "-",
          location: data.location || "-",
          phone: data.phone || "-"
        });

      } catch (error) {
        console.error("❌ Profile error:", error);
        alert("Failed to load profile");
      }
    };

    loadProfile();
  }, [navigate]);

  return (
    <div className="expert-view-wrapper">
      <div className="container">
        
        {/* LEFT PANEL */}
        <div className="left-panel">
          <img src="images/ganesh.jpg" alt="Profile" />
          <h2>{expertName}</h2>
          <p>{profile.location}</p>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <h1>👨‍🌾 Expert Profile</h1>
          <div className="info-row">🌾 Specialization: <span>{profile.specialization}</span></div>
          <div className="info-row">📅 Experience: <span>{profile.experience}</span></div>
          <div className="info-row">🎓 Qualification: <span>{profile.qualification}</span></div>
          <div className="info-row">📍 Location: <span>{profile.location}</span></div>
          <div className="info-row">📞 Phone: <span>{profile.phone}</span></div>

          <button className="edit-btn" onClick={() => navigate('/expert-profile')}>
            Edit Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default ExpertView;