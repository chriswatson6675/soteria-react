import React, { useState, useEffect } from 'react';

// Weather code descriptions (from your HTML)
  const DESCS = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Foggy', 48: 'Foggy', 51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
    61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
    71: 'Light snow', 73: 'Snow', 75: 'Heavy snow',
    80: 'Light showers', 81: 'Showers', 82: 'Heavy showers',
    95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm'
  };

  const ICONS = {
    0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 45: '🌫️', 48: '🌫️',
    51: '🌦️', 53: '🌦️', 55: '🌧️', 61: '🌧️', 63: '🌧️', 65: '🌧️',
    71: '🌨️', 73: '❄️', 75: '❄️', 80: '🌦️', 81: '🌧️', 82: '⛈️',
    95: '⛈️', 96: '⛈️', 99: '⛈️'
  };

function Weather(props) {
  // State variables
  const [temperature, setTemperature] = useState(null);
  const [description, setDescription] = useState('Loading...');
  const [icon, setIcon] = useState('⏳');
  const [humidity, setHumidity] = useState(null);
  const [wind, setWind] = useState(null);

  const location = props.location;

  
  // Effect: Fetch weather when location changes
  useEffect(() => {
    if (!location || !location.lat || !location.lng) {
      setDescription('No location');
      return;
    }

    // Reset to loading state
    setDescription('Loading...');
    setIcon('⏳');
    setTemperature(null);

    // Build API URL
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

    // Fetch the data
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        const current = data.current;
        const code = current.weather_code;

        // Update state with fetched data
        setTemperature(Math.round(current.temperature_2m));
        setDescription(DESCS[code] || 'Variable');
        setIcon(ICONS[code] || '⛅');
        setHumidity(current.relative_humidity_2m);
        setWind(Math.round(current.wind_speed_10m));
      })
      .catch((error) => {
        console.error('Weather fetch error:', error);
        setDescription('Weather unavailable');
        setIcon('⚠️');
      });
  }, [location]); // Run this effect when location changes

  return (
    <div className="weather-card">
      <h2>Weather</h2>
      {location ? (
        <>
          <p><strong>{location.name}</strong></p>
          <p style={{ fontSize: '32px' }}>{icon}</p>
          <p>Temperature: {temperature}°C</p>
          <p>{description}</p>
          {humidity !== null && <p>Humidity: {humidity}%</p>}
          {wind !== null && <p>Wind: {wind} km/h</p>}
        </>
      ) : (
        <p>No location provided</p>
      )}
    </div>
  );
}

export default Weather;