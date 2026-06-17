import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function HistorialScreen() {
  const historial = [
    {
      id: 1,
      evento: 'Real Madrid vs Barcelona',
      fecha: '15/05/2026',
      estado: 'Finalizado',
    },
    {
      id: 2,
      evento: 'Inter vs Juventus',
      fecha: '20/05/2026',
      estado: 'Finalizado',
    },
    {
      id: 3,
      evento: 'Torneo Relámpago',
      fecha: '25/05/2026',
      estado: 'Finalizado',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Historial
      </Text>

      {historial.map((item) => (
        <View
          key={item.id}
          style={styles.card}
        >
          <Text style={styles.evento}>
            {item.evento}
          </Text>

          <Text style={styles.info}>
            Fecha: {item.fecha}
          </Text>

          <Text style={styles.estado}>
            {item.estado}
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

  evento: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#4ade80',
  },

  info: {
    color: '#e8f5ec',
  },

  estado: {
    marginTop: 10,
    color: '#a3e635',
    fontWeight: 'bold',
  },
});