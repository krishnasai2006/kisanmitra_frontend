import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Chart from 'chart.js/auto';
import './Government.css'; // Add your shared CSS here

const GovernmentAnalytics = () => {
  const navigate = useNavigate();
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first");
      navigate('/login');
      return;
    }

    const loadAnalytics = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/crops");
        const crops = await res.json();
        const cropStats = {};

        crops.forEach(c => {
          const crop = c.crop_name;
          if (!cropStats[crop]) {
            cropStats[crop] = { farmers: 0, production: 0 };
          }
          cropStats[crop].farmers += 1;
          cropStats[crop].production += parseFloat(c.quantity_produced || 0);
        });

        const labels = [];
        const productionData = [];
        const tableData = [];

        for (const crop in cropStats) {
          labels.push(crop);
          productionData.push(cropStats[crop].production);
          tableData.push({
            cropName: crop,
            farmers: cropStats[crop].farmers,
            production: cropStats[crop].production
          });
        }

        setAnalytics(tableData);

        // Draw Chart
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        const ctx = chartRef.current.getContext('2d');
        chartInstance.current = new Chart(ctx, {
          type: "bar",
          data: {
            labels: labels,
            datasets: [{
              label: "Total Production (kg)",
              data: productionData,
              backgroundColor: "#27ae60"
            }]
          },
          options: { responsive: true }
        });

      } catch (err) {
        console.error("Error loading analytics:", err);
      }
    };

    loadAnalytics();

    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, [navigate]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div>
      <div className="sidebar">
        <h2>Government Panel</h2>
        <button onClick={() => navigate('/government-dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/government-farmers')}>Farmers</button>
        <button onClick={() => navigate('/government-experts')}>Experts</button>
        <button onClick={() => navigate('/government-crops')}>Crops</button>
        <button onClick={() => navigate('/government-analytics')}>Analytics</button>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <div className="header">Agriculture Analytics</div>
        <div className="chart-box">
          <h3>Crop Production Chart</h3>
          <canvas ref={chartRef}></canvas>
        </div>

        <table>
          <thead>
            <tr>
              <th>Crop Name</th>
              <th>Total Farmers</th>
              <th>Total Production</th>
            </tr>
          </thead>
          <tbody>
            {analytics.map((data, index) => (
              <tr key={index}>
                <td>{data.cropName}</td>
                <td>{data.farmers}</td>
                <td>{data.production} kg</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GovernmentAnalytics;