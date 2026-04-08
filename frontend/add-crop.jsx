import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddCrop.css'; // Make sure to move the CSS here

const AddCrop = () => {
  const navigate = useNavigate();
  const [cropName, setCropName] = useState('');
  const [seedingDate, setSeedingDate] = useState('');
  const [landSize, setLandSize] = useState('');

  const addCrop = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    
    if (!user) {
      alert("User not found. Please log in.");
      navigate('/login');
      return;
    }

    if (!cropName || !seedingDate || !landSize) {
      alert("Fill all fields");
      return;
    }

    try {
      await fetch("http://localhost:5000/api/users/add-crop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          crop_name: cropName,
          seeding_date: seedingDate,
          land_size: landSize
        })
      });

      alert("Crop added");
      navigate('/crop-list');
    } catch (error) {
      console.error("Error adding crop:", error);
    }
  };

  return (
    <div className="add-crop-container">
      <div className="form-box">
        <h2>🌱 Add Crop</h2>

        <input 
          type="text" 
          placeholder="Crop Name" 
          value={cropName}
          onChange={(e) => setCropName(e.target.value)} 
        />
        <input 
          type="date" 
          value={seedingDate}
          onChange={(e) => setSeedingDate(e.target.value)} 
        />
        <input 
          type="number" 
          placeholder="Land Size" 
          value={landSize}
          onChange={(e) => setLandSize(e.target.value)} 
        />

        <button onClick={addCrop}>Save</button>
        <button className="back" onClick={() => navigate('/crop-list')}>Back</button>
      </div>
    </div>
  );
};

export default AddCrop;