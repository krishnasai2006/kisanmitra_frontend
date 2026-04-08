import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Crop.css';

const Crop = () => {
  const navigate = useNavigate();
  const [crops, setCrops] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCrop, setNewCrop] = useState({ name: '', date: '', size: '' });

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      loadCrops();
    }
  }, [navigate, user]);

  const loadCrops = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/users/get-crops/${user.id}`);
      const data = await response.json();
      setCrops(data);
    } catch (err) {
      console.error("Error loading crops:", err);
    }
  };

  const addCrop = async () => {
    if (!newCrop.name || !newCrop.date || !newCrop.size) {
      alert("Fill all fields");
      return;
    }

    try {
      await fetch("http://localhost:5000/api/users/add-crop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          crop_name: newCrop.name,
          seeding_date: newCrop.date,
          land_size: newCrop.size
        })
      });

      alert("Crop added successfully");
      setIsModalOpen(false);
      setNewCrop({ name: '', date: '', size: '' });
      loadCrops();
    } catch (err) {
      alert("Error saving crop");
    }
  };

  return (
    <div className="crop-page-wrapper">
      <div className="header">🌱 Crop Management</div>

      <div className="top-bar">
        <button onClick={() => setIsModalOpen(true)}>➕ Add Crop</button>
        <button onClick={() => navigate('/farmer')}>⬅ Back</button>
      </div>

      <div className="container">
        {crops.map((crop) => {
          const today = new Date();
          const seedDate = new Date(crop.seeding_date);
          const daysPassed = Math.floor((today - seedDate) / (1000 * 60 * 60 * 24));
          const formattedDate = seedDate.toLocaleDateString();

          return (
            <div className="card" key={crop.id}>
              <h3>{crop.crop_name}</h3>
              <p>📅 Seeding Date: {formattedDate}</p>
              <p>⏳ Days Passed: {daysPassed} days</p>
              <p>📏 Land Size: {crop.land_size} acres</p>
              <button onClick={() => navigate(`/crop-details?crop_id=${crop.id}`)}>Open</button>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h3>🌾 Add New Crop</h3>
            <input 
              type="text" 
              placeholder="Crop Name" 
              value={newCrop.name}
              onChange={(e) => setNewCrop({ ...newCrop, name: e.target.value })} 
            />
            <input 
              type="date" 
              value={newCrop.date}
              onChange={(e) => setNewCrop({ ...newCrop, date: e.target.value })} 
            />
            <input 
              type="number" 
              placeholder="Land Size (acres)" 
              value={newCrop.size}
              onChange={(e) => setNewCrop({ ...newCrop, size: e.target.value })} 
            />
            <div className="modal-buttons">
              <button className="save-btn" onClick={addCrop}>Save</button>
              <button className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Crop;