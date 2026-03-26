export interface WeatherData {
    temperature: number;
    condition: string;
    locationName: string;
    isDay: boolean;
}

export interface IWeatherService {
    id: string;
    name: string;
    getWeather(location: string): Promise<WeatherData>;
}
