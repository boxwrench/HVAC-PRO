
import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend 
} from 'recharts';
import { ChartDataPoint } from '../types';
import { History, Zap, Timer } from 'lucide-react';

interface ChartPanelProps {
  history: ChartDataPoint[];
}

const ChartPanel: React.FC<ChartPanelProps> = ({ history }) => {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 shadow-lg flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Compressor Amp Draw
          </h2>
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-700">
             <div className="w-2 h-2 rounded-full bg-amber-500"></div>
             <span className="text-[10px] font-mono font-bold">Live: {history[history.length-1]?.current.toFixed(1)} A</span>
          </div>
        </div>

        <button 
          onClick={() => setShowHistory(!showHistory)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all text-xs font-bold uppercase tracking-tight
            ${showHistory 
              ? 'bg-blue-600 border-blue-500 text-white' 
              : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
            }`}
        >
          <History className={`w-4 h-4 ${showHistory ? 'animate-spin-slow' : ''}`} />
          Time Machine {showHistory ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorHistory" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="#475569" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              interval={10}
            />
            <YAxis 
              stroke="#475569" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              unit=" A"
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
              itemStyle={{ color: '#f1f5f9' }}
            />
            <Area 
              type="monotone" 
              dataKey="current" 
              name="Current Draw"
              stroke="#f59e0b" 
              fillOpacity={1} 
              fill="url(#colorCurrent)" 
              strokeWidth={2}
            />
            {showHistory && (
              <Area 
                type="monotone" 
                dataKey="historical" 
                name="1 Year Ago"
                stroke="#3b82f6" 
                strokeDasharray="5 5"
                fillOpacity={1} 
                fill="url(#colorHistory)" 
                strokeWidth={1.5}
              />
            )}
            <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '20px', textTransform: 'uppercase', fontWeight: 'bold' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      {showHistory && (
        <div className="mt-4 p-3 bg-blue-900/10 border border-blue-500/20 rounded-lg flex items-start gap-3">
          <Timer className="w-5 h-5 text-blue-400 mt-0.5" />
          <p className="text-[11px] text-blue-300 leading-relaxed">
            <span className="font-bold">Ghost Overlay Active:</span> Comparing current compressor efficiency against historical baselines from October 2023. Current amp draw is approximately <span className="text-white font-bold">4.2% higher</span> than baseline under similar load conditions.
          </p>
        </div>
      )}
    </div>
  );
};

export default ChartPanel;
