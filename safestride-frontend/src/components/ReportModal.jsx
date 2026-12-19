import { useState } from 'react';
import { X, Send, MapPin } from 'lucide-react';

const ZONE_COORDS = {
  'Mate Chowk Junction': [21.1255, 79.0572],
  'South Ambazari Road (VNIT Gate)': [21.1238, 79.0548],
  'Bajaj Nagar Hostel Lane': [21.1260, 79.0542],
  'Ambazari T-Point': [21.1220, 79.0485],
};

export default function ReportModal({ onClose, onAddHazard, clickedCoords }) {
  const [type, setType] = useState('Encroached Footpath');
  const [zone, setZone] = useState(clickedCoords ? 'Custom Map Pin (VNIT Zone)' : 'Mate Chowk Junction');
  const [severity, setSeverity] = useState('High');
  const [note, setNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    let lat, lng;
    if (clickedCoords) {
      [lat, lng] = clickedCoords;
    } else {
      const [baseLat, baseLng] = ZONE_COORDS[zone];
      const jitter = () => (Math.random() - 0.5) * 0.0004;
      lat = baseLat + jitter();
      lng = baseLng + jitter();
    }

    const newHazard = {
      id: Date.now(),
      type,
      zone,
      severity,
      reports: 1,
      timeWindow: 'Just Now',
      lat,
      lng,
      note: note.trim() || 'Student field report submitted anonymously.',
    };

    onAddHazard(newHazard);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 style={{ fontSize: '1.1rem' }}>Quick Field Hazard Report</h2>
          <button className="btn btn-outline" style={{ padding: '6px' }} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {clickedCoords && (
          <div style={{ background: '#eff6ff', color: '#1d4ed8', padding: '8px 12px', borderRadius: '10px', fontSize: '0.82rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={15} />
            Exact GPS Pin Selected: {clickedCoords[0].toFixed(4)}, {clickedCoords[1].toFixed(4)}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Hazard Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>Encroached Footpath</option>
              <option>Unclear Crossing</option>
              <option>Mixed Traffic / Wrong-Side Vehicles</option>
              <option>Poor Streetlighting</option>
              <option>Waterlogging / Pothole</option>
            </select>
          </div>

          {!clickedCoords && (
            <div className="form-group">
              <label>Campus Zone</label>
              <select value={zone} onChange={(e) => setZone(e.target.value)}>
                {Object.keys(ZONE_COORDS).map((z) => (
                  <option key={z}>{z}</option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label>Risk Severity</label>
            <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
              <option value="High">High Risk</option>
              <option value="Moderate">Moderate Risk</option>
            </select>
          </div>

          <div className="form-group">
            <label>Short Note (Optional)</label>
            <textarea
              rows="2"
              placeholder="e.g., Autos parked on walkway near gate..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <Send size={16} />
            Submit Anonymously
          </button>
        </form>
      </div>
    </div>
  );
}