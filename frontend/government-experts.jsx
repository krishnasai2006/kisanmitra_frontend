import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Government.css';

const GovernmentExperts = () => {
  const navigate = useNavigate();
  const [experts, setExperts] = useState([]);

  useEffect(() => {
    const loadExperts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/experts");
        const data = await res.json();
        setExperts(data);
      } catch (err) {
        console.error("Error loading experts:", err);
      }
    };
    loadExperts();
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
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <h2>👨‍🌾 Experts Monitoring</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {experts.map(e => (
              <tr key={e.id}>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.specialization || "-"}</td>
                <td>
                  <button 
                    className="view-btn" 
                    onClick={() => navigate(`/government-expert-view?id=${e.id}&name=${encodeURIComponent(e.name)}`)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GovernmentExperts;