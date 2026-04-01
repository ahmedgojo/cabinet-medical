import { createContext, useContext, useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";

const RdvContext = createContext(null);

const LS_KEY = "cabinet_rdv_v1";

const seed = () => ([
  {
    id: "RDV-1001",
    patientName: "Sara EL",
    patientEmail: "sara@email.com",
    doctorId: "DOC-1",
    doctorName: "Dr. Amine",
    specialty: "Cardiologie",
    start: dayjs().hour(10).minute(0).second(0).toISOString(),
    durationMin: 20,
    status: "CONFIRMED", // PENDING | CONFIRMED | ARRIVED | DONE | CANCELLED
    reason: "Contrôle",
    createdAt: dayjs().subtract(2, "day").toISOString(),
  },
  {
    id: "RDV-1002",
    patientName: "Youssef A.",
    patientEmail: "youssef@email.com",
    doctorId: "DOC-2",
    doctorName: "Dr. Salma",
    specialty: "Dermatologie",
    start: dayjs().hour(14).minute(30).second(0).toISOString(),
    durationMin: 20,
    status: "PENDING",
    reason: "Consultation peau",
    createdAt: dayjs().subtract(1, "day").toISOString(),
  },
]);

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

function save(rdvs) {
  localStorage.setItem(LS_KEY, JSON.stringify(rdvs));
}

function newId(rdvs) {
  const nums = rdvs
    .map((r) => String(r.id).match(/\d+/)?.[0])
    .filter(Boolean)
    .map(Number);
  const next = (nums.length ? Math.max(...nums) : 1000) + 1;
  return `RDV-${next}`;
}

export const RdvProvider = ({ children }) => {
  const [rdvs, setRdvs] = useState(() => load());

  useEffect(() => {
    save(rdvs);
  }, [rdvs]);

  const api = useMemo(() => {
    return {
      rdvs,

      createRdv(payload) {
        setRdvs((prev) => {
          const id = newId(prev);
          const created = {
            id,
            status: "PENDING",
            createdAt: dayjs().toISOString(),
            durationMin: 20,
            ...payload,
          };
          return [created, ...prev];
        });
      },

      updateRdv(id, patch) {
        setRdvs((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
      },

      deleteRdv(id) {
        setRdvs((prev) => prev.filter((r) => r.id !== id));
      },

      confirm(id) {
        setRdvs((prev) => prev.map((r) => (r.id === id ? { ...r, status: "CONFIRMED" } : r)));
      },

      cancel(id) {
        setRdvs((prev) => prev.map((r) => (r.id === id ? { ...r, status: "CANCELLED" } : r)));
      },

      markArrived(id) {
        setRdvs((prev) => prev.map((r) => (r.id === id ? { ...r, status: "ARRIVED" } : r)));
      },

      markDone(id) {
        setRdvs((prev) => prev.map((r) => (r.id === id ? { ...r, status: "DONE" } : r)));
      },
    };
  }, [rdvs]);

  return <RdvContext.Provider value={api}>{children}</RdvContext.Provider>;
};

export const useRdvs = () => {
  const ctx = useContext(RdvContext);
  if (!ctx) throw new Error("useRdvs must be used inside RdvProvider");
  return ctx;
};
