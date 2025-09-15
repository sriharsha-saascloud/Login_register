import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';

import WelcomeScreen from './screens/WelcomeScreen';
import MobileNumberScreen from './screens/MobileNumberScreen';
import OtpScreen from './screens/OtpScreen';
import CreateMpinScreen from './screens/CreateMpinScreen';
import LoginScreen from './screens/LoginScreen'; // Import the new LoginScreen
import DashboardScreen from './screens/DashboardScreen';

const Stack = createNativeStackNavigator();

// Dark Theme Color Palette
const colors = {
  background: '#121212',
  surface: '#1e1e1e',
  primaryText: '#ffffff',
  border: '#3c3c3c',
};

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator
        // Change the initial route to our new Welcome screen
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.surface,
          },
          headerTintColor: colors.primaryText,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        {/* Add the Welcome screen to the stack and hide its header */}
        
        {/* The rest of the screens */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MobileNumber" component={MobileNumberScreen} options={{ title: 'Register' }} />
        <Stack.Screen name="Otp" component={OtpScreen} options={{ title: 'Verify OTP' }} />
        <Stack.Screen name="CreateMpin" component={CreateMpinScreen} options={{ title: 'Create MPIN' }} />
        {/* Replace MpinLoginScreen with the new LoginScreen */}
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} /> 
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}