import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { COLORS } from '../../theme/colors';
import { signUp } from '../../services/auth.service';

export default function RegisterScreen() {
  const navigation = useNavigation<any>();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = async () => {
    if (
      !nombre ||
      !email ||
      !telefono ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        'Campos incompletos',
        'Debes completar toda la información.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Error',
        'Las contraseñas no coinciden.'
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Contraseña inválida',
        'La contraseña debe tener al menos 6 caracteres.'
      );
      return;
    }

    const { error } = await signUp(
      nombre,
      email,
      password
    );

    if (error) {
      Alert.alert(
        'Error',
        error.message
      );
      return;
    }

    Alert.alert(
      'Registro exitoso',
      'Tu cuenta fue creada correctamente.',
      [
        {
          text: 'Aceptar',
          onPress: () => navigation.navigate('Login'),
        },
      ]
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Crear Cuenta
      </Text>

      <Text style={styles.subtitle}>
        Bienvenido a Cancha Gremio
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre completo"
        placeholderTextColor={COLORS.textMuted}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        placeholderTextColor={COLORS.textMuted}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Teléfono"
        placeholderTextColor={COLORS.textMuted}
        value={telefono}
        onChangeText={setTelefono}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        placeholderTextColor={COLORS.textMuted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirmar contraseña"
        placeholderTextColor={COLORS.textMuted}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
      >
        <Text style={styles.buttonText}>
          Registrarse
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.link}>
          ¿Ya tienes una cuenta? Inicia sesión
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: COLORS.background,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    color: COLORS.neon,
    marginBottom: 10,
    letterSpacing: 2,
  },

  subtitle: {
    textAlign: 'center',
    color: COLORS.textMuted,
    fontSize: 16,
    marginBottom: 35,
  },

  input: {
    backgroundColor: COLORS.backgroundCard,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.borderMedium,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: COLORS.neon,
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    textAlign: 'center',
    color: COLORS.background,
    fontWeight: 'bold',
    fontSize: 16,
  },

  link: {
    textAlign: 'center',
    color: COLORS.neon,
    marginTop: 20,
    fontSize: 14,
  },
});