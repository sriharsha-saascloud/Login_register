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

export default function CreateMpinScreen({ route, navigation }) {
  const [mpin, setMpin] = useState('');
  const { mobileNumber } = route.params;

  const isButtonDisabled = mpin.length !== 4;

  const handleSetMpin = async () => {
    if (isButtonDisabled) return;
    Keyboard.dismiss();
    try {
      const mpinKey = `@mpin_${mobileNumber}`;
      await AsyncStorage.setItem(mpinKey, mpin);

      Alert.alert('Success', 'Your MPIN has been set successfully.', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Login'),
        },
      ]);
    } catch (error) {
      console.error('Failed to save MPIN:', error);
      Alert.alert('Error', 'Failed to set your MPIN. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Create a Secure MPIN</Text>
        <Text style={styles.subtitle}>This 4-digit PIN will be used for future logins.</Text>
        
        <TextInput
          style={styles.input}
          placeholder="••••"
          placeholderTextColor={colors.placeholder}
          keyboardType="numeric"
          value={mpin}
          onChangeText={setMpin}
          maxLength={4}
          secureTextEntry
        />

        <TouchableOpacity 
          style={[styles.button, isButtonDisabled && styles.buttonDisabled]} 
          onPress={handleSetMpin}
          disabled={isButtonDisabled}
        >
          <Text style={styles.buttonText}>Set MPIN</Text>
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