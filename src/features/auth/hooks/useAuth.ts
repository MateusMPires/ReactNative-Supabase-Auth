// File: src/features/auth/hooks/useAuth.ts
import { useContext } from 'react';
import { AuthContext } from '../providers/AuthProvider';
import { supabase } from '@/src/core/supabase'; // Import the database connection

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  // Define the sign-in function that talks to Supabase
  const signIn = async (email: string, password: string) => {
    // This returns the data (session) and an error object if it fails
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    // If Supabase rejects the login, we throw the error so the UI can catch it
    if (error) {
      throw error;
    }

    return data;
  };

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
    return data;
  };

  // NEW: The sign out function
  const signOut = async () => {
    // This tells Supabase to invalidate the token on the server 
    // AND deletes it from the iOS SecureStore (Keychain)
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

// Export the new function
return { ...context, signIn, signUp, signOut };
}