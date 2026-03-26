import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { useWeatherStore } from '../store/useWeatherStore';
import { validateLocation } from '../utils/validation';
import { Theme } from '../theme/theme';

interface Props {
    theme: Theme;
}

export const WeatherInput: React.FC<Props> = ({ theme }) => {
    const { setLocation, isLoading } = useWeatherStore();
    const [inputValue, setInputValue] = useState('');
    const [errorStr, setErrorStr] = useState<string | null>(null);

    const handleSubmit = () => {
        const validationError = validateLocation(inputValue);
        if (validationError) {
            setErrorStr(validationError);
            return;
        }
        setErrorStr(null);
        setLocation(inputValue);
    };

    useEffect(() => {
        const debouncedUpdate = setTimeout(() => {
            const validationError = validateLocation(inputValue);
            if (inputValue.trim() && !validationError) {
                setLocation(inputValue);
            }
        }, 1000);

        return () => clearTimeout(debouncedUpdate);
    }, [inputValue, setLocation]);

    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.input, { color: theme.text, borderColor: theme.accent, backgroundColor: theme.card }]}
                placeholder="Enter location (e.g. London)"
                placeholderTextColor={theme.secondaryText}
                value={inputValue}
                onChangeText={(text) => {
                    setInputValue(text);
                    if (errorStr) setErrorStr(null);
                }}
                onSubmitEditing={handleSubmit}
            />
            {errorStr && <Text style={[styles.error, { color: theme.error }]}>{errorStr}</Text>}
            <View style={styles.buttonContainer}>
                <Button
                    title={isLoading ? "Loading..." : "Get Weather"}
                    onPress={handleSubmit}
                    disabled={isLoading || inputValue.trim().length === 0}
                    color={theme.accent}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
    buttonContainer: {
        marginTop: 12,
        borderRadius: 8,
        overflow: 'hidden',
    },
    error: {
        marginTop: 8,
        fontSize: 14,
    }
});
