import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminExperts = () => {
  const navigate = useNavigate();
  const [experts, setExperts] = useState([]);

  useEffect(() => {
    const loadExperts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/experts");
        const data = await res.json();
        setExperts(data);
      } catch (error) {
        console.error("Error loading experts:", error);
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
        <div className="header">Experts List</div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {experts.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminExperts;