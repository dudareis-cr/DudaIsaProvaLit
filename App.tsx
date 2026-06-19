import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DrawerRoutes from './src/routes/DrawerRoutes';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <DrawerRoutes />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

/*
Alunas: Isadora e Maria Eduarda
Nos usamos o drawer navigation por que fica mais organizado as páginas 
no menu lateral e deixa de fácil acesso e bem claro cada repartição.
*/