import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './GovernmentProfile.css';

const GovernmentProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    department: '',
    district: '',
    phone: '',
    address: ''
  });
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

  const saveGovernmentProfile = async () => {
    const { department, district, phone, address } = formData;

    if (!department || !district || !phone || !address) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/government-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          department,
          district,
          phone,
          address
        })
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok) {
        setTimeout(() => {
          navigate('/government-dashboard');
        }, 1500);
      }
    } catch (error) {
      setMessage("Server connection error");
    }
  };

  return (
    <div className="government-profile-wrapper">
      <div className="profile-card">
        <h1>🏛 Government Officer Profile</h1>
        
        <img id="photoPreview" src={photoPreview} alt="Officer Photo" />
        <input type="file" id="photo" accept="image/*" onChange={handlePhotoChange} />

        <input type="text" id="department" placeholder="Department (Agriculture Dept)" value={formData.department} onChange={handleChange} />
        <input type="text" id="district" placeholder="District" value={formData.district} onChange={handleChange} />
        <input type="text" id="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        <input type="text" id="address" placeholder="Office Address" value={formData.address} onChange={handleChange} />

        <button onClick={saveGovernmentProfile}>Save Profile</button>
        <p id="message">{message}</p>
      </div>
    </div>
  );
};

export default GovernmentProfile;