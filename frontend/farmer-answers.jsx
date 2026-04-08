import React, { useEffect, useState } from 'react';
import './FarmerAnswers.css';

const FarmerAnswers = () => {
  const [questions, setQuestions] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const loadQuestions = async () => {
      if (!user) return;
      try {
        const res = await fetch(`http://localhost:5000/api/users/farmer-questions/${user.id}`);
        const data = await res.json();
        setQuestions(data);
      } catch (error) {
        console.error("Error loading questions:", error);
      }
    };

    loadQuestions();
  }, [user]);

  return (
    <div className="farmer-answers-wrapper">
      <h2>My Questions & Expert Answers</h2>
      <table>
        <thead>
          <tr>
            <th>Expert</th>
            <th>Question</th>
            <th>Answer</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {questions.length === 0 ? (
            <tr><td colSpan="4" style={{textAlign: 'center'}}>No questions asked yet.</td></tr>
          ) : (
            questions.map((q, index) => (
              <tr key={index}>
                <td>{q.expert_name || "-"}</td>
                <td>{q.question}</td>
                <td>{q.answer || "Waiting for expert reply..."}</td>
                <td className={q.status.toLowerCase()}>{q.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FarmerAnswers;