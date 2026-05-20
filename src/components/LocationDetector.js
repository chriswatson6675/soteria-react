import { useState } from 'react';

export default function LocationDetector({ setLocation }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not available on this device');
      return;
    }

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setLocation({
          name: 'Your location',
          lat: latitude,
          lng: longitude,
          accuracy: accuracy
        });
        setIsLoading(false);
      },
      (error) => {
        setError(`Location error: ${error.message}`);
        setIsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <button
        onClick={handleUseMyLocation}
        disabled={isLoading}
        style={{
          padding: '0.5rem 1rem',
          background: isLoading ? '#ccc' : '#0066cc',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          fontSize: '14px'
        }}
      >
        {isLoading ? '🔍 Finding location...' : '📍 Use my location'}
      </button>
      {error && (
        <p style={{ color: '#cc3333', fontSize: '12px', marginTop: '0.5rem' }}>
          {error}
        </p>
      )}
    </div>
  );
}