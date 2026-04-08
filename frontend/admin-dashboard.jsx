import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalFarmers: 0,
    totalExperts: 0,
    totalCrops: 0
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/stats");
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error("Error loading stats:", error);
      }
    };
    loadStats();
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
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <h2>Admin Dashboard</h2>
        <div className="dashboard">
          <div className="card">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
          <div className="card">
            <h3>Total Farmers</h3>
            <p>{stats.totalFarmers}</p>
          </div>
          <div className="card">
            <h3>Total Experts</h3>
            <p>{stats.totalExperts}</p>
          </div>
          <div className="card">
            <h3>Total Crops</h3>
            <p>{stats.totalCrops}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;