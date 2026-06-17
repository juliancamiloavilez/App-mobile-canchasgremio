import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function EventosClienteScreen() {
  const eventos = [
    {
      id: 1,
      nombre: 'Torneo Relámpago',
      fecha: '22/06/2026',
    },
    {
      id: 2,
      nombre: 'Noche Deportiva',
      fecha: '28/06/2026',
    },
    {
      id: 3,
      nombre: 'Fiesta Deportiva',
      fecha: '05/07/2026',
    },
    {
      id: 4,
      nombre: 'Arena del Tigre',
      fecha: '15/07/2026',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Eventos</Text>

      {eventos.map((evento) => (
        <View key={evento.id} style={styles.card}>
          <Text style={styles.nombre}>
            {evento.nombre}
          </Text>

          <Text style={styles.fecha}>
            Fecha: {evento.fecha}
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

  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4ade80',
    marginBottom: 8,
  },

  fecha: {
    color: '#e8f5ec',
  },
});