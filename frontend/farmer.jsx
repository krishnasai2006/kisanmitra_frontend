import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Farmer.css';

const Farmer = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Farmer");
  const [dashboard, setDashboard] = useState({
    totalCrops: 0,
    totalExpense: 0,
    totalRevenue: 0,
    profit: 0
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    
    if (!user) {
      navigate('/login');
      return;
    }
    
    setUserName(user.name || "Farmer");

    const loadDashboard = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/farmer-dashboard/${user.id}`);
        const data = await res.json();
        setDashboard(data);
      } catch (err) {
        console.error("Failed to load dashboard:", err);
      }
    };

    loadDashboard();
  }, [navigate]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="farmer-dashboard-wrapper">
      <div className="sidebar">
        <h3>🌾 Farmer Panel</h3>
        <button onClick={() => navigate('/crop-list')}>🌱 Crop Data</button>
        <button onClick={() => navigate('/weather')}>☁ Weather</button>
        <button onClick={() => navigate('/ask-options')}>👨‍🌾 Ask Expert</button>
        <button onClick={() => navigate('/farmer-answers')}>📩 My Questions</button>
        <button onClick={() => navigate('/farmer-schemes')}>🏛 Schemes</button>
      </div>

      <div className="content">
        <h2>Welcome to KisanMitra Dashboard 🚜</h2>
        <div className="dashboard">
          <div className="card">
            <p>Total Crops</p>
            <h2>{dashboard.totalCrops}</h2>
          </div>
          <div className="card">
            <p>Total Expense</p>
            <h2>₹{dashboard.totalExpense}</h2>
          </div>
          <div className="card">
            <p>Total Revenue</p>
            <h2>₹{dashboard.totalRevenue}</h2>
          </div>
          <div className="card">
            <p>Profit / Loss</p>
            <h2 className={dashboard.profit >= 0 ? "profit" : "loss"}>
              ₹{dashboard.profit}
            </h2>
          </div>
        </div>
      </div>

      <div className="profile">
        <img 
          src="images/ganesh.jpg" 
          alt="Profile" 
          onClick={() => navigate('/farmer-view')} 
          style={{ cursor: 'pointer' }}
        />
        <p>{userName}</p>
        <button className="logout" onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Farmer;