import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

// Screens
import HomeScreen from '../screens/client/HomeScreen';
import MisReservasScreen from '../screens/client/MisReservasScreen';
import EventosClienteScreen from '../screens/client/EventosClienteScreen';
import PerfilScreen from '../screens/client/PerfilScreen';

const Tab = createBottomTabNavigator();

export default function ClientTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#4ade80',
        tabBarInactiveTintColor: '#7fa889',
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.iconActive]}>
              🏠
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Reservas"
        component={MisReservasScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.iconActive]}>
              📅
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Eventos"
        component={EventosClienteScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.iconActive]}>
              🏆
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, focused && styles.iconActive]}>
              👤
            </Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0d1410',
    borderTopColor: 'rgba(74, 222, 128, 0.25)',
    borderTopWidth: 1,
    height: 65,
    paddingBottom: 6,
    paddingTop: 6,
  },

  label: {
    fontSize: 12,
    fontWeight: '600',
  },

  icon: {
    fontSize: 20,
    color: '#7fa889',
  },

  iconActive: {
    color: '#4ade80',
    textShadowColor: '#4ade80',
    textShadowRadius: 8,
  },
});