import { WeatherThemeType } from '../core/types';

export interface Theme {
    background: string;
    card: string;
    text: string;
    secondaryText: string;
    accent: string;
    error: string;
}

export const BlueTheme: Theme = {
    background: '#E0F2FE', // Light blue
    card: '#FFFFFF',
    text: '#0F172A',
    secondaryText: '#64748B',
    accent: '#0284C7',
    error: '#EF4444',
};

export const PurpleTheme: Theme = {
    background: '#F3E8FF', // Light purple
    card: '#FFFFFF',
    text: '#1E1B4B',
    secondaryText: '#6B7280',
    accent: '#7E22CE',
    error: '#EF4444',
};

export const NightTheme: Theme = {
    background: '#0F172A', // Slate 900
    card: '#1E293B',
    text: '#F8FAFC',
    secondaryText: '#94A3B8',
    accent: '#38BDF8',
    error: '#F87171',
};

export const getThemeForWeather = (themeType: WeatherThemeType, isDay: boolean = true): Theme => {
    if (themeType === 'mock-purple') {
        return PurpleTheme; // Mock service always uses purple
    }
    // Real service adapts to day/night
    return isDay ? BlueTheme : NightTheme;
};
