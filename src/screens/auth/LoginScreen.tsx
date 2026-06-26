import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { COLORS } from '../../theme/colors';
import { signIn } from '../../services/auth.service';

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(
        'Error',
        'Debes completar todos los campos'
      );
      return;
    }

    const { data, error } = await signIn(
      email,
      password
    );

    if (error) {
      Alert.alert(
        'Error',
        'Correo o contraseña incorrectos'
      );
      return;
    }

    if (data.user) {
      navigation.navigate('ClientTabs');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        CANCHA GREMIO
      </Text>

      <Text style={styles.subtitle}>
        Inicia sesión para continuar
      </Text>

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
        placeholder="Contraseña"
        placeholderTextColor={COLORS.textMuted}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>
          Iniciar Sesión
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          navigation.navigate('ForgotPassword')
        }
      >
        <Text style={styles.link}>
          ¿Olvidaste tu contraseña?
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          navigation.navigate('Register')
        }
      >
        <Text style={styles.link}>
          ¿No tienes cuenta? Regístrate
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    marginBottom: 35,
    fontSize: 16,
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
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: COLORS.background,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  link: {
    textAlign: 'center',
    color: COLORS.neon,
    marginTop: 15,
    fontSize: 14,
  },
});