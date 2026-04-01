import { createContext, useContext, useEffect, useMemo, useState } from "react";

const Ctx = createContext(null);
const LS = "cabinet_notifications_v1";

function load() {
  try {
    const raw = localStorage.getItem(LS);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export const NotificationProvider = ({ children }) => {
  const [items, setItems] = useState(() => load());

  useEffect(() => {
    localStorage.setItem(LS, JSON.stringify(items));
  }, [items]);

  const api = useMemo(() => ({
    items,

    push(n) {
      // n: { title, message, toRole, toEmail? }
      const notif = {
        id: `N-${Date.now()}`,
        createdAt: new Date().toISOString(),
        read: false,
        ...n,
      };
      setItems(prev => [notif, ...prev]);


      console.log("[EMAIL MOCK]", { toRole: n.toRole, toEmail: n.toEmail, title: n.title, message: n.message });
    },

    markRead(id) {
      setItems(prev => prev.map(x => (x.id === id ? { ...x, read: true } : x)));
    },

    markAllRead() {
      setItems(prev => prev.map(x => ({ ...x, read: true })));
    },
  }), [items]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
};

export const useNotifications = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNotifications must be used inside NotificationProvider");
  return ctx;
};
