import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Webpack mangles Leaflet's internal URL resolution for its bundled images.
// Deleting the prototype method forces L.Icon.Default to use our explicit imports.
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl:       markerIcon,
  shadowUrl:     markerShadow,
});

export default function Map({ location }) {
  const containerRef      = useRef(null);
  const mapRef            = useRef(null);
  const markerRef         = useRef(null);
  const initialLocation   = useRef(location);   // capture prop at mount time

  // Run once: create map, tile layer, and marker — tear down on unmount.
  useEffect(() => {
    if (!containerRef.current) return;
    const { lat, lng } = initialLocation.current;

    const map = L.map(containerRef.current).setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    markerRef.current = L.marker([lat, lng]).addTo(map);
    mapRef.current    = map;

    return () => {
      map.remove();
      mapRef.current  = null;
      markerRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Run when location changes: pan the map and reposition the marker.
  useEffect(() => {
    if (!mapRef.current || !location) return;
    mapRef.current.setView([location.lat, location.lng], 13);
    markerRef.current?.setLatLng([location.lat, location.lng]);
  }, [location]);

  return <div ref={containerRef} className="map-container" />;
}
