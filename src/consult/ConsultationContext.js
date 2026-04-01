import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ConsultationContext = createContext(null);
const LS_KEY = "cabinet_consult_v1";

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(items) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

export const ConsultationProvider = ({ children }) => {
  const [consultations, setConsultations] = useState(() => load());

  useEffect(() => {
    save(consultations);
  }, [consultations]);

  const api = useMemo(() => {
    return {
      consultations,

      createConsultation(payload) {
        // payload: { rdvId, patientName, patientEmail, doctorName, specialty, dateISO, diagnosis, notes, meds[] }
        setConsultations((prev) => [
          {
            id: `CONS-${Date.now()}`,
            createdAt: new Date().toISOString(),
            ...payload,
          },
          ...prev,
        ]);
      },
    };
  }, [consultations]);

  return (
    <ConsultationContext.Provider value={api}>
      {children}
    </ConsultationContext.Provider>
  );
};

export const useConsultations = () => {
  const ctx = useContext(ConsultationContext);
  if (!ctx) throw new Error("useConsultations must be used inside ConsultationProvider");
  return ctx;
};
