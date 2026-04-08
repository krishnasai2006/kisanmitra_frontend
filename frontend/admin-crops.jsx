import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css'; 

const AdminCrops = () => {
  const navigate = useNavigate();
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    const loadCrops = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/crops");
        const data = await res.json();
        setCrops(data);
      } catch (error) {
        console.error("Error fetching crops:", error);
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
        <h2>Admin Panel</h2>
        <button onClick={() => navigate('/admin-dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/admin-farmers')}>Farmers</button>
        <button onClick={() => navigate('/admin-experts')}>Experts</button>
        <button onClick={() => navigate('/admin-users')}>Public Users</button>
        <button onClick={() => navigate('/admin-crops')}>Crops</button>
        <button onClick={() => navigate('/admin-expenditures')}>Expenditures</button>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <div className="header">All Farmer Crops</div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Farmer</th>
              <th>Crop</th>
              <th>Seeding Date</th>
              <th>Land Size</th>
              <th>Quantity Produced</th>
              <th>Selling Price</th>
            </tr>
          </thead>
          <tbody>
            {crops.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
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

export default AdminCrops;