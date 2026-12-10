import { useQuery, useQueryClient } from '@tanstack/react-query';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { portfolioApi, setInMemoryAuthToken } from '@/src/lib/api';
import type { PublicBootstrapPayload } from '@/src/types/portfolio';

interface AdminSessionUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface PortfolioContextValue {
  bootstrap: PublicBootstrapPayload | undefined;
  isLoading: boolean;
  isError: boolean;
  refetchBootstrap: () => void;
  adminUser: AdminSessionUser | null;
  setAdminSession: (token: string, user: AdminSessionUser) => void;
  logoutAdmin: () => void;
  cursorLabel: string;
  cursorMode: 'default' | 'pointer' | 'project';
  setCursorState: (mode: 'default' | 'pointer' | 'project', label?: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [adminUser, setAdminUser] = useState<AdminSessionUser | null>(null);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'project'>('default');
  const [cursorLabel, setCursorLabel] = useState('');

  const {
    data: bootstrap,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['portfolio-bootstrap'],
    queryFn: portfolioApi.getBootstrap,
    staleTime: 30_000,
  });

  useEffect(() => {
    if (bootstrap?.settings.accentColor) {
      document.documentElement.style.setProperty('--accent', bootstrap.settings.accentColor);
    }
  }, [bootstrap?.settings.accentColor]);

  const setAdminSession = (token: string, user: AdminSessionUser) => {
    setInMemoryAuthToken(token);
    setAdminUser(user);
  };

  const logoutAdmin = () => {
    setInMemoryAuthToken(null);
    setAdminUser(null);
    queryClient.removeQueries({ queryKey: ['admin-overview'] });
  };

  const setCursorState = (mode: 'default' | 'pointer' | 'project', label = '') => {
    setCursorMode(mode);
    setCursorLabel(label);
  };

  return (
    <PortfolioContext.Provider
      value={{
        bootstrap,
        isLoading,
        isError,
        refetchBootstrap: () => void refetch(),
        adminUser,
        setAdminSession,
        logoutAdmin,
        cursorLabel,
        cursorMode,
        setCursorState,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
