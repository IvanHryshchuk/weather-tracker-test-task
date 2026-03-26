import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useWeatherStore } from '../store/useWeatherStore';
import { availableServices } from '../services/WeatherServiceRegistry';
import { Theme } from '../theme/theme';

interface Props {
    theme: Theme;
}

export const ServiceToggle: React.FC<Props> = ({ theme }) => {
    const { selectedServiceId, setService, isLoading } = useWeatherStore();

    return (
        <View style={styles.container}>
            <Text style={[styles.label, { color: theme.secondaryText }]}>Select Weather Service:</Text>
            <View style={styles.buttonRow}>
                {availableServices.map((service) => {
                    const isSelected = selectedServiceId === service.id;
                    return (
                        <TouchableOpacity
                            key={service.id}
                            style={[
                                styles.button,
                                {
                                    backgroundColor: isSelected ? theme.accent : theme.card,
                                    borderColor: theme.accent,
                                }
                            ]}
                            onPress={() => setService(service.id)}
                            disabled={isLoading}
                        >
                            <Text
                                style={[
                                    styles.buttonText,
                                    { color: isSelected ? '#FFFFFF' : theme.text }
                                ]}
                            >
                                {service.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        marginBottom: 8,
        textAlign: 'center',
        fontWeight: '600',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
    },
    button: {
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    buttonText: {
        fontWeight: 'bold',
        fontSize: 14,
    }
});
