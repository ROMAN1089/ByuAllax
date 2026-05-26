import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { mockNodes } from '../data/mockData';
import L from 'leaflet';

// Fix Leaflet's default icon path issues with bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function MapScreen() {
  const navigate = useNavigate();
  const position = [44.51, 33.51]; // Center position

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="premium-header">
        <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>Глобальная сеть AquaNode</h1>
        <p className="text-secondary" style={{ margin: 0 }}>Активных узлов: {mockNodes.length}</p>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {mockNodes.map((node) => (
            <Marker key={node.id} position={node.coordinates}>
              <Popup>
                <div style={{ minWidth: '150px' }}>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '14px' }}>{node.name}</h3>
                  <p style={{ margin: '0 0 8px 0', color: 'var(--text-light)', fontSize: '12px' }}>
                    T: {node.currentData.temperature}°C | pH: {node.currentData.ph}
                  </p>
                  <button 
                    onClick={() => navigate(`/node/${node.id}`)}
                    style={{
                      background: 'none', border: 'none', padding: 0,
                      color: 'var(--secondary)', cursor: 'pointer',
                      fontWeight: 'bold', fontSize: '13px'
                    }}
                  >
                    Открыть данные &gt;
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
