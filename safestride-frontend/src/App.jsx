import { useState, useEffect } from 'react';
import { Map, Navigation, BookOpen } from 'lucide-react';
import Navbar from './components/Navbar';
import RiskMap from './components/RiskMap';
import ReportModal from './components/ReportModal';
import SafeWalkMode from './components/SafeWalkMode';
import SafetyDrills from './components/SafetyDrills';
import PlannerDashboard from './components/PlannerDashboard';
import { fetchHazards, postHazard, confirmHazard } from './services/api';

export default function App() {
  const [role, setRole] = useState('student');
  const [activeTab, setActiveTab] = useState('map');
  const [hazards, setHazards] = useState([]);
  const [selectedRouteId, setSelectedRouteId] = useState('safe-route');
  const [timeSlot, setTimeSlot] = useState('evening');
  const [showReportModal, setShowReportModal] = useState(false);
  const [clickedCoords, setClickedCoords] = useState(null);

  useEffect(() => {
    fetchHazards().then((data) => setHazards(data));
  }, []);

  const handleAddHazard = async (newHazard) => {
    const saved = await postHazard(newHazard);
    setHazards((prev) => [saved, ...prev]);
    setClickedCoords(null);
  };

  const handleConfirmHazard = async (hazardId) => {
    await confirmHazard(hazardId);
    setHazards((prev) =>
      prev.map((h) => (h.id === hazardId ? { ...h, reports: h.reports + 1 } : h))
    );
  };

  const handleMapClickReport = (coords) => {
    setClickedCoords(coords);
    setShowReportModal(true);
  };

  return (
    <div className="app-container">
      <Navbar role={role} setRole={setRole} />

      {role === 'student' ? (
        <>
          <div className="tab-bar">
            <button
              className={`tab-btn ${activeTab === 'map' ? 'active' : ''}`}
              onClick={() => setActiveTab('map')}
            >
               Route Risk Map
            </button>
            <button
              className={`tab-btn ${activeTab === 'walk' ? 'active' : ''}`}
              onClick={() => setActiveTab('walk')}
            >
              <Navigation size={17} /> Safe Walk Mode
            </button>
            <button
              className={`tab-btn ${activeTab === 'drills' ? 'active' : ''}`}
              onClick={() => setActiveTab('drills')}
            >
              <BookOpen size={17} /> Commute Drills
            </button>
          </div>

          {activeTab === 'map' && (
            <RiskMap
              hazards={hazards}
              selectedRouteId={selectedRouteId}
              setSelectedRouteId={setSelectedRouteId}
              timeSlot={timeSlot}
              setTimeSlot={setTimeSlot}
              onOpenReport={() => {
                setClickedCoords(null);
                setShowReportModal(true);
              }}
              onMapClickReport={handleMapClickReport}
              onConfirmHazard={handleConfirmHazard}
              onStartSafeWalk={() => setActiveTab('walk')}
            />
          )}

          {activeTab === 'walk' && <SafeWalkMode />}
          {activeTab === 'drills' && <SafetyDrills />}
        </>
      ) : (
        <PlannerDashboard hazards={hazards} />
      )}

      {showReportModal && (
        <ReportModal
          clickedCoords={clickedCoords}
          onClose={() => {
            setShowReportModal(false);
            setClickedCoords(null);
          }}
          onAddHazard={handleAddHazard}
        />
      )}
    </div>
  );
}