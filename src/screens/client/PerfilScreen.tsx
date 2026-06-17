import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function PerfilScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileCard}>
        <Text style={styles.avatar}>👤</Text>

        <Text style={styles.name}>
          Julián Camilo Avilez
        </Text>

        <Text style={styles.email}>
          juliancami0405@gmail.com
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Teléfono</Text>
        <Text style={styles.value}>320 439 2156</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Ciudad</Text>
        <Text style={styles.value}>Bogotá</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Reservas realizadas</Text>
        <Text style={styles.value}>2</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          Editar Perfil
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>
          Cerrar Sesión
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

  profileCard: {
    backgroundColor: '#0d1410',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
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

  avatar: {
    fontSize: 70,
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e8f5ec',
  },

  email: {
    color: '#7fa889',
    marginTop: 5,
  },

  infoCard: {
    backgroundColor: '#0d1410',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.12)',
  },

  label: {
    color: '#7fa889',
    marginBottom: 5,
  },

  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e8f5ec',
  },

  button: {
    backgroundColor: '#4ade80',
    padding: 15,
    borderRadius: 12,
    marginTop: 15,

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

  logoutButton: {
    backgroundColor: '#f87171',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  logoutText: {
    color: '#e8f5ec',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});