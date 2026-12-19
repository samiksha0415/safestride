import { MapContainer, TileLayer, Polyline, CircleMarker, Popup, useMapEvents } from 'react-leaflet';
import { AlertTriangle, Clock, Shield, PlusCircle, Navigation, ThumbsUp, Sun, Sunset, Moon } from 'lucide-react';
import { CAMPUS_CENTER, WALKING_CORRIDORS } from '../data/campusData';

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

const TIME_MODIFIERS = {
  morning: { label: 'Morning Rush (8:30 AM)', penalty: 6 },
  afternoon: { label: 'Afternoon (2:00 PM)', penalty: 0 },
  evening: { label: 'Evening Rush (6:30 PM)', penalty: 14 },
};

export default function RiskMap({
  hazards,
  selectedRouteId,
  setSelectedRouteId,
  timeSlot,
  setTimeSlot,
  onOpenReport,
  onMapClickReport,
  onConfirmHazard,
  onStartSafeWalk,
}) {
  const penalty = TIME_MODIFIERS[timeSlot].penalty;

  return (
    <div className="grid-2">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>Live Campus Risk Map (VNIT Nagpur)</h2>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              Tip: Click anywhere on the map to drop a hazard pin directly.
            </p>
          </div>
          <button className="btn btn-danger" onClick={onOpenReport}>
            <PlusCircle size={17} />
            Report Hazard
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
          <button
            className={`tab-btn ${timeSlot === 'morning' ? 'active' : ''}`}
            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
            onClick={() => setTimeSlot('morning')}
          >
            <Sun size={15} /> Morning Rush
          </button>
          <button
            className={`tab-btn ${timeSlot === 'afternoon' ? 'active' : ''}`}
            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
            onClick={() => setTimeSlot('afternoon')}
          >
            <Sunset size={15} /> Afternoon
          </button>
          <button
            className={`tab-btn ${timeSlot === 'evening' ? 'active' : ''}`}
            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
            onClick={() => setTimeSlot('evening')}
          >
            <Moon size={15} /> Evening Rush
          </button>
        </div>

        <div className="map-wrapper">
          <MapContainer center={CAMPUS_CENTER} zoom={16} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapClickHandler onMapClick={onMapClickReport} />

            {WALKING_CORRIDORS.map((route) => (
              <Polyline
                key={route.id}
                positions={route.coordinates}
                pathOptions={{
                  color: route.color,
                  weight: selectedRouteId === route.id ? 7 : 4,
                  opacity: selectedRouteId === route.id ? 0.95 : 0.45,
                }}
              />
            ))}

            {hazards.map((item) => (
              <CircleMarker
                key={item.id}
                center={[item.lat, item.lng]}
                radius={10}
                pathOptions={{
                  color: item.severity === 'High' ? '#ef4444' : '#f59e0b',
                  fillColor: item.severity === 'High' ? '#ef4444' : '#f59e0b',
                  fillOpacity: 0.78,
                }}
              >
                <Popup>
                  <strong>{item.type}</strong>
                  <br />
                  <span>{item.zone}</span>
                  <br />
                  <small>{item.note}</small>
                  <br />
                  <small>Verified Reports: <strong>{item.reports}</strong></small>
                  <div style={{ marginTop: '8px' }}>
                    <button
                      className="btn btn-outline"
                      style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                      onClick={() => onConfirmHazard(item.id)}
                    >
                      <ThumbsUp size={13} /> Still There? (+1)
                    </button>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Compare Walking Corridors</h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
          Showing live scores for: <strong>{TIME_MODIFIERS[timeSlot].label}</strong>
        </p>

        {WALKING_CORRIDORS.map((route) => {
          const liveScore = Math.max(15, route.score - (route.riskLevel === 'High' ? penalty : Math.floor(penalty / 3)));
          return (
            <div
              key={route.id}
              className={`route-card ${selectedRouteId === route.id ? 'selected' : ''}`}
              onClick={() => setSelectedRouteId(route.id)}
            >
              <div className="route-header">
                <strong style={{ fontSize: '0.92rem' }}>{route.name}</strong>
                <span className={`badge ${route.riskLevel === 'Safe' ? 'badge-safe' : 'badge-high'}`}>
                  {route.riskLevel} ({liveScore}/100)
                </span>
              </div>

              <div style={{ display: 'flex', gap: '14px', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} /> {route.walkTime}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Shield size={14} /> {route.distance}
                </span>
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{route.highlights}</p>
            </div>
          );
        })}

        <button
          className="btn btn-safe"
          style={{ width: '100%', marginTop: '8px' }}
          onClick={onStartSafeWalk}
        >
          <Navigation size={17} />
          Start Minimal-Distraction Walk
        </button>

        <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlertTriangle size={16} color="#ef4444" />
            Recent Field Alerts ({hazards.length})
          </h3>
          {hazards.slice(0, 3).map((h) => (
            <div key={h.id} style={{ fontSize: '0.82rem', marginBottom: '8px', color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-main)' }}>{h.type}</strong> — {h.zone} ({h.reports})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}