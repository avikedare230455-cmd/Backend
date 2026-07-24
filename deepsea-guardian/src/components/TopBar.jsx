import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export function TopBar() {
  const [time, setTime] = React.useState(new Date().toLocaleTimeString());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="glass-panel mx-4 mt-4 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center bg-ocean-900/50 rounded-lg px-4 py-2 border border-ocean-700 w-96">
        <Search className="text-gray-400 mr-3" size={18} />
        <input 
          type="text" 
          placeholder="Search coordinates, drones, alerts..." 
          className="bg-transparent border-none outline-none text-sm w-full text-white placeholder-gray-500"
        />
      </div>

      <div className="flex items-center space-x-6">
        <div className="text-sm font-mono tracking-widest text-bioluminescent-cyan glow-text">
          UTC {time}
        </div>
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-alert-red animate-pulse"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-ocean-700 border border-bioluminescent-blue flex items-center justify-center">
          <User size={16} className="text-bioluminescent-blue" />
        </div>
      </div>
    </header>
  );
}
