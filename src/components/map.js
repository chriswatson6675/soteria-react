import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

/**
 * Map Component
 * 
 * Displays an interactive map using Leaflet.js
 * Receives location from parent (App.js) as a prop
 * Updates when location changes
 * 
 * Props:
 *   - location: { lat, lng, name } object from App.js
 */

function Map({ location }) {
  // useRef stores the map object so it persists between renders
  // (we only want to create it ONCE, not every time the component re-renders)
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);

  // Step 1: Initialize the map (runs once when component mounts)
  useEffect(() => {
    // Only initialize if we haven't already AND we have a container
    if (map.current) return;
    if (!mapContainer.current) return;

    console.log('[Map] Initializing Leaflet map...');

    // Create the map, centered on location, zoom level 13
    map.current = L.map(mapContainer.current).setView(
      [location.lat, location.lng],
      13
    );

    // Add OpenStreetMap tiles (the visual background)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map.current);

    console.log('[Map] Map initialized at', location.name);
  }, []); // Empty dependency array = run once on mount

  // Step 2: Update map view when location prop changes
  useEffect(() => {
    if (!map.current) return;

    console.log('[Map] Location changed to:', location.name);

    // Pan the map to the new location
    map.current.setView([location.lat, location.lng], 14);

    // Remove old marker if it exists
    if (marker.current) {
      map.current.removeLayer(marker.current);
    }

    // Add new marker at this location
    marker.current = L.marker([location.lat, location.lng])
      .addTo(map.current)
      .bindPopup(`<b>${location.name}</b>`)
      .openPopup();
  }, [location]); // Run whenever location changes

  return (
    <div
      ref={mapContainer}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: '10px',
        border: '1px solid #e8e8e8',
      }}
    />
  );
}

export default Map;