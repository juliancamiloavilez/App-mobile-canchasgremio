import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cancha Gremio</Text>

      <Text style={styles.subtitle}>
        Bienvenido
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('ReservarCancha')}
      >
        <Text style={styles.cardTitle}>⚽ Reservar Cancha</Text>
        <Text style={styles.cardText}>
          Reserva tu espacio deportivo.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('MisReservas')}
      >
        <Text style={styles.cardTitle}>📅 Mis Reservas</Text>
        <Text style={styles.cardText}>
          Consulta tus reservas activas.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('EventosCliente')}
      >
        <Text style={styles.cardTitle}>🏆 Eventos</Text>
        <Text style={styles.cardText}>
          Consulta torneos y actividades.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Perfil')}
      >
        <Text style={styles.cardTitle}>👤 Mi Perfil</Text>
        <Text style={styles.cardText}>
          Gestiona tu información personal.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Historial')}
      >
        <Text style={styles.cardTitle}>📖 Historial</Text>
        <Text style={styles.cardText}>
          Revisa tus reservas anteriores.
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#080c0a',
    flexGrow: 1,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    color: '#e8f5ec',
  },

  subtitle: {
    textAlign: 'center',
    color: '#7fa889',
    marginBottom: 25,
    marginTop: 8,
  },

  card: {
    backgroundColor: '#0d1410',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.25)',

    shadowColor: '#4ade80',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#4ade80',
  },

  cardText: {
    color: '#e8f5ec',
  },
});