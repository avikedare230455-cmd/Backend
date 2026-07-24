import React from 'react';

export function LiveMap({ drones }) {
  // A CSS-based mock radar map
  return (
    <div className="glass-panel p-6 h-full flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-center mb-4 z-10">
        <h2 className="text-lg font-bold tracking-wider">PREDICTIVE RISK MAP</h2>
        <div className="flex space-x-3 text-xs">
          <div className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-bioluminescent-cyan"></span><span>Drone</span></div>
          <div className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-alert-red"></span><span>Risk Zone</span></div>
        </div>
      </div>
      
      <div className="flex-1 bg-ocean-900 rounded-lg relative overflow-hidden border border-ocean-700">
        {/* Radar grids */}
        <div className="absolute inset-0 border border-ocean-700/30 m-8 rounded-full"></div>
        <div className="absolute inset-0 border border-ocean-700/30 m-16 rounded-full"></div>
        <div className="absolute inset-0 border border-ocean-700/30 m-24 rounded-full"></div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-ocean-700/30"></div>
        <div className="absolute left-1/2 top-0 w-[1px] h-full bg-ocean-700/30"></div>
        
        {/* Radar sweep animation */}
        <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] origin-top-left bg-gradient-to-br from-bioluminescent-green/20 to-transparent opacity-30 animate-[spin_4s_linear_infinite]" style={{ transform: 'rotate(0deg) translate(-0%, -0%)' }}></div>

        {/* Drones */}
        {drones.map((drone, idx) => (
          <div 
            key={drone.id} 
            className="absolute transition-all duration-1000 ease-out flex flex-col items-center justify-center"
            style={{ 
              top: `${50 + (drone.location.lat - 34.5) * 100}%`, 
              left: `${50 + (drone.location.lng - (-120)) * 100}%` 
            }}
          >
            <div className="w-3 h-3 rounded-full bg-bioluminescent-cyan shadow-[0_0_10px_#00f3ff] animate-pulse"></div>
            <span className="text-[9px] font-mono mt-1 text-bioluminescent-cyan">{drone.id}</span>
          </div>
        ))}

        {/* High Risk Zone (mock static) */}
        <div className="absolute top-1/3 left-2/3 w-32 h-32 rounded-full bg-alert-red/10 blur-xl animate-pulse-slow"></div>
        <div className="absolute top-[35%] left-[68%] w-4 h-4 rounded-full bg-alert-red shadow-[0_0_15px_#ff2a2a] animate-ping"></div>
      </div>
    </div>
  );
}
