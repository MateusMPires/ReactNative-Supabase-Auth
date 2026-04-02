// File: src/core/supabase.ts
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import 'react-native-url-polyfill/auto'; // Required polyfill for Supabase in React Native

// Custom adapter to use iOS Keychain / Android Keystore instead of clear-text storage
const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    return SecureStore.getItemAsync(key);
  },
  setItem: (key: string, value: string) => {
    SecureStore.setItemAsync(key, value);
  },
  removeItem: (key: string) => {
    SecureStore.deleteItemAsync(key);
  },
};

const supabaseUrl = 'https://oqtcxfhnzkvhmijaqrcf.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xdGN4Zmhuemt2aG1pamFxcmNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzODQ1NzUsImV4cCI6MjA4OTk2MDU3NX0.W29enVrJImI8A6SuPd8YJCj5_-CwNhOsoyrzALTLceM';

// Initialize the Supabase client with the secure storage adapter
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});