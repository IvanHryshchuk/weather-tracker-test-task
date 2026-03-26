import { getThemeForWeather, BlueTheme, PurpleTheme, NightTheme } from './theme';

describe('theme', () => {
    test('mock-purple always returns PurpleTheme', () => {
        expect(getThemeForWeather('mock-purple', true)).toBe(PurpleTheme);
        expect(getThemeForWeather('mock-purple', false)).toBe(PurpleTheme);
    });

    test('day-night returns correct theme based on isDay', () => {
        expect(getThemeForWeather('day-night', true)).toBe(BlueTheme);
        expect(getThemeForWeather('day-night', false)).toBe(NightTheme);
    });

    test('defaults to BlueTheme if isDay not provided for day-night', () => {
        expect(getThemeForWeather('day-night')).toBe(BlueTheme);
    });
});
