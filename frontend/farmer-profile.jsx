import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FarmerProfile.css';

const FarmerProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    crops: '',
    land_area: '',
    soil_type: '',
    location: '',
    irrigation_type: ''
  });
  const [photoPreview, setPhotoPreview] = useState("images/ganesh.jpg");
  const [message, setMessage] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      alert("Please login first");
      navigate('/login');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoPreview(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveFarmerProfile = async () => {
    const { crops, land_area, soil_type, location, irrigation_type } = formData;

    if (!crops || !land_area || !soil_type || !location || !irrigation_type) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/farmer-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          crops,
          land_area,
          soil_type,
          location,
          irrigation_type
        })
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok) {
        setTimeout(() => {
          navigate('/farmer');
        }, 1500);
      }
    } catch (error) {
      setMessage("Error saving profile");
      console.error(error);
    }
  };

  return (
    <div className="farmer-profile-wrapper">
      <div className="profile-card">
        <h1>🌾 Complete Your Farmer Profile</h1>
        
        <img id="photoPreview" src={photoPreview} alt="Farmer Photo" />
        <input type="file" id="photo" accept="image/*" onChange={handlePhotoChange} />

        <input type="text" id="crops" placeholder="Crops (e.g., Rice, Wheat)" value={formData.crops} onChange={handleChange} />
        <input type="text" id="land_area" placeholder="Land Area (in acres)" value={formData.land_area} onChange={handleChange} />
        <input type="text" id="soil_type" placeholder="Soil Type" value={formData.soil_type} onChange={handleChange} />
        <input type="text" id="location" placeholder="Location" value={formData.location} onChange={handleChange} />
        <input type="text" id="irrigation_type" placeholder="Irrigation Type" value={formData.irrigation_type} onChange={handleChange} />

        <button onClick={saveFarmerProfile}>Save Profile</button>
        <p id="message">{message}</p>
      </div>
    </div>
  );
};

export default FarmerProfile;