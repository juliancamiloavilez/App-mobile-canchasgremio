import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function MisReservasScreen() {
  const reservas = [
    {
      id: 1,
      evento: 'Real Madrid vs Barcelona',
      fecha: '15/06/2026',
      hora: '7:00 PM',
    },
    {
      id: 2,
      evento: 'Inter vs Juventus',
      fecha: '20/06/2026',
      hora: '6:00 PM',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Mis Reservas</Text>

      {reservas.map((reserva) => (
        <View key={reserva.id} style={styles.card}>
          <Text style={styles.evento}>
            {reserva.evento}
          </Text>

          <Text style={styles.info}>
            Fecha: {reserva.fecha}
          </Text>

          <Text style={styles.info}>
            Hora: {reserva.hora}
          </Text>
        </View>
      ))}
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
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#e8f5ec',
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

  evento: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#4ade80',
  },

  info: {
    color: '#e8f5ec',
    marginBottom: 4,
  },
});