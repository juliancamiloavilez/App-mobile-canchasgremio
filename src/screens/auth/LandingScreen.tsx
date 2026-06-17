import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function LandingScreen() {
  const navigation = useNavigation<any>();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>⚽</Text>

      <Text style={styles.title}>
        CANCHA GREMIO
      </Text>

      <Text style={styles.subtitle}>
        Reserva canchas sintéticas, participa en eventos deportivos y administra tus reservas desde cualquier lugar.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          ⚽ Reserva de Canchas
        </Text>

        <Text style={styles.cardText}>
          Encuentra espacios deportivos disponibles y reserva en segundos.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          🏆 Eventos Deportivos
        </Text>

        <Text style={styles.cardText}>
          Participa en torneos, encuentros deportivos y actividades especiales.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📅 Gestión de Reservas
        </Text>

        <Text style={styles.cardText}>
          Consulta tu historial y administra tus reservas fácilmente.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.loginText}>
          Iniciar Sesión
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.registerButton}
        onPress={() => navigation.navigate('Register')}
      >
        <Text style={styles.registerText}>
          Crear Cuenta
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        © 2026 Cancha Gremio
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#080c0a',
    padding: 25,
    justifyContent: 'center',
  },

  logo: {
    fontSize: 80,
    textAlign: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4ade80',
    marginBottom: 10,
    letterSpacing: 2,
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#7fa889',
    marginBottom: 30,
    lineHeight: 24,
  },

  card: {
    backgroundColor: '#0d1410',
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.25)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4ade80',
    marginBottom: 8,
  },

  cardText: {
    color: '#e8f5ec',
    fontSize: 14,
    lineHeight: 20,
  },

  loginButton: {
    backgroundColor: '#4ade80',
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
  },

  loginText: {
    color: '#080c0a',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  registerButton: {
    borderWidth: 2,
    borderColor: '#4ade80',
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
    backgroundColor: 'transparent',
  },

  registerText: {
    color: '#4ade80',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  footer: {
    textAlign: 'center',
    marginTop: 30,
    color: '#4a6b54',
    fontSize: 12,
  },
});