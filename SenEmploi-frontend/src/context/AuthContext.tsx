import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, AuthContextType } from '../types';
import { db } from '../db';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('senemploiproject_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = (email: string, password: string) => {
    const foundUser = db.getUserByEmail(email);
    if (foundUser && foundUser.password === password) {
      setUser(foundUser);
      localStorage.setItem('senemploiproject_user', JSON.stringify(foundUser));
    } else {
      throw new Error('Email ou mot de passe incorrect');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('senemploiproject_user');
  };

  const register = (email: string, password: string, name: string, role: UserRole, company?: string) => {
    if (db.getUserByEmail(email)) {
      throw new Error('Cet email est déjà utilisé');
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      password,
      name,
      role,
      company,
      createdAt: new Date(),
    };

    db.addUser(newUser);
    setUser(newUser);
    localStorage.setItem('senemploiproject_user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
