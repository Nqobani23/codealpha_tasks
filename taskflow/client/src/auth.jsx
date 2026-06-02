import { createContext, useContext, useState } from 'react';
import { api } from './api';

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('taskflow_user');
    return u ? JSON.parse(u) : null;
  });
  function save(u, t) {
    setUser(u);
    localStorage.setItem('taskflow_user', JSON.stringify(u));
    localStorage.setItem('taskflow_token', t);
  }
  async function login(email, password) {
    const r = await api('/auth/login', { method: 'POST', auth: false, body: { email, password } });
    save(r.user, r.token);
  }
  async function register(name, email, password) {
    const r = await api('/auth/register', { method: 'POST', auth: false, body: { name, email, password } });
    save(r.user, r.token);
  }
  function logout() {
    setUser(null);
    localStorage.removeItem('taskflow_user');
    localStorage.removeItem('taskflow_token');
  }
  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
