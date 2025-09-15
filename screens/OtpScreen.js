import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Keyboard } from 'react-native';

// Dark Theme Color Palette (same as before for consistency)
const colors = {
  background: '#121212',
  surface: '#1e1e1e',
  primary: '#007bff',
  primaryText: '#ffffff',
  secondaryText: '#b0b0b0',
  placeholder: '#6e6e6e',
  border: '#3c3c3c',
  disabled: '#3a3a3a',
  error: '#cf6679', // Color for error messages
};

// We get { route, navigation } as props.
// 'route' contains the parameters passed from the previous screen.
export default function OtpScreen({ route, navigation }) {
  const [otp, setOtp] = useState('');
  // Get the mobile number passed from the MobileNumberScreen
  const { mobileNumber } = route.params;

  // This is our mock OTP. In a real app, this would come from a server.
  const correctOtp = '123456';

  const isButtonDisabled = otp.length !== 6;

  const handleVerifyOtp = () => {
    if (isButtonDisabled) return;
    
    Keyboard.dismiss();

    if (otp === correctOtp) {
    // Pass the mobileNumber to the next screen
    navigation.navigate('CreateMpin', { mobileNumber: mobileNumber }); 
    } else {
      // If OTP is incorrect, show an error alert
      Alert.alert('Invalid OTP', 'The OTP you entered is incorrect. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Verify Your Phone</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to +91 {mobileNumber}
        </Text>
        
        <TextInput
          style={styles.input}
          placeholder="_ _ _ _ _ _"
          placeholderTextColor={colors.placeholder}
          keyboardType="numeric"
          value={otp}
          onChangeText={setOtp}
          maxLength={6}
        />

        <TouchableOpacity 
          style={[styles.button, isButtonDisabled && styles.buttonDisabled]} 
          onPress={handleVerifyOtp}
          disabled={isButtonDisabled}
        >
          <Text style={styles.buttonText}>Verify OTP</Text>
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
    height: 60, // Increased height for better touch target
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 24, // Larger font size for OTP
    color: colors.primaryText,
    width: '100%',
    textAlign: 'center',
    letterSpacing: 10, // Adds space between digits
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