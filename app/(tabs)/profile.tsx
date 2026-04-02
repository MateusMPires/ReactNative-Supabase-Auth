// File: app/(tabs)/profile.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
// import { Button } from '@/src/shared/components/Button';
import { useAuth } from '@/src/features/auth/hooks/useAuth';
import { Button } from '@/src/shared/components/Button';

export default function ProfileScreen() {
  // Extract both the logged-in user details and the signOut action
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      // MAGIC: No router.replace('/login') here! 
      // The AuthProvider will detect the token is gone and the Bouncer will do the rest.
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <View style={styles.container}>
      {/* We can safely access user.email because the Bouncer guarantees 
          nobody can see this screen without being logged in */}
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.emailText}>Logged in as: {user?.email}</Text>

      <View style={styles.buttonContainer}>
        {/* We use our shared "Dumb" Button component */}
        <Button
          title="Sign Out" 
          onPress={handleSignOut} 
          style={styles.signOutButton} // Passing a custom red style
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  emailText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  signOutButton: {
    backgroundColor: '#ff3b30', // Overriding the default blue with iOS Red for destructive actions
  },
});