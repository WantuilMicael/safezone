import { useEffect, useMemo, useState, type ReactNode } from 'react';

import * as authService from '../services/auth';
import type { User } from '../services/auth';
import { AuthContext, type AuthContextValue } from './auth-context';

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    authService
      .getCurrentUser()
      // Without the API the site still works, as if nobody were logged in
      .catch(() => null)
      .then((currentUser) => {
        if (isActive) {
          setUser(currentUser);
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      login: async (credentials) =>
        setUser(await authService.login(credentials)),
      register: async (registration) =>
        setUser(await authService.register(registration)),
      logout: async () => {
        await authService.logout();
        setUser(null);
      },
    }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
