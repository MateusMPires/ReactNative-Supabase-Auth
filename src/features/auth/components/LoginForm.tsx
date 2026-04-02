// File: src/features/auth/components/LoginForm.tsx
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
// Atenção aos caminhos relativos aqui para garantir que ele ache o Input e o Button!
import { Input } from '../../../shared/components/Input';
import { Button } from '../../../shared/components/Button';
import { useAuth } from '../hooks/useAuth';

export function LoginForm() {
  const { signIn, signUp } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [serverError, setServerError] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    let isValid = true;
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setServerError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanEmail = email.trim(); 

    if (!cleanEmail) {
      setEmailError('Email is required.');
      isValid = false;
    } else if (!emailRegex.test(cleanEmail)) {
      setEmailError('Please enter a valid email address.');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Password is required.');
      isValid = false;
    } else if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters long.');
      isValid = false;
    }

    if (!isLoginMode) {
      if (password !== confirmPassword) {
        setConfirmPasswordError('Passwords do not match.');
        isValid = false;
      }
    }
    return isValid;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setIsSubmitting(true);
    const sanitizedEmail = email.trim().toLowerCase();

    try {
      if (isLoginMode) {
        await signIn(sanitizedEmail, password);
      } else {
        await signUp(sanitizedEmail, password);
      }
    } catch (error: any) {
      let friendlyMessage = error.message;
      if (error.message.includes('Invalid login credentials')) {
        friendlyMessage = 'Incorrect email or password.';
      } else if (error.message.includes('User already registered')) {
        friendlyMessage = 'This email is already registered. Please sign in.';
      }
      setServerError(friendlyMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setServerError('');
    setConfirmPassword('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>
        {isLoginMode ? 'Welcome back' : 'Join Ecos'}
      </Text>
      <Text style={styles.subText}>
        {isLoginMode ? 'Sign in to your journal' : 'Create an account to save your memories'}
      </Text>
      
      {serverError ? <Text style={styles.globalError}>{serverError}</Text> : null}
      
      <Input
        label="Email Address"
        placeholder="your@email.com"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          if (emailError) setEmailError('');
        }}
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
        error={emailError}
      />
      
      <Input
        label="Password"
        placeholder={isLoginMode ? 'Enter your password' : 'Create a password (min 8 chars)'}
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (passwordError) setPasswordError('');
        }}
        secureTextEntry
        autoCapitalize="none"
        error={passwordError}
      />

      {!isLoginMode && (
        <Input
          label="Confirm Password"
          placeholder="Repeat your password"
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            if (confirmPasswordError) setConfirmPasswordError('');
          }}
          secureTextEntry
          autoCapitalize="none"
          error={confirmPasswordError}
        />
      )}

      <Button
        title={isLoginMode ? 'Sign In' : 'Create Account'}
        onPress={handleSubmit}
        loading={isSubmitting}
        style={styles.mainButton}
      />

      <TouchableOpacity onPress={toggleMode} style={styles.toggleContainer} disabled={isSubmitting}>
        <Text style={styles.toggleText}>
          {isLoginMode 
            ? "Don't have an account? Sign Up" 
            : "Already have an account? Sign In"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
  },
  subText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  globalError: {
    color: '#ff3b30',
    backgroundColor: '#ff3b3020',
    padding: 10,
    borderRadius: 8,
    width: '100%',
    textAlign: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },
  mainButton: {
    marginTop: 10,
  },
  toggleContainer: {
    marginTop: 20,
    padding: 10,
  },
  toggleText: {
    color: '#2f95dc',
    fontSize: 14,
    fontWeight: '600',
  },
});