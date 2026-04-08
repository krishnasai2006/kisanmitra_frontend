import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Weather.css';

const Weather = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  
  const API_KEY = "8a3297a7de4d9bf31a67a0a03bb11413";

  const fetchWeather = async () => {
    if (!location) {
      alert("Enter a city name");
      return;
    }

    try {
      const currentRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`);
      const currentData = await currentRes.json();
      
      if (currentData.cod !== 200) {
        alert("Location not found");
        return;
      }
      setCurrentWeather(currentData);

      const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${API_KEY}&units=metric`);
      const forecastData = await forecastRes.json();

      const dailyData = [];
      for (let i = 0; i < forecastData.list.length; i += 8) {
        dailyData.push(forecastData.list[i]);
      }
      setForecast(dailyData);

    } catch (err) {
      console.error("Error fetching weather:", err);
      alert("Failed to fetch weather data.");
    }
  };

  return (
    <div className="weather-wrapper">
      <div className="header">🌾 Farm Weather Forecast</div>
      
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Enter City Name..." 
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
        <button style={{background: 'red', marginLeft: '10px'}} onClick={() => navigate('/farmer')}>Back</button>
      </div>

      {currentWeather && (
        <div id="currentWeather">
          <div className="weather-card">
            <h2>{currentWeather.name}</h2>
            <img src={`https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`} alt="Weather Icon" />
            <h3>{currentWeather.main.temp} °C</h3>
            <p>{currentWeather.weather[0].description}</p>
            <p>💧 Humidity: {currentWeather.main.humidity}%</p>
            <p>🌬 Wind: {currentWeather.wind.speed} m/s</p>
          </div>
        </div>
      )}

      {forecast.length > 0 && (
        <div id="forecastContainer" className="forecast-container" style={{display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap', marginTop: '20px'}}>
          {forecast.map((day, index) => (
            <div className="forecast-card" key={index} style={{background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '10px'}}>
              <p>{new Date(day.dt_txt).toDateString()}</p>
              <img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} alt="Forecast Icon" />
              <h3>{day.main.temp} °C</h3>
              <p>{day.weather[0].description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Weather;