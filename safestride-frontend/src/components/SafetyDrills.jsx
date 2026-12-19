import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw } from 'lucide-react';
import { SAFETY_DRILLS } from '../data/campusData';

export default function SafetyDrills() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const drill = SAFETY_DRILLS[current];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === drill.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 < SAFETY_DRILLS.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="card" style={{ maxWidth: '620px', margin: '0 auto', textAlign: 'center', padding: '32px' }}>
        <Award size={54} color="#10b981" style={{ marginBottom: '12px' }} />
        <h2>Commute Drill Completed!</h2>
        <p style={{ fontSize: '1.1rem', margin: '10px 0 20px', color: 'var(--text-muted)' }}>
          Your Campus Safety Readiness Score: <strong>{score} / {SAFETY_DRILLS.length}</strong>
        </p>
        <button className="btn btn-primary" onClick={handleReset}>
          <RotateCcw size={16} /> Practice Again
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: '680px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
        <span className="badge badge-safe">Interactive Commute Drill</span>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Scenario {current + 1} of {SAFETY_DRILLS.length}
        </span>
      </div>

      <h2 style={{ fontSize: '1.12rem', marginBottom: '14px' }}>{drill.scenario}</h2>

      <div>
        {drill.options.map((opt, idx) => {
          let cls = 'option-btn';
          if (selected !== null) {
            if (idx === drill.correctIndex) cls += ' correct';
            else if (idx === selected) cls += ' wrong';
          }
          return (
            <button key={idx} className={cls} onClick={() => handleSelect(idx)}>
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div style={{ marginTop: '16px', padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <p style={{ fontSize: '0.9rem', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <CheckCircle2 size={18} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{drill.explanation}</span>
          </p>
          <button className="btn btn-primary" style={{ marginTop: '12px' }} onClick={handleNext}>
            {current + 1 < SAFETY_DRILLS.length ? 'Next Scenario' : 'View Final Score'}
          </button>
        </div>
      )}
    </div>
  );
}