import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './CropDetails.css';

const CropDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const cropId = searchParams.get("crop_id");

  const [activeTab, setActiveTab] = useState('details');
  const [cropData, setCropData] = useState({});
  const [expenses, setExpenses] = useState([]);

  // Production Form State
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  // Expense Form State
  const [expenseForm, setExpenseForm] = useState({
    type: 'worker', desc: '', amount: '', date: ''
  });

  const loadCrop = useCallback(async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/get-crop/${cropId}`);
      const data = await res.json();
      setCropData(data);
      setQuantity(data.quantity_produced || '');
      setPrice(data.selling_price || '');
    } catch (err) {
      console.error(err);
    }
  }, [cropId]);

  const loadExpenses = useCallback(async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/get-expenditures/${cropId}`);
      const data = await res.json();
      setExpenses(data);
    } catch (err) {
      console.error(err);
    }
  }, [cropId]);

  useEffect(() => {
    if (!cropId) {
      alert("Invalid Crop ❌");
      navigate('/crop-list');
      return;
    }
    loadCrop();
    loadExpenses();
  }, [cropId, navigate, loadCrop, loadExpenses]);

  const updateProduction = async () => {
    if (!quantity || !price) {
      alert("Please enter both quantity and price ❗");
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/users/update-production/${cropId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity_produced: quantity, selling_price: price })
      });
      if (!res.ok) {
        alert("Update failed ❌");
        return;
      }
      alert("✅ Production Updated Successfully");
      await loadCrop();
      setActiveTab('summary');
    } catch (err) {
      alert("Server error ❌");
    }
  };

  const addExpense = async () => {
    const { type, desc, amount, date } = expenseForm;
    if (!desc || !amount || !date) {
      alert("Fill all fields ❗");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/users/add-expenditure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop_id: cropId,
          expense_category: type,
          description: desc,
          total_amount: amount,
          expense_date: date
        })
      });
      if (!res.ok) {
        alert("Failed to add expense ❌");
        return;
      }
      alert("✅ Expense Added");
      await loadExpenses();
      setExpenseForm({ type: 'worker', desc: '', amount: '', date: '' });
    } catch (err) {
      alert("Server error ❌");
    }
  };

  // Calculations for Summary
  const totalExpense = expenses.reduce((acc, curr) => acc + (Number(curr.total_amount) || 0), 0);
  const safeQuantity = Number(cropData.quantity_produced) || 0;
  const safePrice = Number(cropData.selling_price) || 0;
  const revenue = safeQuantity * safePrice;
  const profit = revenue - totalExpense;

  // Formatting for Details tab
  const seedDate = cropData.seeding_date ? new Date(cropData.seeding_date) : new Date();
  const daysPassed = Math.floor((new Date() - seedDate) / (1000 * 60 * 60 * 24));

  return (
    <div className="crop-details-wrapper">
      <div className="header">🌾 Crop Details</div>

      <div className="tabs">
        <button className={activeTab === 'details' ? 'active' : ''} onClick={() => setActiveTab('details')}>📋 Details</button>
        <button className={activeTab === 'expense' ? 'active' : ''} onClick={() => setActiveTab('expense')}>💰 Expenditures</button>
        <button className={activeTab === 'summary' ? 'active' : ''} onClick={() => setActiveTab('summary')}>📊 Summary</button>
        <button onClick={() => navigate('/crop-list')}>⬅ Back</button>
      </div>

      <div className="content-box">
        {activeTab === 'details' && (
          <div>
            <h3>{cropData.crop_name}</h3>
            <p>📅 Seeding Date: {seedDate.toLocaleDateString()}</p>
            <p>⏳ Days Passed: {daysPassed} days</p>
            <p>📏 Land Size: {cropData.land_size} acres</p>
            <hr />
            <h4>Add Production Details</h4>
            <input 
              type="number" 
              placeholder="Quantity Produced" 
              value={quantity} 
              onChange={(e) => setQuantity(e.target.value)} 
            />
            <input 
              type="number" 
              placeholder="Selling Price per unit" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)} 
            />
            <button className="action-btn" onClick={updateProduction}>Save</button>
          </div>
        )}

        {activeTab === 'expense' && (
          <div>
            <h3>Add Expenditure</h3>
            <select 
              value={expenseForm.type} 
              onChange={(e) => setExpenseForm({ ...expenseForm, type: e.target.value })}
            >
              <option value="worker">Worker</option>
              <option value="fertilizer">Fertilizer</option>
              <option value="other">Other</option>
            </select>
            <input 
              type="text" 
              placeholder="Description" 
              value={expenseForm.desc} 
              onChange={(e) => setExpenseForm({ ...expenseForm, desc: e.target.value })} 
            />
            <input 
              type="number" 
              placeholder="Total Amount" 
              value={expenseForm.amount} 
              onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })} 
            />
            <input 
              type="date" 
              value={expenseForm.date} 
              onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })} 
            />
            <button className="action-btn" onClick={addExpense}>Add Expense</button>
            <hr />
            <h4>Expense List</h4>
            <div id="expenseList">
              {expenses.map((exp, index) => (
                <div key={index} className="expense-card">
                  <p><strong>{exp.expense_category}</strong></p>
                  <p>{exp.description}</p>
                  <p>₹ {exp.total_amount}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'summary' && (
          <div>
            <h3>📊 Financial Summary</h3>
            <p>💰 Total Expense: ₹ {totalExpense.toFixed(2)}</p>
            <p>📈 Revenue: ₹ {revenue.toFixed(2)}</p>
            <h2 style={{ color: profit >= 0 ? '#4CAF50' : 'red' }}>
              {profit >= 0 ? "Profit" : "Loss"}: ₹ {profit.toFixed(2)}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropDetails;