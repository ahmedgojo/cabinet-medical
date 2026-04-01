import { createContext, useContext, useEffect, useMemo, useState } from "react";

const Ctx = createContext(null);
const LS = "cabinet_users_v1";

const seed = () => ([
  { id: "U-1", name: "Ahmed Admin", email: "admin@demo.com", role: "admin", enabled: true },
  { id: "U-2", name: "Dr. Amine", email: "amine@demo.com", role: "doctor", enabled: true },
  { id: "U-3", name: "Sara Sec", email: "sec@demo.com", role: "secretary", enabled: true },
  { id: "U-4", name: "Patient One", email: "patient@email.com", role: "patient", enabled: true },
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

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => load());

  useEffect(() => {
    localStorage.setItem(LS, JSON.stringify(users));
  }, [users]);

  const api = useMemo(() => ({
    users,

    createUser(payload) {
      setUsers(prev => [{ id: `U-${Date.now()}`, enabled: true, ...payload }, ...prev]);
    },

    updateUser(id, patch) {
      setUsers(prev => prev.map(u => (u.id === id ? { ...u, ...patch } : u)));
    },

    deleteUser(id) {
      setUsers(prev => prev.filter(u => u.id !== id));
    },

    toggleEnabled(id) {
      setUsers(prev => prev.map(u => (u.id === id ? { ...u, enabled: !u.enabled } : u)));
    },
  }), [users]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
};

export const useUsers = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useUsers must be used inside UserProvider");
  return ctx;
};
