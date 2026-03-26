import React from 'react';
import { StyleSheet, View, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WeatherInput } from './src/components/WeatherInput';
import { ServiceToggle } from './src/components/ServiceToggle';
import { WeatherDisplay } from './src/components/WeatherDisplay';
import { useWeatherStore } from './src/store/useWeatherStore';
import { getThemeForWeather } from './src/theme/theme';
import { getService } from './src/services/WeatherServiceRegistry';

export default function App() {
  const { selectedServiceId, weatherData } = useWeatherStore();
  const service = getService(selectedServiceId);

  const theme = getThemeForWeather(
    service.themeType,
    weatherData ? weatherData.isDay : true
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.background === '#0F172A' || theme.background === '#1E1B4B' || theme.background === '#F3E8FF' ? 'dark' : 'auto'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.text }]}>Weather Tracker</Text>
          </View>

          <ServiceToggle theme={theme} />
          <WeatherInput theme={theme} />
          <WeatherDisplay theme={theme} />

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    padding: 24,
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? 40 : 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
