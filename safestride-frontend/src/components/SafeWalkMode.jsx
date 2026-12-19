import { useState } from 'react';
import { ArrowUp, Volume2, VolumeX, ChevronRight, ShieldAlert } from 'lucide-react';
import { SAFE_WALK_STEPS } from '../data/campusData';

export default function SafeWalkMode() {
  const [stepIndex, setStepIndex] = useState(0);
  const [audioOn, setAudioOn] = useState(true);

  const currentStep = SAFE_WALK_STEPS[stepIndex];

  const speakAlert = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    msg.rate = 0.98;
    window.speechSynthesis.speak(msg);
  };

  const handleNextStep = () => {
    const nextIdx = (stepIndex + 1) % SAFE_WALK_STEPS.length;
    setStepIndex(nextIdx);
    if (audioOn) {
      const next = SAFE_WALK_STEPS[nextIdx];
      speakAlert(`${next.instruction}. ${next.alert}`);
    }
  };

  return (
    <div className="card safewalk-box">
      <span className={`badge ${currentStep.risk === 'Safe' ? 'badge-safe' : currentStep.risk === 'High' ? 'badge-high' : 'badge-moderate'}`}>
        Minimal-Distraction Mode • {currentStep.risk} Zone
      </span>

      <div className="direction-circle">
        <ArrowUp size={52} />
      </div>

      <h2 style={{ fontSize: '1.35rem', marginBottom: '6px' }}>{currentStep.instruction}</h2>
      <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{currentStep.distance}</p>

      <div className="alert-banner">
        <ShieldAlert size={18} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
        {currentStep.alert}
      </div>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          className="btn btn-outline"
          onClick={() => {
            const newState = !audioOn;
            setAudioOn(newState);
            if (newState) speakAlert(`${currentStep.instruction}. ${currentStep.alert}`);
          }}
        >
          {audioOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          {audioOn ? 'Audio Alerts: ON' : 'Audio Alerts: OFF'}
        </button>

        <button className="btn btn-primary" onClick={handleNextStep}>
          Simulate Next Checkpoint
          <ChevronRight size={18} />
        </button>
      </div>

      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '18px' }}>
        Keep your phone in your pocket — SafeStride speaks hazard warnings automatically before risky junctions.
      </p>
    </div>
  );
}