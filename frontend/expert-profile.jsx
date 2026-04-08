import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ExpertProfile.css';

const ExpertProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    specialization: '',
    experience: '',
    qualification: '',
    location: '',
    phone: ''
  });
  const [message, setMessage] = useState('');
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

  const saveExpertProfile = async () => {
    const { specialization, experience, qualification, location, phone } = formData;

    if (!specialization || !experience || !qualification || !location || !phone) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/expert-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          specialization,
          experience,
          qualification,
          location,
          phone
        })
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok) {
        setTimeout(() => {
          navigate('/expert');
        }, 1500);
      }
    } catch (error) {
      setMessage("Error saving profile");
      console.error(error);
    }
  };

  return (
    <div className="expert-profile-wrapper">
      <div className="container">
        <h1>👨‍🌾 Complete Expert Profile</h1>

        <input type="text" id="specialization" placeholder="Specialization" value={formData.specialization} onChange={handleChange} />
        <input type="number" id="experience" placeholder="Experience (Years)" value={formData.experience} onChange={handleChange} />
        <input type="text" id="qualification" placeholder="Qualification" value={formData.qualification} onChange={handleChange} />
        <input type="text" id="location" placeholder="Location" value={formData.location} onChange={handleChange} />
        <input type="text" id="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />

        <button onClick={saveExpertProfile}>Save Profile</button>
        <p id="message">{message}</p>
      </div>
    </div>
  );
};

export default ExpertProfile;