import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Download, AlertOctagon, MapPin, ShieldCheck } from 'lucide-react';
import { RUSH_HOUR_DATA } from '../data/campusData';

export default function PlannerDashboard({ hazards }) {
  const totalReports = hazards.reduce((sum, h) => sum + h.reports, 0);
  const highRiskCount = hazards.filter((h) => h.severity === 'High').length;

  const exportCSV = () => {
    const headers = ['Zone', 'Hazard Type', 'Severity', 'Total Reports', 'Peak Window', 'Note'];
    const rows = hazards.map((h) => [
      `"${h.zone}"`,
      `"${h.type}"`,
      h.severity,
      h.reports,
      `"${h.timeWindow}"`,
      `"${h.note}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'anonymized_corridor_risk_report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem' }}>Institutional & Urban Planner Analytics</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Aggregated, anonymized corridor-risk intelligence for campus safety interventions.
          </p>
        </div>
        <button className="btn btn-primary" onClick={exportCSV}>
          <Download size={17} />
          Export Anonymized CSV
        </button>
      </div>

      <div className="grid-3">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>Total Anonymized Reports</span>
            <MapPin size={18} color="#2563eb" />
          </div>
          <h3 style={{ fontSize: '1.8rem', marginTop: '8px' }}>{totalReports}</h3>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>High-Risk Hotspots</span>
            <AlertOctagon size={18} color="#ef4444" />
          </div>
          <h3 style={{ fontSize: '1.8rem', marginTop: '8px', color: 'var(--danger)' }}>{highRiskCount}</h3>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>Recommended Safe Corridors</span>
            <ShieldCheck size={18} color="#10b981" />
          </div>
          <h3 style={{ fontSize: '1.8rem', marginTop: '8px', color: 'var(--safe)' }}>1 Active</h3>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: '12px' }}>Recurring Hazard Hotspots</h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Campus Zone</th>
                  <th>Hazard Type</th>
                  <th>Severity</th>
                  <th>Reports</th>
                </tr>
              </thead>
              <tbody>
                {hazards.map((h) => (
                  <tr key={h.id}>
                    <td><strong>{h.zone}</strong></td>
                    <td>{h.type}</td>
                    <td>
                      <span className={`badge ${h.severity === 'High' ? 'badge-high' : 'badge-moderate'}`}>
                        {h.severity}
                      </span>
                    </td>
                    <td>{h.reports}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: '12px' }}>Peak Rush-Hour Risk Trend</h3>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={RUSH_HOUR_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="incidents" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}