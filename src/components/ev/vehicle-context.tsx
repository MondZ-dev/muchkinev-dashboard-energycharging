import { createContext, useContext, useEffect, useReducer, type ReactNode, type Dispatch } from 'react';
import { initialVehicleState, vehicleReducer, estimatedRange, type VehicleState, type VehicleAction } from '@/lib/vehicle-state';
const VehicleContext = createContext<{ state: VehicleState; dispatch: Dispatch<VehicleAction>; range: number } | null>(null);
export function VehicleProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(vehicleReducer, initialVehicleState);
  useEffect(() => {
    if (!state.isCharging) return;
    const timer = setInterval(() => dispatch({ type: 'tick' }), 1500);
    return () => clearInterval(timer);
  }, [state.isCharging]);
  return <VehicleContext.Provider value={{ state, dispatch, range: estimatedRange(state.batteryLevel) }}>{children}</VehicleContext.Provider>;
}
export function useVehicle() { const context = useContext(VehicleContext); if (!context) throw new Error('Vehicle provider is required'); return context; }
