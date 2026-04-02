// File: src/features/auth/providers/AuthProvider.tsx
import { supabase } from '@/src/core/supabase';
import { Session, User } from '@supabase/supabase-js';
import React, { createContext, ReactNode, useEffect, useState } from 'react';

// Define the shape of our authentication context
interface AuthContextProps {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
}

// Create the Context with default empty values
export const AuthContext = createContext<AuthContextProps>({
  session: null,
  user: null,
  isLoading: true,
});

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1. Check if there's an active session in the SecureStore when the app starts
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    // 2. Set up a listener for any authentication state changes (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    // Cleanup the subscription when the provider is destroyed
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ session, user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}