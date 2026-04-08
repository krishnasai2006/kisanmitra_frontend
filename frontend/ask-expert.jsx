import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AskExpert.css';

const AskExpert = () => {
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [msg, setMsg] = useState("");
  
  const user = JSON.parse(localStorage.getItem("user"));
  const expertId = localStorage.getItem("selectedExpert");

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const submitQuestion = async () => {
    if (!question) {
      alert("Enter question");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/ask-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          farmer_id: user.id,
          expert_id: expertId,
          question
        })
      });

      const data = await res.json();
      setMsg(data.message);

      setTimeout(() => {
        navigate('/farmer');
      }, 1500);

    } catch (error) {
      console.error("Error submitting question:", error);
      setMsg("Error submitting question. Please try again.");
    }
  };

  return (
    <div className="ask-expert-wrapper">
      <div className="box">
        <h2>Ask Agriculture Expert</h2>
        <textarea 
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Describe your farming problem..."
        />
        <button onClick={submitQuestion}>Submit Question</button>
        <p className="message-text">{msg}</p>
      </div>
    </div>
  );
};

export default AskExpert;