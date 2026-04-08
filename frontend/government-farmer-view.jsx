import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Chart from 'chart.js/auto';
import './GovernmentFarmerView.css';

const GovernmentFarmerView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("id") || "N/A";
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const [profile, setProfile] = useState({});
  const [crops, setCrops] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [experts, setExperts] = useState([]);
  const [summary, setSummary] = useState(null);

  const fmt = (n) => Number(n).toLocaleString("en-IN");
  const daysBetween = (date) => Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60 * 24));

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch Profile
        const profileRes = await fetch(`http://localhost:5000/api/users/farmer-profile/${userId}`);
        setProfile(await profileRes.json());

        // Fetch Crops and Expenses
        const [cropRes, expRes] = await Promise.all([
          fetch(`http://localhost:5000/api/users/get-crops/${userId}`),
          fetch(`http://localhost:5000/api/users/get-all-expenditures/${userId}`)
        ]);
        
        const fetchedCrops = await cropRes.json();
        setCrops(fetchedCrops);
        setExpenses(await expRes.json());

        // Fetch Summary
        const summaryRes = await fetch(`http://localhost:5000/api/users/farmer-dashboard/${userId}`);
        setSummary(await summaryRes.json());

        // Fetch Schemes
        const schemesRes = await fetch(`http://localhost:5000/api/users/farmer-schemes/${userId}`);
        setSchemes(await schemesRes.json());

        // Fetch Experts
        const expertsRes = await fetch(`http://localhost:5000/api/users/farmer-experts/${userId}`);
        setExperts(await expertsRes.json());

        // Render Chart
        if (chartInstance.current) chartInstance.current.destroy();
        const ctx = chartRef.current.getContext('2d');
        chartInstance.current = new Chart(ctx, {
          type: "bar",
          data: {
            labels: fetchedCrops.map(c => c.crop_name),
            datasets: [{
              label: "Production (kg)",
              data: fetchedCrops.map(c => c.quantity_produced || 0)
            }]
          }
        });

      } catch (e) {
        console.error("Data fetch error", e);
      }
    };

    loadData();

    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, [userId]);

  return (
    <div>
      <div className="ribbon-tri"></div>
      {/* Include Header, Navbar, and Breadcrumbs here matching your HTML layout */}

      <div className="main-wrap">
        <aside className="sidebar">
          <div className="farmer-card">
             {/* Profile Info mapped from state */}
             <div className="farmer-name">Farmer #{userId}</div>
             <div className="value">{profile.location || "—"}</div>
             <div className="value">{profile.soil_type || "—"}</div>
          </div>
        </aside>

        <div className="content-col">
          {/* CROPS TABLE */}
          <div className="section-block">
             <div className="section-head"><h2>🌾 Crop Records</h2></div>
             <table className="gov-table">
               <thead>
                 <tr>
                    <th>Crop Name</th>
                    <th>Seeding Date</th>
                    <th>Production (kg)</th>
                    <th>Revenue (₹)</th>
                 </tr>
               </thead>
               <tbody>
                 {crops.map((c, i) => (
                    <tr key={i}>
                      <td>{c.crop_name}</td>
                      <td>{new Date(c.seeding_date).toLocaleDateString()}</td>
                      <td>{c.quantity_produced} kg</td>
                      <td>₹{fmt((c.quantity_produced || 0) * (c.selling_price || 0))}</td>
                    </tr>
                 ))}
               </tbody>
             </table>
          </div>

          {/* FINANCIAL SUMMARY & EXPENSE TABLE GO HERE */}

          <div className="section-block">
            <div className="section-head"><h2>📉 Production Growth</h2></div>
            <div className="chart-wrap">
              <canvas ref={chartRef}></canvas>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GovernmentFarmerView;