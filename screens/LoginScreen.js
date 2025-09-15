import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Keyboard } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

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

export default function LoginScreen({ navigation }) {
  const [step, setStep] = useState(1); // 1 for mobile, 2 for MPIN
  const [mobileNumber, setMobileNumber] = useState('');
  const [mpin, setMpin] = useState('');

  const isMobileButtonDisabled = mobileNumber.length !== 10;
  const isMpinButtonDisabled = mpin.length !== 4;

  const handleProceed = async () => {
    Keyboard.dismiss();
    const mpinKey = `@mpin_${mobileNumber}`;
    try {
      const storedMpin = await AsyncStorage.getItem(mpinKey);
      if (storedMpin !== null) {
        setStep(2); // User is registered, proceed to MPIN entry
      } else {
        Alert.alert('User Not Found', 'This mobile number is not registered. Please register first.');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred. Please try again.');
    }
  };

  const handleLogin = async () => {
    Keyboard.dismiss();
    const mpinKey = `@mpin_${mobileNumber}`;
    try {
      const storedMpin = await AsyncStorage.getItem(mpinKey);
      if (storedMpin === mpin) {
        navigation.replace('Dashboard');
      } else {
        Alert.alert('Invalid MPIN', 'The MPIN you entered is incorrect.');
        setMpin('');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred during login.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {step === 1 ? (
        // Step 1: Enter Mobile Number
        <View style={styles.formContainer}>
          <Text style={styles.title}>Welcome Back!</Text>
          <Text style={styles.subtitle}>Enter your registered mobile number to log in.</Text>
          <TextInput
            style={styles.input}
            placeholder="10-digit mobile number"
            placeholderTextColor={colors.placeholder}
            keyboardType="numeric"
            value={mobileNumber}
            onChangeText={setMobileNumber}
            maxLength={10}
          />
          <TouchableOpacity 
            style={[styles.button, isMobileButtonDisabled && styles.buttonDisabled]} 
            onPress={handleProceed}
            disabled={isMobileButtonDisabled}
          >
            <Text style={styles.buttonText}>Proceed</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // Step 2: Enter MPIN
        <View style={styles.formContainer}>
          <Text style={styles.title}>Enter MPIN</Text>
          <Text style={styles.subtitle}>For mobile number +91 {mobileNumber}</Text>
          <TextInput
            style={styles.mpinInput}
            placeholder="••••"
            placeholderTextColor={colors.placeholder}
            keyboardType="numeric"
            value={mpin}
            onChangeText={setMpin}
            maxLength={4}
            secureTextEntry
          />
          <TouchableOpacity 
            style={[styles.button, isMpinButtonDisabled && styles.buttonDisabled]} 
            onPress={handleLogin}
            disabled={isMpinButtonDisabled}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// Add both input and mpinInput styles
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
    height: 50,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    color: colors.primaryText,
    width: '100%',
    textAlign: 'center',
  },
  mpinInput: {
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