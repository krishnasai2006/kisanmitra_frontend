import React, { useEffect, useState } from 'react';
import './FarmerSchemes.css';

const FarmerSchemes = () => {
  const [schemes, setSchemes] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const loadSchemes = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/government/schemes");
        const data = await res.json();
        setSchemes(data);
      } catch (error) {
        console.error("Error fetching schemes:", error);
      }
    };

    loadSchemes();
  }, []);

  const applyScheme = async (id) => {
    if (!user) {
      alert("Please login first.");
      return;
    }

    try {
      await fetch("http://localhost:5000/api/users/farmer/apply-scheme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          farmer_id: user.id,
          scheme_id: id
        })
      });
      alert("Application submitted successfully");
    } catch (error) {
      alert("Error submitting application");
      console.error(error);
    }
  };

  return (
    <div className="farmer-schemes-wrapper">
      <h2>Government Schemes</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Eligibility</th>
            <th>Link</th>
            <th>Apply</th>
          </tr>
        </thead>
        <tbody>
          {schemes.map((s) => (
            <tr key={s.id}>
              <td>{s.title}</td>
              <td>{s.description}</td>
              <td>{s.eligibility}</td>
              <td>
                <a href={s.official_link} target="_blank" rel="noopener noreferrer">View</a>
              </td>
              <td>
                <button onClick={() => applyScheme(s.id)}>Apply</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FarmerSchemes;