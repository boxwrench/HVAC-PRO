
import React from 'react';
import { HVACData, ChartDataPoint } from '../types';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

interface DiagPanelProps {
  data: HVACData;
  history: ChartDataPoint[];
}

const DiagnosticsPanel: React.FC<DiagPanelProps> = ({ data, history }) => {
  const deltaT = data.returnAirTemp - data.supplyAirTemp;
  const isOptimal = deltaT > 18 && deltaT < 22;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Delta T Display */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Air Side Delta T</h2>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${isOptimal ? 'bg-green-500/20 text-green-500' : 'bg-amber-500/20 text-amber-500'}`}>
            {isOptimal ? 'OPTIMAL' : 'CHECK AIRFLOW'}
          </span>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Return - Supply</span>
            <div className="text-4xl font-mono font-bold text-white leading-none mt-1">
              {deltaT.toFixed(1)}°F
            </div>
          </div>
          <div className="h-16 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <Line 
                  type="monotone" 
                  dataKey="supplyTemp" 
                  stroke="#3b82f6" 
                  strokeWidth={2} 
                  dot={false} 
                  animationDuration={300}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Valve/Actuator Display */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex flex-col justify-between">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Chilled Water Valve</h2>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Position Command</span>
            <div className="text-4xl font-mono font-bold text-blue-400 leading-none mt-1">
              {data.valvePosition.toFixed(0)}%
            </div>
          </div>
          <div className="h-16 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <Line 
                  type="stepAfter" 
                  dataKey="valvePos" 
                  stroke="#60a5fa" 
                  strokeWidth={2} 
                  dot={false} 
                  animationDuration={300}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticsPanel;
