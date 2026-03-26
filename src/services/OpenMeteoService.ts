import axios from 'axios';
import { IWeatherService, WeatherData, WeatherThemeType } from '../core/types';

export class OpenMeteoService implements IWeatherService {
    id = 'open-meteo';
    name = 'Open-Meteo API';
    themeType: WeatherThemeType = 'day-night';

    async getWeather(location: string): Promise<WeatherData> {
        // 1. Geocoding
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1&format=json`;
        const geoResponse = await axios.get(geoUrl);

        if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
            throw new Error('Location not found');
        }

        const { latitude, longitude, name, country } = geoResponse.data.results[0];

        // 2. Weather
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResponse = await axios.get(weatherUrl);

        const current = weatherResponse.data.current_weather;

        return {
            temperature: current.temperature,
            condition: this.parseWmoCode(current.weathercode),
            locationName: `${name}, ${country || ''}`.replace(/,\s*$/, ''),
            isDay: current.is_day === 1,
        };
    }

    private parseWmoCode(code: number): string {
        if (code === 0) return 'Clear sky';
        if (code >= 1 && code <= 3) return 'Partly cloudy';
        if (code >= 45 && code <= 48) return 'Fog';
        if (code >= 51 && code <= 67) return 'Rain';
        if (code >= 71 && code <= 77) return 'Snow';
        if (code >= 80 && code <= 82) return 'Rain showers';
        if (code >= 95) return 'Thunderstorm';
        return 'Unknown';
    }
}
