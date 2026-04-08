import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GovernmentFarmers.css';

const GovernmentFarmers = () => {
  const navigate = useNavigate();
  const [allFarmers, setAllFarmers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadFarmers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/farmers");
        const data = await res.json();
        setAllFarmers(data);
      } catch (err) {
        console.error("Error loading farmers:", err);
      }
    };
    loadFarmers();
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const filteredFarmers = allFarmers.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="header">
        <h1>Government of India - Agriculture Department</h1>
        <span>Farmer Monitoring System</span>
      </div>

      <div className="sidebar">
        <h2>KisanMitra</h2>
        <button onClick={() => navigate('/government-dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/government-farmers')}>Farmers</button>
        <button onClick={() => navigate('/government-experts')}>Experts</button>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <h2>Farmer Monitoring</h2>
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Search farmer..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} 
          />
        </div>

        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredFarmers.map(f => (
                <tr key={f.id}>
                  <td>
                    <div className="user-cell">
                      <div className="avatar">{f.name.charAt(0)}</div>
                      {f.name}
                    </div>
                  </td>
                  <td>{f.email}</td>
                  <td>{f.location || "Not Available"}</td>
                  <td>
                    <button className="view-btn" onClick={() => navigate(`/government-farmer-view?id=${f.id}`)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="footer">© Government of India | Digital Agriculture Mission</div>
      </div>
    </div>
  );
};

export default GovernmentFarmers;