import React, { createContext, useState, useContext, useEffect } from 'react';
import type { User, AuthContextType, LoginCredentials } from '../types/Auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock de usuário para demonstração
const MOCK_USER: User = {
  id: '1',
  name: 'Usuário Demo',
  email: 'usuario@email.com',
  avatar: 'https://via.placeholder.com/40'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar se há usuário salvo no localStorage
    const storedUser = localStorage.getItem('cineflow_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      // Simular chamada de API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Validar credenciais (exemplo simples)
      if (credentials.email && credentials.password) {
        setUser(MOCK_USER);
        localStorage.setItem('cineflow_user', JSON.stringify(MOCK_USER));
      } else {
        throw new Error('Credenciais inválidas');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loginAsGuest = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const guestUser: User = {
        id: 'guest_' + Date.now(),
        name: 'Visitante',
        email: 'guest@cineflow.com',
        avatar: '/user.svg'
      };
      
      setUser(guestUser);
      localStorage.setItem('cineflow_user', JSON.stringify(guestUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cineflow_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      loginAsGuest,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};