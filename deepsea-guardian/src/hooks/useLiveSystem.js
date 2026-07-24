import { useState, useEffect } from 'react';
import { INITIAL_ALERTS, INITIAL_DRONES, BIODIVERSITY_DATA } from '../data/mockData';

export function useLiveSystem() {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [drones, setDrones] = useState(INITIAL_DRONES);
  const [healthScore, setHealthScore] = useState(87);
  const [plasticCollected, setPlasticCollected] = useState(1450);

  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update drones
      setDrones(prev => prev.map(drone => ({
        ...drone,
        battery: Math.max(0, drone.battery - (Math.random() > 0.8 ? 1 : 0)),
        location: {
          lat: drone.location.lat + (Math.random() - 0.5) * 0.05,
          lng: drone.location.lng + (Math.random() - 0.5) * 0.05,
        }
      })));

      // Randomly fluctuate health score
      setHealthScore(prev => {
        const newScore = prev + (Math.random() > 0.5 ? 1 : -1);
        return Math.min(100, Math.max(0, newScore));
      });

      // Slowly increment plastic collected
      if (Math.random() > 0.7) {
        setPlasticCollected(prev => prev + Math.floor(Math.random() * 5));
      }

      // Occasionally add a new alert
      if (Math.random() > 0.90) {
        const types = ['Illegal Fishing Detected', 'Oil Slick Suspected', 'Ghost Net Spotted'];
        const severities = ['medium', 'high', 'critical'];
        const newAlert = {
          id: Date.now(),
          type: types[Math.floor(Math.random() * types.length)],
          severity: severities[Math.floor(Math.random() * severities.length)],
          location: { lat: +(34 + Math.random()).toFixed(2), lng: +(-120 + Math.random()).toFixed(2) },
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          message: 'System generated anomaly based on satellite telemetry.'
        };
        setAlerts(prev => [newAlert, ...prev].slice(0, 15)); // Keep last 15
      }

    }, 2500); // Update every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  return { alerts, drones, healthScore, plasticCollected, biodiversityData: BIODIVERSITY_DATA };
}
