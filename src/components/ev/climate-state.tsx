import { createContext, useContext, useState, type ReactNode } from "react";

function useClimateState() {
  const [driver, setDriver] = useState(22);
  const [passenger, setPassenger] = useState(22);
  const [fan, setFan] = useState(3);
  const [ac, setAc] = useState(true);
  const [auto, setAuto] = useState(true);
  const [defrost, setDefrost] = useState(false);
  const [recirculation, setRecirculation] = useState(true);

  return {
    driver, setDriver,
    passenger, setPassenger,
    fan, setFan,
    ac, setAc,
    auto, setAuto,
    defrost, setDefrost,
    recirculation, setRecirculation,
  };
}

type ClimateState = ReturnType<typeof useClimateState>;

const ClimateContext = createContext<ClimateState | null>(null);

export function ClimateProvider({ children }: { children: ReactNode }) {
  const state = useClimateState();

  return (
    <ClimateContext.Provider value={state}>
      {children}
    </ClimateContext.Provider>
  );
}

export function useClimate() {
  const state = useContext(ClimateContext);

  if (!state) {
    throw new Error("ClimateProvider is required");
  }

  return state;
}
