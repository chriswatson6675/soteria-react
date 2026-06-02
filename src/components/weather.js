import React, { useState, useEffect } from 'react';

const WMO_CODES = {
  0:  { label: 'Clear sky',           icon: '☀️'  },
  1:  { label: 'Mainly clear',        icon: '🌤️' },
  2:  { label: 'Partly cloudy',       icon: '⛅'  },
  3:  { label: 'Overcast',            icon: '☁️'  },
  45: { label: 'Fog',                 icon: '🌫️' },
  48: { label: 'Icy fog',             icon: '🌫️' },
  51: { label: 'Light drizzle',       icon: '🌦️' },
  53: { label: 'Drizzle',             icon: '🌦️' },
  55: { label: 'Heavy drizzle',       icon: '🌧️' },
  61: { label: 'Light rain',          icon: '🌧️' },
  63: { label: 'Rain',                icon: '🌧️' },
  65: { label: 'Heavy rain',          icon: '🌧️' },
  71: { label: 'Light snow',          icon: '🌨️' },
  73: { label: 'Snow',                icon: '❄️'  },
  75: { label: 'Heavy snow',          icon: '❄️'  },
  80: { label: 'Rain showers',        icon: '🌦️' },
  81: { label: 'Heavy showers',       icon: '⛈️'  },
  95: { label: 'Thunderstorm',        icon: '⛈️'  },
  99: { label: 'Thunderstorm + hail', icon: '⛈️'  },
};

function weatherInfo(code) {
  return WMO_CODES[code] ?? { label: 'Unknown', icon: '🌡️' };
}

function buildDays(daily) {
  return daily.time.map((time, i) => ({
    time,
    code:  daily.weather_code[i],
    max:   daily.temperature_2m_max[i],
    min:   daily.temperature_2m_min[i],
    rain:  daily.precipitation_probability_max[i],
    uv:    daily.uv_index_max[i],
    wind:  daily.wind_speed_10m_max[i],
  }));
}

export default function Weather({ location, onViewForecast }) {
  const [current, setCurrent] = useState(null);
  const [daily,   setDaily]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!location) return;

    setLoading(true);
    setError(null);

    const controller = new AbortController();

    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${location.lat}&longitude=${location.lng}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,` +
      `precipitation_probability_max,uv_index_max,wind_speed_10m_max` +
      `&wind_speed_unit=mph&temperature_unit=celsius&timezone=auto`;

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        setCurrent(data.current);
        setDaily(data.daily);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [location]);

  if (loading) {
    return (
      <div className="weather-card weather-card--loading">
        <p>Fetching weather…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card weather-card--error">
        <p>Could not load weather: {error}</p>
      </div>
    );
  }

  const { label, icon } = weatherInfo(current.weather_code);
  const rainChance = daily.precipitation_probability_max[0];

  return (
    <div className="weather-card">
      <div className="weather-location">{location.name}</div>

      <div className="weather-main">
        <span className="weather-icon">{icon}</span>
        <span className="weather-temp">
          {Math.round(current.temperature_2m)}°C
        </span>
      </div>

      <div className="weather-condition">{label}</div>

      <div className="weather-feels-like">
        Feels like {Math.round(current.apparent_temperature)}°C
      </div>

      <div className="weather-summary">
        <span>💨 {Math.round(current.wind_speed_10m)} mph</span>
        <span>💧 {current.relative_humidity_2m}%</span>
        <span>🌧 {rainChance}%</span>
      </div>

      <button
        className="forecast-btn"
        onClick={() => onViewForecast(buildDays(daily))}
      >
        View 7-day forecast
      </button>
    </div>
  );
}
