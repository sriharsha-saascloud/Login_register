import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Keyboard } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Dark Theme Color Palette
const colors = {
  background: '#121212',
  surface: '#1e1e1e',
  primary: '#007bff',
  primaryText: '#ffffff',
  secondaryText: '#b0b0b0',
  placeholder: '#6e6e6e',
  border: '#3c3c3c',
  disabled: '#3a3a3a',
};

export default function MpinLoginScreen({ navigation }) {
  const [mpin, setMpin] = useState('');

  const isButtonDisabled = mpin.length !== 4;

  const handleLogin = async () => {
    if (isButtonDisabled) return;

    Keyboard.dismiss();

    try {
      // Retrieve the stored MPIN from AsyncStorage
      const storedMpin = await AsyncStorage.getItem('@user_mpin');

      // Check if an MPIN was stored and if it matches the user's input
      if (storedMpin !== null && storedMpin === mpin) {
        // On successful login, we 'replace' the current screen with the Dashboard.
        // This prevents the user from going back to the login screen.
        navigation.replace('Dashboard');
      } else {
        Alert.alert('Invalid MPIN', 'The MPIN you entered is incorrect. Please try again.');
        setMpin(''); // Clear the input field on failure
      }
    } catch (error) {
      console.error('Failed to retrieve MPIN:', error);
      Alert.alert('Error', 'An error occurred during login. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>Enter your 4-digit MPIN to log in.</Text>
        
        <TextInput
          style={styles.input}
          placeholder="••••"
          placeholderTextColor={colors.placeholder}
          keyboardType="numeric"
          value={mpin}
          onChangeText={setMpin}
          maxLength={4}
          secureTextEntry // Masks the input
        />

        <TouchableOpacity 
          style={[styles.button, isButtonDisabled && styles.buttonDisabled]} 
          onPress={handleLogin}
          disabled={isButtonDisabled}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  formContainer: {
    width: '100%',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primaryText,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: colors.secondaryText,
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    height: 60,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 32,
    color: colors.primaryText,
    width: '100%',
    textAlign: 'center',
    letterSpacing: 20,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonDisabled: {
    backgroundColor: colors.disabled,
  },
  buttonText: {
    color: colors.primaryText,
    fontSize: 18,
    fontWeight: 'bold',
  },
});