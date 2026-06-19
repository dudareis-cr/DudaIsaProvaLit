import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import PagHome from '../screens/PagHome';
import PagEstudo from '../screens/PagEstudo';
import PagMateria from '../screens/PagMateria';

const Drawer = createDrawerNavigator();

export default function DrawerRoutes() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#c21d83' },
        headerTintColor: '#FFF',
        headerTitleAlign: 'center',
        headerTitle: 'Literatura ENEM App',
        drawerActiveTintColor: '#c50886',
        drawerInactiveTintColor: '#696d72',
        drawerStyle: { backgroundColor: '#F5F7FA' }
      }}
    >
      <Drawer.Screen 
        name="Home" 
        component={PagHome} 
        options={{ drawerLabel: 'Página Inicial' }}
      />
      <Drawer.Screen 
        name="Estudo" 
        component={PagEstudo} 
        options={{ drawerLabel: 'Anotações de Estudo' }}
      />
      <Drawer.Screen 
        name="Materia" 
        component={PagMateria} 
        options={{ drawerLabel: 'Materias' }}
      />
    </Drawer.Navigator>
  );
}