
import React from 'react';
import { HVACInputs } from '../types';
import { Settings2, Thermometer, Gauge as GaugeIcon, Printer } from 'lucide-react';

interface Props {
  inputs: HVACInputs;
  onUpdate: (key: keyof HVACInputs, value: number | string) => void;
}

const InputGroup = ({ label, icon: Icon, value, onChange, unit, step = 0.1, min = 0 }: any) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
      <Icon size={12} className="text-slate-400" />
      {label}
    </label>
    <div className="relative group">
      <input
        type="number"
        step={step}
        min={min}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all group-hover:border-slate-500"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-600 uppercase pointer-events-none">
        {unit}
      </span>
    </div>
  </div>
);

const ManualEntryForm: React.FC<Props> = ({ inputs, onUpdate }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 shadow-xl h-full flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-slate-700 pb-4">
        <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
          <Settings2 size={16} className="text-blue-500" />
          Field Measurements
        </h2>
        <select 
          value={inputs.refrigerant}
          onChange={(e) => onUpdate('refrigerant', e.target.value)}
          className="bg-slate-900 border border-slate-700 text-[10px] font-bold rounded px-2 py-1 outline-none text-blue-400 uppercase"
        >
          <option>R410A</option>
          <option>R22</option>
          <option>R134A</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="space-y-4">
          <h3 className="text-[9px] font-bold text-blue-500/80 uppercase tracking-tighter">Low Side (Suction)</h3>
          <InputGroup 
            label="Suction Pressure" 
            icon={GaugeIcon} 
            unit="PSIG" 
            value={inputs.suctionPressure} 
            onChange={(v: number) => onUpdate('suctionPressure', v)} 
          />
          <InputGroup 
            label="Suction Line Temp" 
            icon={Thermometer} 
            unit="°F" 
            value={inputs.suctionTemp} 
            onChange={(v: number) => onUpdate('suctionTemp', v)} 
          />
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-700/50">
          <h3 className="text-[9px] font-bold text-red-500/80 uppercase tracking-tighter">High Side (Liquid)</h3>
          <InputGroup 
            label="Head Pressure" 
            icon={GaugeIcon} 
            unit="PSIG" 
            value={inputs.headPressure} 
            onChange={(v: number) => onUpdate('headPressure', v)} 
          />
          <InputGroup 
            label="Liquid Line Temp" 
            icon={Thermometer} 
            unit="°F" 
            value={inputs.liquidLineTemp} 
            onChange={(v: number) => onUpdate('liquidLineTemp', v)} 
          />
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-700/50">
          <h3 className="text-[9px] font-bold text-amber-500/80 uppercase tracking-tighter">Air Side</h3>
          <div className="grid grid-cols-2 gap-3">
            <InputGroup 
              label="Return Air" 
              icon={Thermometer} 
              unit="°F" 
              value={inputs.returnAirTemp} 
              onChange={(v: number) => onUpdate('returnAirTemp', v)} 
            />
            <InputGroup 
              label="Supply Air" 
              icon={Thermometer} 
              unit="°F" 
              value={inputs.supplyAirTemp} 
              onChange={(v: number) => onUpdate('supplyAirTemp', v)} 
            />
          </div>
        </div>
      </div>
      
      <button 
        className="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 uppercase text-[10px] tracking-widest transition-all shadow-lg shadow-blue-600/20 no-print"
        onClick={() => window.print()}
      >
        <Printer size={16} />
        Export PDF Report
      </button>
    </div>
  );
};

export default ManualEntryForm;
