import React from 'react';
import { Activity, Map, Droplets, AlertTriangle, Settings, Anchor } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: Activity },
  { name: 'Live Map', icon: Map },
  { name: 'Drone Fleet', icon: Anchor },
  { name: 'Sensor Data', icon: Droplets },
  { name: 'Alerts', icon: AlertTriangle },
  { name: 'Settings', icon: Settings },
];

export function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 glass-panel m-4 flex flex-col h-[calc(100vh-2rem)] sticky top-4">
      <div className="p-6 flex items-center space-x-3 border-b border-ocean-700/50">
        <div className="w-10 h-10 rounded-full bg-ocean-900 border border-bioluminescent-cyan flex items-center justify-center glow-border animate-pulse-slow">
          <Droplets className="text-bioluminescent-cyan" size={20} />
        </div>
        <h1 className="text-lg font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-bioluminescent-cyan to-bioluminescent-blue">
          DEEPSEA<br/>GUARDIAN
        </h1>
      </div>
      
      <nav className="flex-1 py-6">
        <ul className="space-y-2 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <li key={item.name}>
                <button
                  onClick={() => setActiveTab(item.name)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 group ${
                    isActive 
                      ? 'bg-bioluminescent-cyan/10 text-bioluminescent-cyan glow-border' 
                      : 'text-gray-400 hover:bg-ocean-700/50 hover:text-white'
                  }`}
                >
                  <Icon size={20} className={isActive ? 'drop-shadow-[0_0_8px_rgba(0,243,255,0.8)]' : ''} />
                  <span className="font-medium tracking-wide">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-6 border-t border-ocean-700/50">
        <div className="flex items-center space-x-3 text-sm text-gray-400">
          <div className="w-2 h-2 rounded-full bg-bioluminescent-green animate-ping"></div>
          <span>System Online</span>
        </div>
      </div>
    </aside>
  );
}
