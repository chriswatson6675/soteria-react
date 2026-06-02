import React, { useEffect } from 'react';

const WMO_ICONS = {
  0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️',
  45: '🌫️', 48: '🌫️',
  51: '🌦️', 53: '🌦️', 55: '🌧️',
  61: '🌧️', 63: '🌧️', 65: '🌧️',
  71: '🌨️', 73: '❄️', 75: '❄️',
  80: '🌦️', 81: '⛈️', 95: '⛈️', 99: '⛈️',
};

function dayLabel(dateStr, index) {
  if (index === 0) return 'Today';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { weekday: 'short' });
}

function shortDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function uvLabel(uv) {
  if (uv <= 2)  return { text: 'Low',      cls: 'uv--low'    };
  if (uv <= 5)  return { text: 'Moderate', cls: 'uv--mod'    };
  if (uv <= 7)  return { text: 'High',     cls: 'uv--high'   };
  if (uv <= 10) return { text: 'V.High',   cls: 'uv--vhigh'  };
  return               { text: 'Extreme',  cls: 'uv--extreme' };
}

export default function ForecastModal({ days, location, onClose }) {
  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">7-day forecast · {location.name}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <ul className="forecast-list">
          {days.map((day, i) => {
            const icon = WMO_ICONS[day.code] ?? '🌡️';
            const uv   = uvLabel(Math.round(day.uv));
            return (
              <li key={day.time} className="forecast-day">
                <span className="forecast-day__icon">{icon}</span>

                <div className="forecast-day__name">
                  <span className="forecast-day__weekday">{dayLabel(day.time, i)}</span>
                  <span className="forecast-day__date">{shortDate(day.time)}</span>
                </div>

                <div className="forecast-day__temps">
                  <span className="forecast-day__high">{Math.round(day.max)}°</span>
                  <span className="forecast-day__low">{Math.round(day.min)}°</span>
                </div>

                <div className="forecast-day__meta">
                  <span className="forecast-meta-item">🌧 {day.rain}%</span>
                  <span className="forecast-meta-item">💨 {Math.round(day.wind)}</span>
                  <span className={`forecast-meta-item uv-badge ${uv.cls}`}>UV {uv.text}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
