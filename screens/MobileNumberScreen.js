import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons'; // Importing an icon set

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

// We pass { navigation } as a prop, which comes from React Navigation
export default function MobileNumberScreen({ navigation }) {
  const [mobileNumber, setMobileNumber] = useState('');

  // The button is disabled if the mobile number is not 10 digits long
  const isButtonDisabled = mobileNumber.length !== 10;

  const handleSendOtp = () => {
    if (isButtonDisabled) return; // Extra check
    
    Keyboard.dismiss();
    
    // Navigate to the 'Otp' screen, passing the mobile number as a parameter
    navigation.navigate('Otp', { mobileNumber: mobileNumber });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Enter Your Mobile</Text>
        <Text style={styles.subtitle}>We will send you a confirmation code.</Text>
        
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
          style={[styles.button, isButtonDisabled && styles.buttonDisabled]} 
          onPress={handleSendOtp}
          disabled={isButtonDisabled}
        >
          <Text style={styles.buttonText}>Send OTP</Text>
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
    letterSpacing: 2,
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