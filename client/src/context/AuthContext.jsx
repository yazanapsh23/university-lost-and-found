import { createContext, useContext, useMemo, useState } from 'react';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch { return null; } });
  const value = useMemo(() => ({
    user,
    signIn(session) { localStorage.setItem('accessToken', session.token); localStorage.setItem('currentUser', JSON.stringify(session.user)); setUser(session.user); },
    signOut() { localStorage.removeItem('accessToken'); localStorage.removeItem('currentUser'); setUser(null); },
  }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const context = useContext(AuthContext); if (!context) throw new Error('useAuth must be used inside AuthProvider'); return context; }
