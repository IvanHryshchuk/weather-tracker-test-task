import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useWeatherStore } from '../store/useWeatherStore';
import { Theme } from '../theme/theme';

interface Props {
    theme: Theme;
}

export const WeatherDisplay: React.FC<Props> = ({ theme }) => {
    const { weatherData, isLoading, error } = useWeatherStore();

    if (isLoading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color={theme.accent} />
                <Text style={{ color: theme.secondaryText, marginTop: 16 }}>Fetching weather data...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.container}>
                <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text>
            </View>
        );
    }

    if (!weatherData) {
        return null;
    }

    return (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.accent }]}>
            <Text style={[styles.location, { color: theme.text }]}>{weatherData.locationName}</Text>
            <Text style={[styles.temperature, { color: theme.accent }]}>
                {weatherData.temperature}°C
            </Text>
            <Text style={[styles.condition, { color: theme.secondaryText }]}>{weatherData.condition}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 24,
        padding: 24,
    },
    card: {
        alignItems: 'center',
        padding: 32,
        borderRadius: 16,
        borderWidth: 2,
        marginTop: 24,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    location: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center',
    },
    temperature: {
        fontSize: 56,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    condition: {
        fontSize: 20,
        fontWeight: '500',
    },
    errorText: {
        fontSize: 16,
        textAlign: 'center',
        fontWeight: 'bold',
    }
});
