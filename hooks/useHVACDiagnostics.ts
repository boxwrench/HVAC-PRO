
import { useState, useMemo } from 'react';
import { HVACInputs, HVACDiagnostics, HVACAppState } from '../types';

const INITIAL_INPUTS: HVACInputs = {
  suctionPressure: 118.0,
  headPressure: 320.0,
  suctionTemp: 55.0,
  liquidLineTemp: 95.0,
  returnAirTemp: 75.0,
  supplyAirTemp: 55.0,
  refrigerant: 'R410A',
};

// Simplified Pressure-Temperature conversion for diagnostics
const getSaturatedTemp = (pressure: number, refrigerant: string, side: 'low' | 'high') => {
  if (refrigerant === 'R410A') {
    return side === 'low' ? (pressure * 0.3) + 5 : (pressure * 0.2) + 40;
  }
  // Fallback for demo
  return (pressure * 0.25) + 10;
};

export const useHVACDiagnostics = () => {
  const [inputs, setInputs] = useState<HVACInputs>(INITIAL_INPUTS);

  const diagnostics = useMemo((): HVACDiagnostics => {
    const satSuction = getSaturatedTemp(inputs.suctionPressure, inputs.refrigerant, 'low');
    const satLiquid = getSaturatedTemp(inputs.headPressure, inputs.refrigerant, 'high');
    
    const superheat = inputs.suctionTemp - satSuction;
    const subcooling = satLiquid - inputs.liquidLineTemp;
    const deltaT = inputs.returnAirTemp - inputs.supplyAirTemp;

    let status: 'OPTIMAL' | 'WARNING' | 'CRITICAL' = 'OPTIMAL';
    let message = "System operating within nominal parameters.";

    if (superheat < 5 || superheat > 20) {
      status = 'WARNING';
      message = superheat < 5 ? "Low Superheat: Possible floodback risk." : "High Superheat: Possible undercharge or restriction.";
    } else if (subcooling < 5 || subcooling > 15) {
      status = 'WARNING';
      message = subcooling < 5 ? "Low Subcooling: Possible undercharge." : "High Subcooling: Possible overcharge or non-condensables.";
    }

    if (deltaT < 15) {
      status = 'CRITICAL';
      message = "Low Delta T: Check airflow, coil cleanliness, or refrigerant charge.";
    }

    return {
      superheat,
      subcooling,
      deltaT,
      saturatedSuctionTemp: satSuction,
      saturatedLiquidTemp: satLiquid,
      healthStatus: status,
      evaluationMessage: message,
    };
  }, [inputs]);

  const updateInput = (key: keyof HVACInputs, value: number | string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  return { inputs, diagnostics, updateInput };
};
