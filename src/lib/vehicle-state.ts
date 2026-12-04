export interface VehicleState { batteryLevel: number; chargerConnected: boolean; isCharging: boolean; chargingPower: number; chargingProgress: number }
export type VehicleAction = { type: 'connect' | 'start' | 'stop' | 'disconnect' | 'tick' } | { type: 'battery'; level: number };
export const initialVehicleState: VehicleState = { batteryLevel: 78, chargerConnected: false, isCharging: false, chargingPower: 0, chargingProgress: 0 };
export const estimatedRange = (level: number) => Math.round(level * 320 / 78);
export function vehicleReducer(state: VehicleState, action: VehicleAction): VehicleState {
  switch (action.type) {
    case 'connect': return { ...state, chargerConnected: true };
    case 'start': return state.chargerConnected && state.batteryLevel < 100 ? { ...state, isCharging: true, chargingPower: 22 } : state;
    case 'stop': return { ...state, isCharging: false, chargingPower: 0 };
    case 'disconnect': return { ...state, chargerConnected: false, isCharging: false, chargingPower: 0, chargingProgress: 0 };
    case 'battery': return { ...state, batteryLevel: Math.max(0, Math.min(100, action.level)), isCharging: false, chargingPower: 0, chargingProgress: 0 };
    case 'tick': {
      if (!state.isCharging || !state.chargerConnected) return state;
      const batteryLevel = Math.min(100, state.batteryLevel + 1);
      return { ...state, batteryLevel, chargingProgress: batteryLevel === 100 ? 100 : Math.min(100, state.chargingProgress + 1), isCharging: batteryLevel < 100, chargingPower: batteryLevel < 100 ? 22 : 0 };
    }
  }
}
