import { LoginForm } from '@/src/features/auth/components/LoginForm';
import { StyleSheet, Text, View } from 'react-native';

// O 'export default' é a chave mágica que o Expo Router procura!
export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <LoginForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  }
});