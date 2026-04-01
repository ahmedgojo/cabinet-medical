import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const USERS_LS = "cabinet_users_v1";
const AUTH_LS = "cabinet_auth_v1";

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function loadUsers() {
  const arr = safeParse(localStorage.getItem(USERS_LS), []);
  return Array.isArray(arr) ? arr : [];
}

function loadSession() {
  const s = safeParse(localStorage.getItem(AUTH_LS), null);
  return s && typeof s === "object" ? s : null;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => loadSession());

  useEffect(() => {
    localStorage.setItem(AUTH_LS, JSON.stringify(session));
  }, [session]);

  const value = useMemo(() => {
    const users = loadUsers();
    const currentUser = session?.userId ? users.find((u) => u.id === session.userId) : null;

    const isAuthenticated = Boolean(currentUser && currentUser.enabled);

    const loginByEmail = (email) => {
      const users2 = loadUsers();
      const u = users2.find(
        (x) => String(x.email).toLowerCase() === String(email).toLowerCase()
      );

      if (!u) return { ok: false, error: "EMAIL_NOT_FOUND" };
      if (!u.enabled) return { ok: false, error: "ACCOUNT_DISABLED" };

      setSession({ userId: u.id });
      return { ok: true };
    };

    const logout = () => setSession(null);

    return {
      user: currentUser
        ? {
            id: currentUser.id,
            name: currentUser.name,
            email: currentUser.email,
            role: currentUser.role,
            enabled: currentUser.enabled,
          }
        : null,
      isAuthenticated,
      loginByEmail, // ✅ MUST exist
      logout,       // ✅ MUST exist
    };
  }, [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
