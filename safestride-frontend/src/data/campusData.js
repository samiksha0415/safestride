export const CAMPUS_CENTER = [21.1232, 79.0515];

export const WALKING_CORRIDORS = [
  {
    id: 'safe-route',
    name: 'VNIT Internal Walkway → Bajaj Nagar Gate (Recommended)',
    riskLevel: 'Safe',
    walkTime: '8 mins',
    distance: '650 m',
    score: 92,
    color: '#10b981',
    highlights: 'Dedicated pedestrian path, shaded walkway, low vehicle speed.',
    coordinates: [
      [21.1232, 79.0515],
      [21.1245, 79.0528],
      [21.1260, 79.0542],
      [21.1272, 79.0560],
    ],
  },
  {
    id: 'risky-route',
    name: 'VNIT Main Gate → South Ambazari Rd → Mate Chowk',
    riskLevel: 'High',
    walkTime: '6 mins',
    distance: '520 m',
    score: 40,
    color: '#ef4444',
    highlights: 'Heavy mixed traffic, fast two-wheelers, unclear crossing at Mate Chowk.',
    coordinates: [
      [21.1232, 79.0515],
      [21.1238, 79.0548],
      [21.1255, 79.0572],
      [21.1272, 79.0560],
    ],
  },
];

export const INITIAL_HAZARDS = [
  {
    id: 1,
    type: 'Unclear Crossing',
    zone: 'Mate Chowk Junction',
    severity: 'High',
    reports: 22,
    timeWindow: '6:00 PM - 8:00 PM',
    lat: 21.1255,
    lng: 79.0572,
    note: 'Heavy evening coaching & commuter rush with fast turning vehicles.',
  },
  {
    id: 2,
    type: 'Encroached Footpath',
    zone: 'South Ambazari Road (VNIT Gate)',
    severity: 'High',
    reports: 15,
    timeWindow: '8:30 AM - 10:00 AM',
    lat: 21.1238,
    lng: 79.0548,
    note: 'Parked autos and stalls force students onto the main road.',
  },
  {
    id: 3,
    type: 'Poor Streetlighting',
    zone: 'Bajaj Nagar Hostel Lane',
    severity: 'Moderate',
    reports: 9,
    timeWindow: '7:30 PM - 9:30 PM',
    lat: 21.1260,
    lng: 79.0542,
    note: 'Dim lighting near the corner turn after sunset.',
  },
];

export const SAFE_WALK_STEPS = [
  {
    instruction: 'Walk straight along VNIT Internal Walkway',
    distance: '180 m ahead',
    alert: 'Low traffic zone. Keep headphones on transparency mode.',
    risk: 'Safe',
  },
  {
    instruction: 'Slow down near Mate Chowk Turn',
    distance: '50 m ahead',
    alert: 'Caution: Unclear crossing and fast two-wheelers reported here.',
    risk: 'High',
  },
  {
    instruction: 'Cross at Bajaj Nagar Gate Speed Breaker',
    distance: '120 m ahead',
    alert: 'Make eye contact with approaching drivers before stepping off the curb.',
    risk: 'Moderate',
  },
];

export const SAFETY_DRILLS = [
  {
    id: 1,
    scenario:
      'At 6:30 PM on South Ambazari Road, parked autos block the footpath and you must step onto the road. Which side should you walk on?',
    options: [
      'Walk with the flow of traffic (left side, back to oncoming vehicles)',
      'Walk facing oncoming traffic (right edge of the road)',
      'Walk in a group near the centre of the lane for visibility',
    ],
    correctIndex: 1,
    explanation:
      'When a footpath is blocked, always walk facing oncoming traffic so you can spot approaching vehicles early and react in time.',
  },
  {
    id: 2,
    scenario:
      'A city bus has stopped near the VNIT Main Gate and you need to cross toward Bajaj Nagar. What is the safest action?',
    options: [
      'Quickly cross right in front of the stationary bus',
      'Wait for the bus to move or walk to a crossing with a clear sightline',
      'Wave your hand to stop traffic and step onto the road immediately',
    ],
    correctIndex: 1,
    explanation:
      'A stopped bus creates a blind spot. Overtaking two-wheelers cannot see pedestrians stepping out from behind or in front of it. Always wait for clear visibility.',
  },
  {
    id: 3,
    scenario:
      'You are checking your route on your phone while approaching the Mate Chowk junction during rush hour. What is the best habit?',
    options: [
      'Keep looking at the screen and cross slowly',
      'Turn on audio alerts, pocket your phone, and scan all lanes before crossing',
      'Keep noise-cancelling earbuds on at full volume to stay calm',
    ],
    correctIndex: 1,
    explanation:
      'Screen distraction is a leading cause of campus near-misses. Audio guidance keeps you aware of hazards without taking your eyes off traffic.',
  },
];
export const RUSH_HOUR_DATA = [
  { time: '8 AM', incidents: 14 },
  { time: '10 AM', incidents: 8 },
  { time: '1 PM', incidents: 11 },
  { time: '4 PM', incidents: 9 },
  { time: '6 PM', incidents: 24 },
  { time: '8 PM', incidents: 16 },
];