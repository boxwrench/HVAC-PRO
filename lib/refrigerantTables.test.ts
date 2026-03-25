/**
 * Test file for refrigerant PT tables
 * Run with: npx tsx lib/refrigerantTables.test.ts
 */

import { getSaturatedTemp } from './refrigerantTables';

console.log('=== Refrigerant PT Table Tests ===\n');

// Test R410A
console.log('R410A Tests:');
console.log(`118 PSIG -> ${getSaturatedTemp(118, 'R410A').toFixed(1)}°F (Expected: 28.3°F - exact table value)`);
console.log(`320 PSIG -> ${getSaturatedTemp(320, 'R410A').toFixed(1)}°F (Expected: 79.2°F - exact table value)`);
console.log(`125 PSIG -> ${getSaturatedTemp(125, 'R410A').toFixed(1)}°F (Expected: ~30.7°F - interpolated)`);
console.log(`450 PSIG -> ${getSaturatedTemp(450, 'R410A').toFixed(1)}°F (Expected: ~100.9°F - interpolated)`);

// Test R22
console.log('\nR22 Tests:');
console.log(`58 PSIG -> ${getSaturatedTemp(58, 'R22').toFixed(1)}°F (Expected: 24.0°F - exact table value)`);
console.log(`70 PSIG -> ${getSaturatedTemp(70, 'R22').toFixed(1)}°F (Expected: 32.2°F - exact table value)`);
console.log(`300 PSIG -> ${getSaturatedTemp(300, 'R22').toFixed(1)}°F (Expected: 116.7°F - exact table value)`);
console.log(`75 PSIG -> ${getSaturatedTemp(75, 'R22').toFixed(1)}°F (Expected: ~35.3°F - interpolated)`);

// Test R134A
console.log('\nR134A Tests:');
console.log(`30 PSIG -> ${getSaturatedTemp(30, 'R134A').toFixed(1)}°F (Expected: 31.6°F - exact table value)`);
console.log(`100 PSIG -> ${getSaturatedTemp(100, 'R134A').toFixed(1)}°F (Expected: 82.3°F - exact table value)`);
console.log(`125 PSIG -> ${getSaturatedTemp(125, 'R134A').toFixed(1)}°F (Expected: ~94.7°F - interpolated)`);

// Test edge cases
console.log('\nEdge Cases:');
console.log(`R410A @ -10 PSIG -> ${getSaturatedTemp(-10, 'R410A').toFixed(1)}°F (Below table, should clamp)`);
console.log(`R410A @ 700 PSIG -> ${getSaturatedTemp(700, 'R410A').toFixed(1)}°F (Above table, should clamp)`);

// Test typical HVAC scenario
console.log('\n=== Typical HVAC Scenario (R410A) ===');
const suctionPressure = 118;
const headPressure = 320;
const suctionTemp = 55;
const liquidLineTemp = 95;

const satSuction = getSaturatedTemp(suctionPressure, 'R410A');
const satLiquid = getSaturatedTemp(headPressure, 'R410A');
const superheat = suctionTemp - satSuction;
const subcooling = satLiquid - liquidLineTemp;

console.log(`Suction Pressure: ${suctionPressure} PSIG -> Sat Temp: ${satSuction.toFixed(1)}°F`);
console.log(`Suction Line Temp: ${suctionTemp}°F`);
console.log(`Superheat: ${superheat.toFixed(1)}°F (Target: 8-15°F)`);
console.log('');
console.log(`Head Pressure: ${headPressure} PSIG -> Sat Temp: ${satLiquid.toFixed(1)}°F`);
console.log(`Liquid Line Temp: ${liquidLineTemp}°F`);
console.log(`Subcooling: ${subcooling.toFixed(1)}°F (Target: 8-12°F)`);
console.log('');

if (superheat >= 8 && superheat <= 15 && subcooling >= 8 && subcooling <= 12) {
  console.log('✓ System appears to be operating within optimal parameters!');
} else {
  console.log('⚠ System may need adjustment.');
}
