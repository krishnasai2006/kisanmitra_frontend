import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PublicProfile.css';

const PublicProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ phone: '', location: '', interests: '' });
  const [photoPreview, setPhotoPreview] = useState("images/default-user.png");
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
      reader.onload = (event) => setPhotoPreview(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const savePublicProfile = async () => {
    if (!formData.phone || !formData.location || !formData.interests) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/public-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          phone: formData.phone,
          location: formData.location,
          interests: formData.interests
        })
      });

      if (!res.ok) {
        setMessage("Error saving profile");
        return;
      }

      const data = await res.json();
      setMessage(data.message);

      setTimeout(() => navigate('/public-dashboard'), 1500);
    } catch (err) {
      setMessage("Server Connection Error");
    }
  };

  return (
    <div className="public-profile-wrapper">
      <div className="profile-card">
        <h1>🌾 Complete Public Profile</h1>
        <img id="photoPreview" src={photoPreview} alt="User" />
        <input type="file" id="photo" accept="image/*" onChange={handlePhotoChange} />
        <input type="text" id="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        <input type="text" id="location" placeholder="Location (City, State)" value={formData.location} onChange={handleChange} />
        <input type="text" id="interests" placeholder="Interests (e.g., Organic buying, Farming tips)" value={formData.interests} onChange={handleChange} />
        <button onClick={savePublicProfile}>Save Profile</button>
        <p id="message">{message}</p>
      </div>
    </div>
  );
};

export default PublicProfile;