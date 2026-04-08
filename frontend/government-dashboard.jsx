import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GovernmentDashboard.css';

const GovernmentDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ farmers: 0, experts: 0, crops: 0 });
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    // Clock
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleString("en-IN"));
    }, 1000);

    // Fetch Stats
    const loadStats = async () => {
      try {
        const API_BASE = "http://localhost:5000/api";
        const [farmersRes, expertsRes, cropsRes] = await Promise.all([
          fetch(`${API_BASE}/admin/farmers`),
          fetch(`${API_BASE}/admin/experts`),
          fetch(`${API_BASE}/admin/crops`)
        ]);

        const farmers = await farmersRes.json();
        const experts = await expertsRes.json();
        const crops = await cropsRes.json();

        setStats({
          farmers: farmers.length || 0,
          experts: experts.length || 0,
          crops: crops.length || 0
        });
      } catch (err) {
        console.error("Error loading dashboard stats:", err);
      }
    };

    loadStats();
    return () => clearInterval(timer);
  }, []);

  const logout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <div>
      <div className="tricolor-stripe"></div>
      
      {/* Top Utility Bar & Headers go here (Matching your HTML structure exactly) */}
      <header className="gov-header">
         {/* ... Your elaborate header with the Ashoka Chakra SVG ... */}
         <div className="header-text-block">
            <div className="gov-name">Government of India</div>
            <div className="ministry-name">Ministry of Agriculture & Farmers Welfare</div>
         </div>
         {/* Add the rest of your header items here */}
      </header>

      <div className="datetime-bar">
        <div className="dt-live">
          <span id="live-datetime">{currentTime}</span>
          <span className="live-badge"><span className="live-dot"></span> LIVE</span>
        </div>
        <div>Financial Year: 2025–26 &nbsp;|&nbsp; Kharif Season &nbsp;|&nbsp; Session Active</div>
      </div>

      <div className="layout">
        <aside className="sidebar">
          {/* Navigation Items */}
          <div className="nav-group">
            <button className="nav-item active" onClick={() => navigate('/government-dashboard')}>Dashboard</button>
            <button className="nav-item" onClick={() => navigate('/government-farmers')}>Farmers Registry</button>
            <button className="nav-item" onClick={() => navigate('/government-experts')}>Agricultural Experts</button>
            <button className="nav-item" onClick={() => navigate('/government-crops')}>Crop Management</button>
            <button className="nav-item" onClick={() => navigate('/government-analytics')}>Analytics & Reports</button>
            <button className="nav-item" onClick={() => navigate('/government-schemes')}>Government Schemes</button>
          </div>
          <div className="sidebar-bottom">
            <button className="logout-btn" onClick={logout} title="Logout">Logout</button>
          </div>
        </aside>

        <main className="main">
          {/* Dashboard Stats */}
          <div className="stats-grid">
            <div className="stat-card green">
              <div className="stat-label">Total Farmers</div>
              <div className="stat-value">{stats.farmers}</div>
            </div>
            <div className="stat-card saffron">
              <div className="stat-label">Agricultural Experts</div>
              <div className="stat-value">{stats.experts}</div>
            </div>
            <div className="stat-card blue">
              <div className="stat-label">Crop Varieties</div>
              <div className="stat-value">{stats.crops}</div>
            </div>
          </div>
          
          {/* Paste your grid contents, panels, and alert lists here */}

        </main>
      </div>
    </div>
  );
};

export default GovernmentDashboard;