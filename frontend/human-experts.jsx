import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HumanExperts.css';

const HumanExperts = () => {
  const navigate = useNavigate();
  const [experts, setExperts] = useState([]);

  useEffect(() => {
    const loadExperts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/all-experts");
        const data = await res.json();
        setExperts(data);
      } catch (err) {
        console.error("Error loading experts", err);
      }
    };
    loadExperts();
  }, []);

  const askQuestion = (expertId) => {
    localStorage.setItem("selectedExpert", expertId);
    navigate('/ask-expert');
  };

  return (
    <div className="human-experts-wrapper">
      <h1>👨‍🌾 Available Agriculture Experts</h1>
      <div className="container">
        {experts.map(e => (
          <div className="card" key={e.id}>
            <h3>{e.name}</h3>
            <p>🌾 Specialization: {e.specialization || "General Farming"}</p>
            <p>📍 Location: {e.location || "India"}</p>
            <p>🎓 Experience: {e.experience ? `${e.experience} Years` : "Experienced"}</p>
            <button onClick={() => askQuestion(e.id)}>Ask Question</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HumanExperts;