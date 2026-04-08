import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminFarmers = () => {
  const navigate = useNavigate();
  const [farmers, setFarmers] = useState([]);

  useEffect(() => {
    const loadFarmers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/farmers");
        const data = await res.json();
        setFarmers(data);
      } catch (error) {
        console.error("Error loading farmers:", error);
      }
    };
    loadFarmers();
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
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <div className="header">Farmers List</div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {farmers.map(f => (
              <tr key={f.id}>
                <td>{f.id}</td>
                <td>{f.name}</td>
                <td>{f.email}</td>
                <td>
                  <button 
                    className="action-btn" 
                    onClick={() => navigate(`/admin-farmer-details?id=${f.id}`)}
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

export default AdminFarmers;