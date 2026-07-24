export const INITIAL_ALERTS = [
  { id: 1, type: 'Ghost Net', severity: 'high', location: { lat: 34.5, lng: -120.2 }, time: '10:42 AM', message: 'Large synthetic netting detected at 400m depth.' },
  { id: 2, type: 'Chemical Spill', severity: 'critical', location: { lat: 35.1, lng: -119.8 }, time: '09:15 AM', message: 'Abnormal pH levels detected near sector 7.' },
  { id: 3, type: 'Coral Bleaching', severity: 'medium', location: { lat: 33.9, lng: -118.5 }, time: '08:30 AM', message: 'Temperature anomaly +2°C above normal.' },
];

export const INITIAL_DRONES = [
  { id: 'D-Alpha', status: 'Active', battery: 85, depth: 450, location: { lat: 34.55, lng: -120.15 } },
  { id: 'D-Beta', status: 'Scanning', battery: 62, depth: 820, location: { lat: 35.05, lng: -119.75 } },
  { id: 'D-Gamma', status: 'Returning', battery: 15, depth: 120, location: { lat: 34.1, lng: -119.0 } },
];

export const BIODIVERSITY_DATA = [
  { name: 'Mon', coral: 4000, fish: 2400, mammals: 2400 },
  { name: 'Tue', coral: 3000, fish: 1398, mammals: 2210 },
  { name: 'Wed', coral: 2000, fish: 9800, mammals: 2290 },
  { name: 'Thu', coral: 2780, fish: 3908, mammals: 2000 },
  { name: 'Fri', coral: 1890, fish: 4800, mammals: 2181 },
  { name: 'Sat', coral: 2390, fish: 3800, mammals: 2500 },
  { name: 'Sun', coral: 3490, fish: 4300, mammals: 2100 },
];
