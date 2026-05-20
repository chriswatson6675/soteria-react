import './App.css';
import { useState } from 'react';
import Weather from './components/weather';
import Map from './components/map';
import LocationDetector from './components/LocationDetector';

function App() {
  const [location, setLocation] = useState({ 
  name: 'Llandudno', 
  lat: 53.3193, 
  lng: -3.8301 
});
  
  const changeLocation = (name, lat, lng) => {
    setLocation({ name, lat, lng });
  };
  
  return (
    <div className="App">
      <div className="weather-container">
        <Weather location={location} />
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => changeLocation('Venice', 45.4408, 12.3155)}>
            Venice
          </button>
          <button onClick={() => changeLocation('Rome', 41.9028, 12.4964)}>
            Rome
          </button>
          <button onClick={() => changeLocation('Paris', 48.8566, 2.3522)}>
            Paris
          </button>
        </div>
        <LocationDetector setLocation={setLocation} />
      </div>
      <div className="map-container">
        <Map location={location} />
      </div>
    </div>
  );
}

export default App;