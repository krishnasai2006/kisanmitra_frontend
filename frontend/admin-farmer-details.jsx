import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './Admin.css';

const AdminFarmerDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const farmerId = searchParams.get("id"); // e.g. ?id=123

  const [farmerData, setFarmerData] = useState({
    farmer: {},
    profile: {},
    crops: [],
    expenditures: []
  });
  const [profit, setProfit] = useState(0);

  useEffect(() => {
    const loadFarmer = async () => {
      if (!farmerId) return;
      try {
        const res = await fetch(`http://localhost:5000/api/admin/farmer-details/${farmerId}`);
        const data = await res.json();
        setFarmerData(data);

        // Profit Calculation
        let totalSales = 0;
        data.crops.forEach(c => {
          totalSales += (c.quantity_produced * c.selling_price);
        });

        let totalExpenses = 0;
        data.expenditures.forEach(e => {
          totalExpenses += parseFloat(e.total_amount);
        });

        setProfit(totalSales - totalExpenses);
      } catch (error) {
        console.error("Error loading farmer details:", error);
      }
    };

    loadFarmer();
  }, [farmerId]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const { farmer, profile, crops, expenditures } = farmerData;

  return (
    <div>
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <button onClick={() => navigate('/admin-dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/admin-farmers')}>Farmers</button>
        <button onClick={() => navigate('/admin-experts')}>Experts</button>
        <button onClick={() => navigate('/admin-users')}>Public Users</button>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <h1>Farmer Details</h1>

        <div className="profit-box">
          Total Profit: ₹ <span>{profit}</span>
        </div>

        <div className="section">
          <h2>Farmer Information</h2>
          <p><b>Name:</b> <span>{farmer?.name}</span></p>
          <p><b>Email:</b> <span>{farmer?.email}</span></p>
        </div>

        <div className="section">
          <h2>Farm Information</h2>
          <p><b>Main Crop:</b> <span>{profile?.crops}</span></p>
          <p><b>Land Area:</b> <span>{profile?.land_area}</span> Acres</p>
          <p><b>Soil Type:</b> <span>{profile?.soil_type}</span></p>
          <p><b>Location:</b> <span>{profile?.location}</span></p>
          <p><b>Irrigation:</b> <span>{profile?.irrigation_type}</span></p>
        </div>

        <div className="section">
          <h2>Farmer Crops</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Crop</th>
                <th>Seeding Date</th>
                <th>Land Size</th>
                <th>Quantity</th>
                <th>Selling Price</th>
                <th>Total Value</th>
              </tr>
            </thead>
            <tbody>
              {crops.map(c => {
                const value = c.quantity_produced * c.selling_price;
                return (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.crop_name}</td>
                    <td>{new Date(c.seeding_date).toLocaleDateString()}</td>
                    <td>{c.land_size} Acres</td>
                    <td>{c.quantity_produced} kg</td>
                    <td>₹ {c.selling_price}</td>
                    <td>₹ {value}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="section">
          <h2>Expenditures</h2>
          <table>
            <thead>
              <tr>
                <th>Crop</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {expenditures.map((e, index) => (
                <tr key={index}>
                  <td>{e.crop_name}</td>
                  <td>{e.expense_category}</td>
                  <td>{e.description}</td>
                  <td>₹ {e.total_amount}</td>
                  <td>{new Date(e.expense_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminFarmerDetails;