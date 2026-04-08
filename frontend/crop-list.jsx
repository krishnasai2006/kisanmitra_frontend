import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CropList.css';

const CropList = () => {
  const navigate = useNavigate();
  const [crops, setCrops] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const loadCrops = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/get-crops/${user.id}`);
        const data = await res.json();
        setCrops(data);
      } catch (error) {
        console.error("Error loading crops:", error);
      }
    };
    
    loadCrops();
  }, [user, navigate]);

  return (
    <div className="crop-list-wrapper">
      <div className="header">🌾 My Crops</div>
      <div className="container">
        {crops.length === 0 ? (
          <p>No crops added yet 🌱</p>
        ) : (
          crops.map((c) => (
            <div className="card" key={c.id} onClick={() => navigate(`/crop-details?crop_id=${c.id}`)}>
              <h3>{c.crop_name}</h3>
              <p>📏 Land Size: {c.land_size} acres</p>
              <p>📅 Seeding Date: {new Date(c.seeding_date).toLocaleDateString()}</p>
            </div>
          ))
        )}
      </div>
      <button className="add-btn" onClick={() => navigate('/add-crop')}>
        ➕ Add New Crop
      </button>
    </div>
  );
};

export default CropList;