/**
 * Refrigerant Pressure-Temperature Tables
 * Based on ASHRAE and manufacturer data
 * Pressure in PSIG, Temperature in °F
 */

export type RefrigerantType = 'R410A' | 'R22' | 'R134A';

interface PTPoint {
  pressure: number; // PSIG
  temp: number;     // °F
}

/**
 * R410A Pressure-Temperature Table
 * Common in modern residential and light commercial systems
 */
const R410A_TABLE: PTPoint[] = [
  { pressure: 0, temp: -52.4 },
  { pressure: 10, temp: -37.6 },
  { pressure: 20, temp: -26.4 },
  { pressure: 30, temp: -17.4 },
  { pressure: 40, temp: -9.8 },
  { pressure: 50, temp: -3.2 },
  { pressure: 60, temp: 2.6 },
  { pressure: 70, temp: 7.9 },
  { pressure: 80, temp: 12.7 },
  { pressure: 90, temp: 17.2 },
  { pressure: 100, temp: 21.3 },
  { pressure: 110, temp: 25.2 },
  { pressure: 118, temp: 28.3 },  // Common low-side pressure
  { pressure: 120, temp: 28.9 },
  { pressure: 130, temp: 32.4 },
  { pressure: 140, temp: 35.7 },
  { pressure: 150, temp: 38.9 },
  { pressure: 160, temp: 42.0 },
  { pressure: 170, temp: 44.9 },
  { pressure: 180, temp: 47.8 },
  { pressure: 190, temp: 50.5 },
  { pressure: 200, temp: 53.1 },
  { pressure: 220, temp: 58.1 },
  { pressure: 240, temp: 62.8 },
  { pressure: 260, temp: 67.2 },
  { pressure: 280, temp: 71.4 },
  { pressure: 300, temp: 75.4 },
  { pressure: 320, temp: 79.2 },  // Common high-side pressure
  { pressure: 340, temp: 82.9 },
  { pressure: 360, temp: 86.5 },
  { pressure: 380, temp: 89.9 },
  { pressure: 400, temp: 93.2 },
  { pressure: 420, temp: 96.4 },
  { pressure: 440, temp: 99.5 },
  { pressure: 460, temp: 102.5 },
  { pressure: 480, temp: 105.4 },
  { pressure: 500, temp: 108.2 },
  { pressure: 520, temp: 111.0 },
  { pressure: 540, temp: 113.6 },
  { pressure: 560, temp: 116.2 },
  { pressure: 580, temp: 118.7 },
  { pressure: 600, temp: 121.2 },
];

/**
 * R22 Pressure-Temperature Table
 * Legacy refrigerant still in many older systems
 */
const R22_TABLE: PTPoint[] = [
  { pressure: 0, temp: -41.4 },
  { pressure: 10, temp: -24.0 },
  { pressure: 20, temp: -11.1 },
  { pressure: 28, temp: -2.5 },    // ~0°F saturated
  { pressure: 30, temp: 0.3 },
  { pressure: 40, temp: 9.8 },
  { pressure: 50, temp: 18.0 },
  { pressure: 58, temp: 24.0 },    // Common evaporator temp
  { pressure: 60, temp: 25.5 },
  { pressure: 70, temp: 32.2 },
  { pressure: 80, temp: 38.4 },
  { pressure: 90, temp: 44.1 },
  { pressure: 100, temp: 49.4 },
  { pressure: 110, temp: 54.4 },
  { pressure: 120, temp: 59.1 },
  { pressure: 130, temp: 63.5 },
  { pressure: 140, temp: 67.7 },
  { pressure: 150, temp: 71.7 },
  { pressure: 160, temp: 75.5 },
  { pressure: 170, temp: 79.1 },
  { pressure: 180, temp: 82.6 },
  { pressure: 190, temp: 86.0 },
  { pressure: 200, temp: 89.2 },
  { pressure: 220, temp: 95.4 },
  { pressure: 240, temp: 101.2 },
  { pressure: 260, temp: 106.6 },
  { pressure: 280, temp: 111.8 },
  { pressure: 300, temp: 116.7 },  // Common condenser pressure
  { pressure: 320, temp: 121.4 },
  { pressure: 340, temp: 125.9 },
  { pressure: 360, temp: 130.2 },
  { pressure: 380, temp: 134.3 },
  { pressure: 400, temp: 138.3 },
  { pressure: 420, temp: 142.1 },
  { pressure: 440, temp: 145.8 },
  { pressure: 460, temp: 149.4 },
  { pressure: 480, temp: 152.9 },
  { pressure: 500, temp: 156.2 },
  { pressure: 550, temp: 164.3 },
  { pressure: 600, temp: 171.8 },
];

