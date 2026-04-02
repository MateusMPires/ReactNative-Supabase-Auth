import React from 'react';

// app/detalhes.tsx
import { Stack } from 'expo-router'; // Ferramenta para controlar o Header nativo
import { StyleSheet, Text, View } from 'react-native';

export default function TelaDetalhes() {
  return (
    <View style={styles.container}>
      {/* Configuração Dinâmica do Header:
         Aqui você diz para o iOS o título dessa tela na Navigation Bar.
         Como estamos fora das tabs, o iOS vai colocar automaticamente 
         um botão '< Voltar' apontando para a tela anterior.
      */}
      <Stack.Screen options={{ title: 'Detalhes do Registro' }} />
      
      <Text style={styles.text}>Tela de Detalhes Completa!</Text>
      <Text style={styles.subtext}>Note que a Tab Bar inferior desapareceu.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
  },
});