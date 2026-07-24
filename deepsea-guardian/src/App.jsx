import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { StatCard } from './components/StatCard';
import { LiveMap } from './components/LiveMap';
import { AlertsFeed } from './components/AlertsFeed';
import { BiodiversityChart } from './components/BiodiversityChart';
import { useLiveSystem } from './hooks/useLiveSystem';
import { Anchor, ShieldAlert, Droplets, Target, Activity } from 'lucide-react';

function App() {
  const { alerts, drones, healthScore, plasticCollected, biodiversityData } = useLiveSystem();
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="flex min-h-screen bg-ocean-900 overflow-hidden text-white font-sans selection:bg-bioluminescent-cyan selection:text-ocean-900">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-bioluminescent-blue/10 rounded-full blur-[150px] animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bioluminescent-green/5 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        <TopBar />
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col">
          {activeTab === 'Dashboard' && (
            <>
              {/* Main Content Grid */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <StatCard title="Active Drones" value={drones.length} icon={Anchor} trend={12} color="cyan" />
                <StatCard title="Ocean Health" value={healthScore} unit="/ 100" icon={ShieldAlert} trend={-2} color={healthScore < 80 ? 'red' : 'green'} />
                <StatCard title="Plastic Recovered" value={plasticCollected.toLocaleString()} unit="kg" icon={Target} trend={8} color="cyan" />
                <StatCard title="Critical Alerts" value={alerts.filter(a => a.severity === 'critical').length} icon={Droplets} trend={0} color="red" />
              </div>

              <div className="grid grid-cols-12 gap-4 flex-1 min-h-[500px]">
                {/* Left Column: Map */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
                  <div className="flex-1 min-h-[400px]">
                    <LiveMap drones={drones} />
                  </div>
                  <div className="h-1/3 min-h-[250px]">
                    <BiodiversityChart data={biodiversityData} />
                  </div>
                </div>

                {/* Right Column: Alerts */}
                <div className="col-span-12 lg:col-span-4 h-full">
                  <AlertsFeed alerts={alerts} />
                </div>
              </div>
            </>
          )}

          {activeTab === 'Live Map' && (
            <div className="flex-1 w-full h-full pb-4">
              <LiveMap drones={drones} />
            </div>
          )}

          {activeTab === 'Alerts' && (
            <div className="flex-1 w-full h-full max-w-4xl mx-auto pb-4">
              <AlertsFeed alerts={alerts} />
            </div>
          )}

          {(activeTab !== 'Dashboard' && activeTab !== 'Live Map' && activeTab !== 'Alerts') && (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-70">
              <Activity size={48} className="mb-4 text-bioluminescent-cyan animate-pulse" />
              <h2 className="text-2xl font-bold tracking-widest text-bioluminescent-cyan glow-text">{activeTab.toUpperCase()}</h2>
              <p className="text-gray-400 mt-2 max-w-md">Module currently offline. Please wait for incoming satellite telemetry data...</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
