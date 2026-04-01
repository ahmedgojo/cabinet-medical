import { createContext, useContext, useEffect, useMemo, useState } from "react";

const Ctx = createContext(null);
const LS = "cabinet_settings_v1";

const seed = () => ({
  clinicName: "Cabinet Médical",
  address: "Adresse ici, Casablanca",
  phone: "+212 6 00 00 00 00",
  workHoursStart: "09:00",
  workHoursEnd: "17:00",
  consultationDurationMin: 20,
  holidays: ["2026-01-01", "2026-05-01"],
});

function load() {
  try {
    const raw = localStorage.getItem(LS);
    if (!raw) return seed();
    const x = JSON.parse(raw);
    return x && typeof x === "object" ? { ...seed(), ...x } : seed();
  } catch {
    return seed();
  }
}

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => load());

  useEffect(() => {
    localStorage.setItem(LS, JSON.stringify(settings));
  }, [settings]);

  const api = useMemo(() => ({
    settings,
    updateSettings(patch) {
      setSettings(prev => ({ ...prev, ...patch }));
    },
  }), [settings]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
};
