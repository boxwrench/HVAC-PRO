
export interface HVACInputs {
  suctionPressure: number;
  headPressure: number;
  suctionTemp: number;
  liquidLineTemp: number;
  returnAirTemp: number;
  supplyAirTemp: number;
  refrigerant: 'R410A' | 'R22' | 'R134A';
}

export interface HVACDiagnostics {
  superheat: number;
  subcooling: number;
  deltaT: number;
  saturatedSuctionTemp: number;
  saturatedLiquidTemp: number;
  healthStatus: 'OPTIMAL' | 'WARNING' | 'CRITICAL';
  evaluationMessage: string;
}

export interface HVACAppState {
  inputs: HVACInputs;
  diagnostics: HVACDiagnostics;
}

// Added HVACData interface to match usage in components and App.tsx
export interface HVACData {
  timestamp: number;
  suctionPressure: number;
  headPressure: number;
  suctionTemp: number;
  liquidLineTemp: number;
  returnAirTemp: number;
  supplyAirTemp: number;
  superheat: number;
  subcooling: number;
  ampDraw: number;
  ampDrawHistory: number;
  valvePosition: number;
  oat: number;
  oah: number;
  comfortScore: number;
  criticalAlarms: number;
  warningAlarms: number;
}

// Added ChartDataPoint interface for historical data visualization across panels
export interface ChartDataPoint {
  time: string;
  current: number;
  historical: number;
  supplyTemp: number;
  valvePos: number;
}
