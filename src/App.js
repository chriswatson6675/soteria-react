import React, { useState, useEffect } from 'react';
import './index.css';
import Weather from './components/Weather';
import ForecastModal from './components/ForecastModal';
import Map from './components/Map';

const TABS = [
  { id: 'weather',   label: 'Weather'   },
  { id: 'map',       label: 'Map'       },
  { id: 'documents', label: 'Documents' },
  { id: 'contacts',  label: 'Contacts'  },
  { id: 'currency',  label: 'Currency'  },
];

const DEFAULT_LOCATION = { lat: 53.3236, lng: -3.8262, name: 'Llandudno' };

function App() {
  const [activeTab,    setActiveTab]    = useState('weather');
  const [location,     setLocation]     = useState(null);
  const [gpsError,     setGpsError]     = useState(null);
  const [forecastOpen, setForecastOpen] = useState(false);
  const [forecastDays, setForecastDays] = useState([]);

  useEffect(() => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by this browser.');
      setLocation(DEFAULT_LOCATION);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat:  pos.coords.latitude,
          lng:  pos.coords.longitude,
          name: 'Your location',
        });
      },
      (err) => {
        setGpsError(err.message);
        setLocation(DEFAULT_LOCATION);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }, []);

  function handleViewForecast(days) {
    setForecastDays(days);
    setForecastOpen(true);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Soteria</h1>
        <p className="app-subtitle">Your travel companion</p>
      </header>

      <nav className="tab-bar">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn${activeTab === tab.id ? ' tab-btn--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="tab-content">
        {activeTab === 'weather' && (
          <Weather location={location} onViewForecast={handleViewForecast} />
        )}
        {activeTab === 'map' && (
          <>
            {gpsError && (
              <p className="gps-banner">
                GPS unavailable — showing Cardiff as fallback
              </p>
            )}
            {location
              ? <Map location={location} />
              : <p className="placeholder">Detecting your location…</p>
            }
          </>
        )}
        {activeTab !== 'weather' && activeTab !== 'map' && (
          <p className="placeholder">
            {TABS.find(t => t.id === activeTab)?.label} — coming soon
          </p>
        )}
      </main>

      {forecastOpen && (
        <ForecastModal
          days={forecastDays}
          location={location}
          onClose={() => setForecastOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
