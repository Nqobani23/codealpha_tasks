import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('shopease_user');
    return u ? JSON.parse(u) : null;
  });

  function persist(user, token) {
    setUser(user);
    localStorage.setItem('shopease_user', JSON.stringify(user));
    localStorage.setItem('shopease_token', token);
  }

  async function login(email, password) {
    const { user, token } = await api('/auth/login', { method: 'POST', body: { email, password } });
    persist(user, token);
  }

  async function register(name, email, password) {
    const { user, token } = await api('/auth/register', { method: 'POST', body: { name, email, password } });
    persist(user, token);
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('shopease_user');
    localStorage.removeItem('shopease_token');
  }

  return <AuthCtx.Provider value={{ user, login, register, logout }}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
