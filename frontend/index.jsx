import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      <div className="home-box">
        <h1>Welcome to KisanMitra 🌾</h1>
        <p>Connecting Farmers with Experts and Government Support</p>
        <button className="nav-btn" onClick={() => navigate('/register')}>Register</button>
        <button className="nav-btn" onClick={() => navigate('/login')}>Login</button>
      </div>
    </div>
  );
};

export default Home;
