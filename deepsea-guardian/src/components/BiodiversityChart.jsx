import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function BiodiversityChart({ data }) {
  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <h2 className="text-lg font-bold tracking-wider mb-4 text-bioluminescent-cyan glow-text">BIODIVERSITY TRENDS</h2>
      <div className="flex-1 w-full min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCoral" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorFish" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ff87" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00ff87" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#142145" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0a1128', border: '1px solid #142145', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="coral" stroke="#00f3ff" fillOpacity={1} fill="url(#colorCoral)" />
            <Area type="monotone" dataKey="fish" stroke="#00ff87" fillOpacity={1} fill="url(#colorFish)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
