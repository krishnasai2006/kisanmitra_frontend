import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', role: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const validate = () => {
    let valid = true;
    let newErrors = {};

    if (formData.name.length < 3) { newErrors.name = "Name must be at least 3 characters"; valid = false; }
    if (!formData.email.includes("@")) { newErrors.email = "Enter a valid email"; valid = false; }
    if (formData.password.length < 6) { newErrors.password = "Password must be at least 6 characters"; valid = false; }
    if (formData.password !== formData.confirmPassword) { newErrors.confirmPassword = "Passwords do not match"; valid = false; }

    setErrors(newErrors);
    return valid;
  };

  const registerUser = async () => {
    if (!validate()) return;
    if (!formData.role) { setMsg("Please select a role."); return; }

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        })
      });

      const data = await res.json();
      setMsg(data.message);

      if (res.ok) {
        setTimeout(() => navigate('/login'), 1500);
      }
    } catch (error) {
      setMsg("Server error. Try again.");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-box">
        <h2>KisanMitra Registration 🌾</h2>
        
        <input type="text" id="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
        <small style={{color: 'red'}}>{errors.name}</small>

        <input type="email" id="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <small style={{color: 'red'}}>{errors.email}</small>

        <input type="password" id="password" placeholder="Password" value={formData.password} onChange={handleChange} />
        <small style={{color: 'red'}}>{errors.password}</small>

        <input type="password" id="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} />
        <small style={{color: 'red'}}>{errors.confirmPassword}</small>

        <select id="role" value={formData.role} onChange={handleChange}>
          <option value="">-- Select Role --</option>
          <option value="farmer">Farmer</option>
          <option value="expert">Expert</option>
          <option value="government">Government</option>
          <option value="public">Public</option>
        </select>

        <button type="button" onClick={registerUser}>Register</button>
        <p id="message" style={{color: 'green', fontWeight: 'bold', marginTop: '10px'}}>{msg}</p>
        <p>Already have an account? <span onClick={() => navigate('/login')} style={{color: '#4CAF50', cursor: 'pointer', fontWeight: 'bold'}}>Login</span></p>
      </div>
    </div>
  );
};

export default Register;