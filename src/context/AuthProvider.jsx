import { useState, useCallback } from 'react';
import { AuthContext } from './AuthContext';
import {
  getCurrentUser,
  setSessionUser,
  clearSessionUser,
} from '../utils/auth';

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

  const refreshUser = useCallback(() => {
    setCurrentUser(getCurrentUser());
  }, []);

  const loginSession = useCallback((user) => {
    setSessionUser(user);
    setCurrentUser({ name: user.name, email: user.email });
  }, []);

  const logoutSession = useCallback(() => {
    clearSessionUser();
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ currentUser, refreshUser, loginSession, logoutSession }}
    >
      {children}
    </AuthContext.Provider>
  );
}
