import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/sarprasService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('sarpras_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('sarpras_token');
      const savedUser = localStorage.getItem('sarpras_user');

      if (savedToken && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          setToken(savedToken);
        } catch (e) {
          localStorage.removeItem('sarpras_token');
          localStorage.removeItem('sarpras_user');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (username, password) => {
    const res = await authService.login({ username, password });
    if (res.success && res.data) {
      const { user: userData, token: userToken } = res.data;
      setUser(userData);
      setToken(userToken);
      localStorage.setItem('sarpras_token', userToken);
      localStorage.setItem('sarpras_user', JSON.stringify(userData));
      return userData;
    }
    throw new Error(res.message || 'Login gagal.');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('sarpras_token');
    localStorage.removeItem('sarpras_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
