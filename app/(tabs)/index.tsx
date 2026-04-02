import { StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import { Link } from 'expo-router'; // Componente de Navegação

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One</Text>
      <EditScreenInfo path="app/(tabs)/index.tsx" />
      
      {/* Navegação Declarativa:
         O componente Link funciona como um <a> da web, mas no mobile 
         ele dispara um comando de 'Push' para a rota especificada no href.
         Note o '/', ele aponta para a raiz da pasta app/.
      */}
      <Link href="/detalhes" style={styles.linkButton}>
        <Text style={styles.linkText}>Ver Detalhes do Dia</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  linkButton: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#2f95dc',
    borderRadius: 8,
  },
  linkText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
