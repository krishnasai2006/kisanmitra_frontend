import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FarmerView.css';

const FarmerView = () => {
  const navigate = useNavigate();
  const [farmerName, setFarmerName] = useState("Farmer");
  const [profile, setProfile] = useState({
    crops: '-',
    land_area: '-',
    soil_type: '-',
    location: '-',
    irrigation_type: '-'
  });

  useEffect(() => {
    let user = null;
    
    // Support both Government + Farmer Login
    const viewFarmerId = localStorage.getItem("viewFarmerId");
    const viewFarmerName = localStorage.getItem("viewFarmerName");

    if (viewFarmerId) {
      user = { id: viewFarmerId, name: viewFarmerName };
    } else {
      user = JSON.parse(localStorage.getItem("user"));
    }

    if (!user) {
      alert("Login required");
      navigate('/login');
      return;
    }

    setFarmerName(user.name || "Farmer");

    const loadProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/farmer-profile/${user.id}`);
        const data = await res.json();

        if (!data.exists) {
          alert("Profile not created");
          return;
        }

        setProfile({
          crops: data.crops || "-",
          land_area: data.land_area ? `${data.land_area} acres` : "-",
          soil_type: data.soil_type || "-",
          location: data.location || "-",
          irrigation_type: data.irrigation_type || "-"
        });

      } catch (error) {
        console.error("Profile error:", error);
        alert("Failed to load profile");
      }
    };

    loadProfile();
  }, [navigate]);

  return (
    <div className="farmer-view-wrapper">
      <div className="container">
        
        {/* LEFT PANEL */}
        <div className="left-panel">
          <img src="images/ganesh.jpg" alt="Profile" />
          <h2>{farmerName}</h2>
          <p>{profile.location}</p>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <h1>👨‍🌾 Farmer Profile</h1>
          <div className="info-row">🌾 Crops: <span>{profile.crops}</span></div>
          <div className="info-row">📏 Land Area: <span>{profile.land_area}</span></div>
          <div className="info-row">🌱 Soil Type: <span>{profile.soil_type}</span></div>
          <div className="info-row">📍 Location: <span>{profile.location}</span></div>
          <div className="info-row">💧 Irrigation: <span>{profile.irrigation_type}</span></div>
        </div>

      </div>
    </div>
  );
};

export default FarmerView;