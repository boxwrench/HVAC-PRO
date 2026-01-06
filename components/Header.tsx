
import React from 'react';
import { Activity, Thermometer, Droplets, AlertTriangle, ShieldAlert } from 'lucide-react';
import { HVACData } from '../types';

interface HeaderProps {
  data: HVACData;
}

const Header: React.FC<HeaderProps> = ({ data }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between shadow-xl">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">HVAC PRO</h1>
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Building 42 - AHU-01</p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        {/* Comfort Score */}
        <div className="hidden md:flex flex-col items-end">
          <span className="text-[10px] uppercase font-bold text-slate-500">Global Comfort</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 transition-all duration-1000" 
                style={{ width: `${data.comfortScore}%` }}
              />
            </div>
            <span className="text-sm font-mono font-bold text-green-400">{data.comfortScore}%</span>
          </div>
        </div>

        {/* OAT/OAH */}
        <div className="flex gap-4 border-l border-slate-800 pl-4">
          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-amber-500" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-500">OAT</span>
              <span className="text-sm font-mono font-bold">{data.oat.toFixed(1)}°F</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-500">OAH</span>
              <span className="text-sm font-mono font-bold">{data.oah.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Alarms */}
        <div className="flex gap-3 border-l border-slate-800 pl-4">
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded bg-red-500/10 border border-red-500/20 ${data.criticalAlarms > 0 ? 'animate-pulse' : ''}`}>
            <ShieldAlert className={`w-4 h-4 ${data.criticalAlarms > 0 ? 'text-red-500' : 'text-slate-600'}`} />
            <span className={`text-sm font-mono font-bold ${data.criticalAlarms > 0 ? 'text-red-500' : 'text-slate-600'}`}>{data.criticalAlarms}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20">
            <AlertTriangle className={`w-4 h-4 ${data.warningAlarms > 0 ? 'text-amber-500' : 'text-slate-600'}`} />
            <span className={`text-sm font-mono font-bold ${data.warningAlarms > 0 ? 'text-amber-500' : 'text-slate-600'}`}>{data.warningAlarms}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
