import { createContext, useContext, useEffect, useMemo, useState } from "react";

const InvoiceContext = createContext(null);
const LS_KEY = "cabinet_invoices_v1";

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(items) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

export function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState(() => load());

  useEffect(() => {
    save(invoices);
  }, [invoices]);

  const api = useMemo(() => {
    return {
      invoices,

      createInvoice(payload) {
        // payload: { amount, consultationId?, patientName, patientEmail, doctorName?, title }
        const inv = {
          id: `INV-${Date.now()}`,
          createdAt: new Date().toISOString(),
          paid: false,
          ...payload,
        };
        setInvoices((prev) => [inv, ...prev]);
        return inv.id;
      },

      togglePaid(id) {
        setInvoices((prev) =>
          prev.map((x) => (x.id === id ? { ...x, paid: !x.paid } : x))
        );
      },

      deleteInvoice(id) {
        setInvoices((prev) => prev.filter((x) => x.id !== id));
      },
    };
  }, [invoices]);

  return <InvoiceContext.Provider value={api}>{children}</InvoiceContext.Provider>;
}

export function useInvoices() {
  const ctx = useContext(InvoiceContext);
  if (!ctx) throw new Error("useInvoices must be used inside InvoiceProvider");
  return ctx;
}
