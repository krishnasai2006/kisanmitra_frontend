import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Government.css';

const GovernmentSchemes = () => {
  const navigate = useNavigate();
  const [schemeData, setSchemeData] = useState({
    title: '',
    description: '',
    eligibility: '',
    official_link: ''
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setSchemeData({ ...schemeData, [e.target.id]: e.target.value });
  };

  const addScheme = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/government/add-scheme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(schemeData)
      });
      const data = await res.json();
      setMsg(data.message);
      
      // Clear form on success
      if (res.ok) {
         setSchemeData({ title: '', description: '', eligibility: '', official_link: '' });
      }
    } catch (err) {
      console.error(err);
      setMsg("Error adding scheme.");
    }
  };

  return (
    <div>
      <div className="sidebar">
        <h2>KisanMitra</h2>
        <button onClick={() => navigate('/government-dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/government-farmers')}>Farmers</button>
        <button onClick={() => navigate('/government-experts')}>Experts</button>
        <button onClick={() => navigate('/government-crops')}>Crops</button>
        <button onClick={() => navigate('/government-analytics')}>Analytics</button>
        <button onClick={() => navigate('/government-schemes')}>Schemes</button>
      </div>

      <div className="main">
        <h2>Add Government Scheme</h2>
        <input 
          id="title" 
          placeholder="Scheme Title" 
          value={schemeData.title} 
          onChange={handleChange} 
        />
        <textarea 
          id="description" 
          placeholder="Description" 
          value={schemeData.description} 
          onChange={handleChange} 
        ></textarea>
        <textarea 
          id="eligibility" 
          placeholder="Eligibility" 
          value={schemeData.eligibility} 
          onChange={handleChange} 
        ></textarea>
        <input 
          id="official_link" 
          placeholder="Official Link" 
          value={schemeData.official_link} 
          onChange={handleChange} 
        />
        <button className="add" onClick={addScheme}>Add Scheme</button>
        <p id="msg">{msg}</p>
      </div>
    </div>
  );
};

export default GovernmentSchemes;