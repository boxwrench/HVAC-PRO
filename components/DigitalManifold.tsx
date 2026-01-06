
import React from 'react';
import Gauge from './Common/Gauge';
import { HVACData } from '../types';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

interface ManifoldProps {
  data: HVACData;
}

const DigitalManifold: React.FC<ManifoldProps> = ({ data }) => {
  const shColor = data.superheat > 15 || data.superheat < 8 ? 'text-amber-500' : 'text-green-500';
  const scColor = data.subcooling > 12 || data.subcooling < 8 ? 'text-amber-500' : 'text-green-500';

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 shadow-lg h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          Digital Manifold
        </h2>
        <span className="text-[10px] text-slate-500 font-mono uppercase">Refrigerant: R410A</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Low Side */}
        <div className="flex flex-col items-center bg-blue-900/10 rounded-lg p-2 border border-blue-500/10">
          <Gauge 
            value={data.suctionPressure} 
            min={0} 
            max={250} 
            label="Suction" 
            unit="PSIG" 
            color="#3b82f6" 
          />
          <div className="mt-2 text-center">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Line Temp</div>
            <div className="text-lg font-mono text-blue-400">{data.suctionTemp.toFixed(1)}°F</div>
          </div>
        </div>

        {/* Calculated Center Block */}
        <div className="flex flex-col gap-4">
          <div className="relative p-4 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
             <div className="absolute top-0 right-0 p-1">
                <ArrowRight className="w-4 h-4 text-slate-700" />
             </div>
             <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Superheat (Target: 12)</span>
                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl font-mono font-bold ${shColor}`}>{data.superheat.toFixed(1)}</span>
                  <span className={`text-sm font-mono ${shColor}`}>°F</span>
                </div>
                {data.superheat > 15 && <div className="flex items-center gap-1 text-[9px] text-amber-500 uppercase font-bold"><ChevronUp className="w-3 h-3"/> High SH</div>}
                {data.superheat < 8 && <div className="flex items-center gap-1 text-[9px] text-amber-500 uppercase font-bold"><ChevronDown className="w-3 h-3"/> Low SH</div>}
             </div>
          </div>

          <div className="relative p-4 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
             <div className="absolute bottom-0 left-0 p-1">
                <ArrowRight className="w-4 h-4 text-slate-700 rotate-180" />
             </div>
             <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Subcooling (Target: 10)</span>
                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl font-mono font-bold ${scColor}`}>{data.subcooling.toFixed(1)}</span>
                  <span className={`text-sm font-mono ${scColor}`}>°F</span>
                </div>
                {data.subcooling > 12 && <div className="flex items-center gap-1 text-[9px] text-amber-500 uppercase font-bold"><ChevronUp className="w-3 h-3"/> High SC</div>}
                {data.subcooling < 8 && <div className="flex items-center gap-1 text-[9px] text-amber-500 uppercase font-bold"><ChevronDown className="w-3 h-3"/> Low SC</div>}
             </div>
          </div>
        </div>

        {/* High Side */}
        <div className="flex flex-col items-center bg-red-900/10 rounded-lg p-2 border border-red-500/10">
          <Gauge 
            value={data.headPressure} 
            min={0} 
            max={600} 
            label="Head" 
            unit="PSIG" 
            color="#ef4444" 
          />
          <div className="mt-2 text-center">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Liquid Line</div>
            <div className="text-lg font-mono text-red-400">{data.liquidLineTemp.toFixed(1)}°F</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalManifold;
