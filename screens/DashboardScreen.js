import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Dark Theme Color Palette
const colors = {
  background: '#121212',
  primaryText: '#ffffff',
  secondaryText: '#b0b0b0',
  logoutButton: '#cf6679',
  logoutText: '#000000',
};

export default function DashboardScreen({ navigation }) {
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('@user_mpin');

      // Reset the navigation stack to the Welcome screen
      navigation.reset({
        index: 0,
        // Change this line from 'MpinLogin' to 'Welcome'
        routes: [{ name: 'Welcome' }], 
      });
    } catch (error) {
      console.error('Failed to logout:', error);
      Alert.alert('Error', 'Failed to log out. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome! 🎉</Text>
        <Text style={styles.subtitle}>You are successfully logged in.</Text>
      </View>

      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={handleLogout}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primaryText,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.secondaryText,
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: colors.logoutButton,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  logoutButtonText: {
    color: colors.primaryText,
    fontSize: 18,
    fontWeight: 'bold',
  },
});