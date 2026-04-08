import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AskOptions.css';

const AskOptions = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <div className="ask-options-wrapper">
      <div className="container">
        <h2>Ask Farming Help</h2>

        <div className="option ai" onClick={() => navigate('/ai-chat')}>
          🤖 Ask AI Assistant
        </div>

        <div className="option human" onClick={() => navigate('/human-experts')}>
          👨‍🌾 Ask Human Expert
        </div>

        <button className="back" onClick={() => navigate('/farmer')}>
          ⬅ Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default AskOptions;