/**
 * R134A Pressure-Temperature Table
 * Common in automotive and some commercial applications
 */
const R134A_TABLE: PTPoint[] = [
  { pressure: 0, temp: -15.7 },
  { pressure: 5, temp: -4.0 },
  { pressure: 10, temp: 5.4 },
  { pressure: 15, temp: 13.2 },
  { pressure: 20, temp: 20.0 },
  { pressure: 25, temp: 26.1 },
  { pressure: 30, temp: 31.6 },
  { pressure: 35, temp: 36.7 },
  { pressure: 40, temp: 41.4 },
  { pressure: 45, temp: 45.8 },
  { pressure: 50, temp: 49.9 },
  { pressure: 55, temp: 53.8 },
  { pressure: 60, temp: 57.5 },
  { pressure: 65, temp: 61.0 },
  { pressure: 70, temp: 64.4 },
  { pressure: 75, temp: 67.6 },
  { pressure: 80, temp: 70.7 },
  { pressure: 90, temp: 76.7 },
  { pressure: 100, temp: 82.3 },
  { pressure: 110, temp: 87.5 },
  { pressure: 120, temp: 92.4 },
  { pressure: 130, temp: 97.0 },
  { pressure: 140, temp: 101.4 },
  { pressure: 150, temp: 105.6 },
  { pressure: 160, temp: 109.6 },
  { pressure: 170, temp: 113.4 },
  { pressure: 180, temp: 117.0 },
  { pressure: 190, temp: 120.5 },
  { pressure: 200, temp: 123.9 },
  { pressure: 220, temp: 130.3 },
  { pressure: 240, temp: 136.3 },
  { pressure: 260, temp: 141.9 },
  { pressure: 280, temp: 147.1 },
  { pressure: 300, temp: 152.1 },
  { pressure: 320, temp: 156.8 },
  { pressure: 340, temp: 161.3 },
  { pressure: 360, temp: 165.6 },
  { pressure: 380, temp: 169.7 },
  { pressure: 400, temp: 173.7 },
  { pressure: 450, temp: 183.2 },
  { pressure: 500, temp: 191.9 },
  { pressure: 550, temp: 199.9 },
  { pressure: 600, temp: 207.4 },
];

/**
 * Get the appropriate PT table for a refrigerant
 */
function getTable(refrigerant: RefrigerantType): PTPoint[] {
  switch (refrigerant) {
    case 'R410A':
      return R410A_TABLE;
    case 'R22':
      return R22_TABLE;
    case 'R134A':
      return R134A_TABLE;
    default:
      return R410A_TABLE;
  }
}

/**
 * Linear interpolation between two points
 */
function interpolate(x: number, x0: number, y0: number, x1: number, y1: number): number {
  return y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);
}

/**
 * Convert pressure to saturated temperature using refrigerant PT tables
 *
 * @param pressure - Gauge pressure in PSIG
 * @param refrigerant - Refrigerant type (R410A, R22, R134A)
 * @returns Saturated temperature in °F
 */
export function getSaturatedTemp(pressure: number, refrigerant: RefrigerantType): number {
  const table = getTable(refrigerant);

  // Handle edge cases
  if (pressure <= table[0].pressure) {
    return table[0].temp;
  }
  if (pressure >= table[table.length - 1].pressure) {
    return table[table.length - 1].temp;
  }

  // Find bracketing points and interpolate
  for (let i = 0; i < table.length - 1; i++) {
    if (pressure >= table[i].pressure && pressure <= table[i + 1].pressure) {
      return interpolate(
        pressure,
        table[i].pressure,
        table[i].temp,
        table[i + 1].pressure,
        table[i + 1].temp
      );
    }
  }

  // Fallback (should never reach here)
  return table[0].temp;
}

/**
 * Validate if a pressure reading is within reasonable bounds
 */
export function isValidPressure(pressure: number): boolean {
  return pressure >= 0 && pressure <= 600;
}

/**
 * Validate if a temperature reading is within reasonable bounds
 */
export function isValidTemperature(temp: number): boolean {
  return temp >= -60 && temp <= 200;
}
