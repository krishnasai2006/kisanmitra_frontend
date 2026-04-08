import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css'; // Shared admin CSS

const AdminUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/public-users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Error loading users:", error);
      }
    };
    loadUsers();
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
        <div className="header">Public Users</div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;