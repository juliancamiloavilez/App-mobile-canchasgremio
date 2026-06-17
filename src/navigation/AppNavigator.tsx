import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Auth
import LandingScreen from '../screens/auth/LandingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Navigation
import ClientTabs from './ClientTabs';

// Admin
import DashboardScreen from '../screens/admin/DashboardScreen';
import ReservasScreen from '../screens/admin/ReservasScreen';
import EventosScreen from '../screens/admin/EventosScreen';
import ClientesScreen from '../screens/admin/ClientesScreen';
import ReportesScreen from '../screens/admin/ReportesScreen';
import MantenimientoScreen from '../screens/admin/MantenimientoScreen';

// Client
import HomeScreen from '../screens/client/HomeScreen';
import ReservarCanchaScreen from '../screens/client/ReservarCanchaScreen';
import MisReservasScreen from '../screens/client/MisReservasScreen';
import EventosClienteScreen from '../screens/client/EventosClienteScreen';
import PerfilScreen from '../screens/client/PerfilScreen';
import HistorialScreen from '../screens/client/HistorialScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Landing"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* AUTH */}
        <Stack.Screen
          name="Landing"
          component={LandingScreen}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />

        <Stack.Screen
          name="ForgotPassword"
          component={ForgotPasswordScreen}
        />

        {/* CLIENT TABS */}
        <Stack.Screen
          name="ClientTabs"
          component={ClientTabs}
        />

        {/* CLIENTE */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="ReservarCancha"
          component={ReservarCanchaScreen}
        />

        <Stack.Screen
          name="MisReservas"
          component={MisReservasScreen}
        />

        <Stack.Screen
          name="EventosCliente"
          component={EventosClienteScreen}
        />

        <Stack.Screen
          name="Perfil"
          component={PerfilScreen}
        />

        <Stack.Screen
          name="Historial"
          component={HistorialScreen}
        />

        {/* ADMIN */}
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
        />

        <Stack.Screen
          name="Reservas"
          component={ReservasScreen}
        />

        <Stack.Screen
          name="Eventos"
          component={EventosScreen}
        />

        <Stack.Screen
          name="Clientes"
          component={ClientesScreen}
        />

        <Stack.Screen
          name="Reportes"
          component={ReportesScreen}
        />

        <Stack.Screen
          name="Mantenimiento"
          component={MantenimientoScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}