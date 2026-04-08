import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Government.css';

const GovernmentCrops = () => {
  const navigate = useNavigate();
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    const loadCrops = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/crops");
        const data = await res.json();
        setCrops(data);
      } catch (err) {
        console.error("Error fetching crops:", err);
      }
    };
    loadCrops();
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div>
      <div className="sidebar">
        <h2>Government Panel</h2>
        <button onClick={() => navigate('/government-dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/government-farmers')}>Farmers</button>
        <button onClick={() => navigate('/government-experts')}>Experts</button>
        <button onClick={() => navigate('/government-crops')}>Crops</button>
        <button onClick={() => navigate('/government-analytics')}>Analytics</button>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <h2>Crop Monitoring</h2>
        <table>
          <thead>
            <tr>
              <th>Farmer</th>
              <th>Crop</th>
              <th>Seeding Date</th>
              <th>Land</th>
              <th>Production</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {crops.map((c, index) => (
              <tr key={index}>
                <td>{c.farmer_name}</td>
                <td>{c.crop_name}</td>
                <td>{new Date(c.seeding_date).toLocaleDateString()}</td>
                <td>{c.land_size} Acres</td>
                <td>{c.quantity_produced} kg</td>
                <td>₹ {c.selling_price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GovernmentCrops;