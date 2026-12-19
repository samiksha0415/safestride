import { ShieldCheck, GraduationCap, Building2 } from 'lucide-react';

export default function Navbar({ role, setRole }) {
  return (
    <header className="navbar">
      <div className="brand">
        <div className="brand-icon">
          <ShieldCheck size={22} />
        </div>
        <div>
          <h1>SafeStride</h1>
          <span>Campus Commute Risk Intelligence</span>
        </div>
      </div>

      <div className="role-switch">
        <button
          className={`role-btn ${role === 'student' ? 'active' : ''}`}
          onClick={() => setRole('student')}
        >
          <GraduationCap size={17} />
          Student View
        </button>
        <button
          className={`role-btn ${role === 'planner' ? 'active' : ''}`}
          onClick={() => setRole('planner')}
        >
          <Building2 size={17} />
          Planner / Safety Team
        </button>
      </div>
    </header>
  );
}