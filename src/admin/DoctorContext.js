import { createContext, useContext, useEffect, useMemo, useState } from "react";

const Ctx = createContext(null);
const LS = "cabinet_doctors_v1";

const seed = () => ([
  {
    id: "DOC-1",
    name: "Dr. Amine",
    specialty: "Cardiologie",
    price: 200,
    availability: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  },
  {
    id: "DOC-2",
    name: "Dr. Salma",
    specialty: "Dermatologie",
    price: 150,
    availability: ["Mon", "Wed", "Fri"],
  },
]);

function load() {
  try {
    const raw = localStorage.getItem(LS);
    if (!raw) return seed();
    const x = JSON.parse(raw);
    return Array.isArray(x) ? x : seed();
  } catch {
    return seed();
  }
}

export const DoctorProvider = ({ children }) => {
  const [doctors, setDoctors] = useState(() => load());

  useEffect(() => {
    localStorage.setItem(LS, JSON.stringify(doctors));
  }, [doctors]);

  const api = useMemo(() => ({
    doctors,

    createDoctor(payload) {
      setDoctors(prev => [{ id: `DOC-${Date.now()}`, ...payload }, ...prev]);
    },

    updateDoctor(id, patch) {
      setDoctors(prev => prev.map(d => (d.id === id ? { ...d, ...patch } : d)));
    },

    deleteDoctor(id) {
      setDoctors(prev => prev.filter(d => d.id !== id));
    },
  }), [doctors]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
};

export const useDoctorsAdmin = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDoctorsAdmin must be used inside DoctorProvider");
  return ctx;
};
