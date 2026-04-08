import React, { useEffect, useState } from 'react';
import './ExpertQuestions.css';

const ExpertQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const user = JSON.parse(localStorage.getItem("user"));

  const loadQuestions = async () => {
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:5000/api/users/expert-questions/${user.id}`);
      const data = await res.json();
      setQuestions(data);

      // Initialize answers state
      const initialAnswers = {};
      data.forEach(q => {
        initialAnswers[q.id] = q.answer || "";
      });
      setAnswers(initialAnswers);
    } catch (error) {
      console.error("Error loading questions:", error);
    }
  };

  useEffect(() => {
    loadQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswerChange = (id, value) => {
    setAnswers({ ...answers, [id]: value });
  };

  const sendAnswer = async (id) => {
    try {
      await fetch("http://localhost:5000/api/users/answer-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question_id: id,
          expert_id: user.id,
          answer: answers[id]
        })
      });

      alert("Answer submitted");
      loadQuestions();
    } catch (error) {
      console.error("Error submitting answer:", error);
      alert("Error submitting answer");
    }
  };

  return (
    <div className="expert-questions-wrapper">
      <h2>Farmer Questions</h2>
      <table>
        <thead>
          <tr>
            <th>Farmer</th>
            <th>Question</th>
            <th>Answer</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {questions.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center' }}>No questions yet</td>
            </tr>
          ) : (
            questions.map((q) => (
              <tr key={q.id}>
                <td>{q.farmer_name}</td>
                <td>{q.question}</td>
                <td>
                  <textarea 
                    value={answers[q.id] || ""}
                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                  />
                </td>
                <td>
                  <button onClick={() => sendAnswer(q.id)}>Submit</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ExpertQuestions;