import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function ReservarCanchaScreen() {
  const canchas = [
    {
      id: 1,
      nombre: 'Real Madrid vs Barcelona',
      tipo: 'Fútbol 5',
      precio: '$150.000',
    },
    {
      id: 2,
      nombre: 'Inter vs Juventus',
      tipo: 'Fútbol 5',
      precio: '$120.000',
    },
    {
      id: 3,
      nombre: 'Eventos',
      tipo: 'Diferentes actividades y fiestas',
      precio: '(Depende del evento)',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Reservar Cancha</Text>

      {canchas.map((cancha) => (
        <View key={cancha.id} style={styles.card}>
          <Text style={styles.nombre}>
            {cancha.nombre}
          </Text>

          <Text style={styles.info}>
            Tipo: {cancha.tipo}
          </Text>

          <Text style={styles.precio}>
            {cancha.precio}
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              Reservar
            </Text>
          </TouchableOpacity>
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
    marginBottom: 20,
    textAlign: 'center',
    color: '#e8f5ec',
  },

  card: {
    backgroundColor: '#0d1410',
    borderRadius: 15,
    padding: 20,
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

  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#4ade80',
  },

  info: {
    color: '#7fa889',
    marginBottom: 5,
  },

  precio: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#e8f5ec',
  },

  button: {
    backgroundColor: '#4ade80',
    padding: 12,
    borderRadius: 10,

    shadowColor: '#4ade80',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },

  buttonText: {
    color: '#080c0a',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});