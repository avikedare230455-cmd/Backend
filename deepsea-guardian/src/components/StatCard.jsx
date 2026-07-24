import React from 'react';

export function StatCard({ title, value, unit, icon: Icon, trend, color = 'cyan' }) {
  const colorMap = {
    cyan: 'text-bioluminescent-cyan drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]',
    green: 'text-bioluminescent-green drop-shadow-[0_0_8px_rgba(0,255,135,0.5)]',
    red: 'text-alert-red drop-shadow-[0_0_8px_rgba(255,42,42,0.5)]',
  };

  return (
    <div className="glass-panel p-6 relative overflow-hidden group hover:glow-border transition-all duration-300">
      <div className="absolute -right-6 -top-6 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
        <Icon size={120} />
      </div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-gray-400 font-medium tracking-wide text-sm uppercase">{title}</h3>
        <div className={`p-2 rounded-lg bg-ocean-900/50 border border-ocean-700 ${colorMap[color]}`}>
          <Icon size={18} />
        </div>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-baseline space-x-2">
          <span className={`text-4xl font-bold font-mono tracking-wider ${colorMap[color]}`}>
            {value}
          </span>
          {unit && <span className="text-gray-400 text-sm font-medium">{unit}</span>}
        </div>
        
        {trend && (
          <div className="mt-2 text-xs font-medium flex items-center">
            <span className={trend > 0 ? 'text-bioluminescent-green' : 'text-alert-red'}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
            <span className="text-gray-500 ml-2">vs last 24h</span>
          </div>
        )}
      </div>
    </div>
  );
}
