import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PublicDashboard.css';

const PublicDashboard = () => {
  const navigate = useNavigate();
  const [allCrops, setAllCrops] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Login required");
      navigate('/login');
      return;
    }

    const loadCrops = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/public/crops");
        const crops = await res.json();
        setAllCrops(crops);
      } catch (err) {
        console.error("Error loading crops:", err);
      }
    };
    loadCrops();
  }, [navigate]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const filteredCrops = allCrops.filter(c => 
    c.crop_name.toLowerCase().includes(search.toLowerCase()) ||
    c.farmer_name.toLowerCase().includes(search.toLowerCase())
  );

  const avgPrice = filteredCrops.length > 0 
    ? (filteredCrops.reduce((acc, c) => acc + (Number(c.selling_price) || 0), 0) / filteredCrops.length).toFixed(2) 
    : 0;

  return (
    <div className="public-dashboard-wrapper">
      <div className="navbar">
        <h2>KisanMitra Market</h2>
        <div className="nav-right">
          <input 
            type="text" 
            placeholder="Search crop or farmer..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)} 
          />
          <img src="images/ganesh.jpg" className="profile-img" alt="Profile" onClick={() => navigate('/public-profile-view')} />
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="main">
        <div className="cards">
          <div className="card">
            <h3>Available Crops</h3>
            <h2>{filteredCrops.length}</h2>
          </div>
          <div className="card">
            <h3>Average Price</h3>
            <h2>₹ {avgPrice}</h2>
          </div>
        </div>

        <h2>Latest Harvests</h2>
        <table>
          <thead>
            <tr>
              <th>Farmer</th>
              <th>Crop Name</th>
              <th>Quantity</th>
              <th>Price (₹)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCrops.map(c => (
              <tr key={c.id}>
                <td>{c.farmer_name}</td>
                <td>{c.crop_name}</td>
                <td>{c.quantity_produced || 0} kg</td>
                <td>₹ {c.selling_price || 0}</td>
                <td><button className="like-btn" onClick={() => alert("Liked!")}>❤️</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PublicDashboard;