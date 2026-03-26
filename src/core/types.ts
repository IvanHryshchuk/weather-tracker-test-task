export type WeatherThemeType = 'day-night' | 'mock-purple';

export interface WeatherData {
    temperature: number;
    condition: string;
    locationName: string;
    isDay: boolean;
}

export interface IWeatherService {
    id: string;
    name: string;
    themeType: WeatherThemeType;
    getWeather(location: string): Promise<WeatherData>;
}
