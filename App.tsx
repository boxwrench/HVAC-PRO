
import React from 'react';
import Header from './components/Header';
import DigitalManifold from './components/DigitalManifold';
import ManualEntryForm from './components/ManualEntryForm';
import DiagnosticSummary from './components/DiagnosticSummary';
import { useHVACDiagnostics } from './hooks/useHVACDiagnostics';
import { FileText, Database, Printer } from 'lucide-react';
import { HVACData } from './types';

const App: React.FC = () => {
  const { inputs, diagnostics, updateInput } = useHVACDiagnostics();

  const displayData: HVACData = {
    timestamp: Date.now(),
    suctionPressure: inputs.suctionPressure,
    headPressure: inputs.headPressure,
    suctionTemp: inputs.suctionTemp,
    liquidLineTemp: inputs.liquidLineTemp,
    returnAirTemp: inputs.returnAirTemp,
    supplyAirTemp: inputs.supplyAirTemp,
    superheat: diagnostics.superheat,
    subcooling: diagnostics.subcooling,
    ampDraw: 12.0,
    ampDrawHistory: 11.5,
    valvePosition: 100,
    oat: 85,
    oah: 40,
    comfortScore: diagnostics.healthStatus === 'OPTIMAL' ? 98 : 75,
    criticalAlarms: diagnostics.healthStatus === 'CRITICAL' ? 1 : 0,
    warningAlarms: diagnostics.healthStatus === 'WARNING' ? 1 : 0,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500/30">
      <Header data={displayData} />
      
      {/* PDF Report Header (Print Only) */}
      <div className="print-only p-8 border-b-2 border-black mb-8">
        <h1 className="text-3xl font-bold uppercase mb-2">Field Service Report</h1>
        <div className="grid grid-cols-2 gap-4 text-sm font-mono">
          <div><span className="font-bold">Date:</span> {new Date().toLocaleString()}</div>
          <div><span className="font-bold">Ref Code:</span> HVAC-{Math.floor(Math.random() * 999999)}</div>
          <div><span className="font-bold">Unit ID:</span> Building 42 - AHU-01</div>
          <div><span className="font-bold">Refrigerant:</span> {inputs.refrigerant}</div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-64px)]">
        {/* Sidebar - Entry Panel */}
        <aside className="w-full lg:w-80 xl:w-96 border-r border-slate-800 p-4 lg:p-6 sticky top-16 h-auto lg:h-[calc(100vh-64px)] overflow-y-auto bg-slate-900/40 backdrop-blur-sm">
          <ManualEntryForm inputs={inputs} onUpdate={updateInput} />
        </aside>

        {/* Main Dashboard - Evaluation Panel */}
        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
          <div className="max-w-5xl mx-auto space-y-8">
            
            <DiagnosticSummary diagnostics={diagnostics} />

            <div className="grid grid-cols-1 gap-8">
              <DigitalManifold data={displayData} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <FileText size={16} />
                  Technician Observations
                </h3>
                <textarea 
                  placeholder="Enter unit observations or parts replaced..."
                  className="w-full h-32 bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm font-sans focus:ring-1 focus:ring-blue-500 outline-none resize-none placeholder:text-slate-700"
                ></textarea>
              </div>

              <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 flex flex-col justify-center items-center text-center gap-3 no-print">
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center">
                  <Database size={24} className="text-blue-500/50" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-300">Offline Logic Active</h4>
                  <p className="text-xs text-slate-500 max-w-[200px] mt-1">Calculations are performed instantly using embedded thermodynamic rules.</p>
                </div>
              </div>
            </div>
            
            {/* Signature Area (Print Only) */}
            <div className="print-only mt-12 grid grid-cols-2 gap-12">
               <div className="border-t border-black pt-2">
                  <p className="text-xs font-bold uppercase">Technician Signature</p>
               </div>
               <div className="border-t border-black pt-2">
                  <p className="text-xs font-bold uppercase">Customer Approval</p>
               </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
