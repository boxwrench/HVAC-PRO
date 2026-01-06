
import React from 'react';
import { HVACDiagnostics } from '../types';
import { Activity, ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';

interface Props {
  diagnostics: HVACDiagnostics;
}

const DiagnosticSummary: React.FC<Props> = ({ diagnostics }) => {
  const getStatusIcon = () => {
    switch(diagnostics.healthStatus) {
      case 'OPTIMAL': return <ShieldCheck className="text-green-500" size={24} />;
      case 'WARNING': return <ShieldAlert className="text-amber-500" size={24} />;
      case 'CRITICAL': return <ShieldX className="text-red-500" size={24} />;
    }
  };

  const getStatusColor = () => {
    switch(diagnostics.healthStatus) {
      case 'OPTIMAL': return 'border-green-500/30 bg-green-500/5 text-green-400';
      case 'WARNING': return 'border-amber-500/30 bg-amber-500/5 text-amber-400';
      case 'CRITICAL': return 'border-red-500/30 bg-red-500/5 text-red-400';
    }
  };

  return (
    <div className={`p-4 rounded-xl border transition-all duration-500 ${getStatusColor()}`}>
      <div className="flex items-start gap-4">
        <div className="p-3 bg-slate-950/50 rounded-lg">
          {getStatusIcon()}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              Diagnostic Evaluation
              <Activity size={14} className="opacity-50" />
            </h2>
            <span className="text-[10px] font-black font-mono px-2 py-0.5 rounded bg-slate-950/50">
              STATUS: {diagnostics.healthStatus}
            </span>
          </div>
          <p className="text-sm font-medium leading-relaxed opacity-90">
            {diagnostics.evaluationMessage}
          </p>
          
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-current/10">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase font-black opacity-50">Saturated Suction</span>
              <span className="text-lg font-mono font-bold">{diagnostics.saturatedSuctionTemp.toFixed(1)}°F</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase font-black opacity-50">Saturated Liquid</span>
              <span className="text-lg font-mono font-bold">{diagnostics.saturatedLiquidTemp.toFixed(1)}°F</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase font-black opacity-50">Sensible Delta T</span>
              <span className="text-lg font-mono font-bold">{diagnostics.deltaT.toFixed(1)}°F</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticSummary;
