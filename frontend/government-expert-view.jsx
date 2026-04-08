import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './Government.css';

const GovernmentExpertView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const expertId = searchParams.get("id");
  const expertName = searchParams.get("name") || "Unknown";
  
  const [qaList, setQaList] = useState([]);

  useEffect(() => {
    const loadQA = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/expert-questions/${expertId}`);
        const data = await res.json();
        setQaList(data);
      } catch (err) {
        console.error("Error loading Q&A:", err);
      }
    };
    if (expertId) loadQA();
  }, [expertId]);

  const openProfile = () => {
    localStorage.setItem("viewExpertId", expertId);
    localStorage.setItem("viewExpertName", expertName);
    navigate('/expert-view');
  };

  return (
    <div>
      <div className="profile">
        <img 
          id="profileImg" 
          src="images/default-user.png" 
          alt="Profile"
          onClick={openProfile} 
          style={{ cursor: 'pointer' }}
        />
      </div>

      <div className="main">
        <h2>Expert: {expertName}</h2>
        <div className="card">
          <h3>Questions & Answers</h3>
          <div>
            {qaList.length === 0 ? <p>No Activity Yet.</p> : qaList.map((q, index) => (
              <div key={index}>
                <p><b>Farmer:</b> {q.farmer_name}</p>
                <p><b>Q:</b> {q.question}</p>
                <p><b>A:</b> {q.answer || "Not answered"}</p>
                <hr />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentExpertView;