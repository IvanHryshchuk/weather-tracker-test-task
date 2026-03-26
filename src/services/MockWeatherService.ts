import { IWeatherService, WeatherData, WeatherThemeType } from '../core/types';

export class MockWeatherService implements IWeatherService {
    id = 'mock';
    name = 'Mock Service';
    themeType: WeatherThemeType = 'mock-purple';

    async getWeather(location: string): Promise<WeatherData> {
        await new Promise((resolve) => setTimeout(resolve, 800));

        if (location.trim().toLowerCase() === 'error') {
            throw new Error('Simulated error from mock service');
        }

        return {
            temperature: 22.5,
            condition: 'Partly Cloudy (Mock)',
            locationName: location + ' (Mock)',
            isDay: false,
        };
    }
}
