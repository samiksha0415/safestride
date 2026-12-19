import { INITIAL_HAZARDS } from '../data/campusData';

const API_BASE_URL = 'http://localhost:5000/api';

export async function fetchHazards() {
  try {
    const res = await fetch(`${API_BASE_URL}/hazards`);
    if (!res.ok) throw new Error('Backend not reachable');
    return await res.json();
  } catch {
    return INITIAL_HAZARDS;
  }
}

export async function postHazard(newHazard) {
  try {
    const res = await fetch(`${API_BASE_URL}/hazards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newHazard),
    });
    if (!res.ok) throw new Error('Backend not reachable');
    return await res.json();
  } catch {
    return newHazard;
  }
}

export async function confirmHazard(hazardId) {
  try {
    const res = await fetch(`${API_BASE_URL}/hazards/${hazardId}/confirm`, {
      method: 'PATCH',
    });
    if (!res.ok) throw new Error('Backend not reachable');
    return await res.json();
  } catch {
    return { id: hazardId, fallback: true };
  }
}