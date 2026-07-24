import React from 'react';
import { AlertTriangle } from 'lucide-react';

export function AlertsFeed({ alerts }) {
  return (
    <div className="glass-panel p-6 flex flex-col h-full">
      <h2 className="text-lg font-bold tracking-wider mb-4 flex items-center">
        <AlertTriangle className="mr-2 text-alert-red" size={20} />
        LIVE ANOMALIES
      </h2>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-3">
        {alerts.map(alert => (
          <div 
            key={alert.id} 
            className={`p-4 rounded-lg border flex flex-col transition-all ${
              alert.severity === 'critical' 
                ? 'bg-alert-red/10 border-alert-red/50' 
                : alert.severity === 'high'
                ? 'bg-alert-yellow/10 border-alert-yellow/50'
                : 'bg-ocean-700/50 border-ocean-600'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-sm font-bold ${
                alert.severity === 'critical' ? 'text-alert-red' : alert.severity === 'high' ? 'text-alert-yellow' : 'text-bioluminescent-cyan'
              }`}>
                {alert.type.toUpperCase()}
              </span>
              <span className="text-xs font-mono text-gray-400">{alert.time}</span>
            </div>
            <p className="text-sm text-gray-300">{alert.message}</p>
            <div className="mt-2 text-xs font-mono text-gray-500">
              LOC: {alert.location.lat}, {alert.location.lng}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
