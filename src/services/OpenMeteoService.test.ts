import axios from 'axios';
import { OpenMeteoService } from './OpenMeteoService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('OpenMeteoService', () => {
    let service: OpenMeteoService;

    beforeEach(() => {
        service = new OpenMeteoService();
        jest.clearAllMocks();
    });

    test('should map data correctly from Open-Meteo response', async () => {
        // Mock geocoding
        mockedAxios.get.mockResolvedValueOnce({
            data: {
                results: [{
                    name: 'London',
                    country: 'United Kingdom',
                    latitude: 51.5085,
                    longitude: -0.1257
                }]
            }
        });

        // Mock weather
        mockedAxios.get.mockResolvedValueOnce({
            data: {
                current_weather: {
                    temperature: 15.5,
                    weathercode: 1, // Partly cloudy
                    is_day: 1
                }
            }
        });

        const weather = await service.getWeather('London');

        expect(weather).toEqual({
            temperature: 15.5,
            condition: 'Partly cloudy',
            locationName: 'London, United Kingdom',
            isDay: true
        });
    });

    test('should throw error when location not found', async () => {
        mockedAxios.get.mockResolvedValueOnce({
            data: {}
        });

        await expect(service.getWeather('UnknownCity')).rejects.toThrow('Location not found');
    });

    test('should handle missing country in formatting', async () => {
        mockedAxios.get.mockResolvedValueOnce({
            data: {
                results: [{
                    name: 'MysteryPlace',
                    latitude: 0,
                    longitude: 0
                }]
            }
        });

        mockedAxios.get.mockResolvedValueOnce({
            data: {
                current_weather: {
                    temperature: 10,
                    weathercode: 0,
                    is_day: 0
                }
            }
        });

        const weather = await service.getWeather('MysteryPlace');
        expect(weather.locationName).toBe('MysteryPlace');
    });

    test('should map WMO codes correctly', async () => {
        // Clear Sky
        mockedAxios.get.mockResolvedValueOnce({ data: { results: [{ name: 'A', latitude: 0, longitude: 0 }] } });
        mockedAxios.get.mockResolvedValueOnce({ data: { current_weather: { temperature: 0, weathercode: 0, is_day: 1 } } });
        expect((await service.getWeather('A')).condition).toBe('Clear sky');

        // Fog
        mockedAxios.get.mockResolvedValueOnce({ data: { results: [{ name: 'A', latitude: 0, longitude: 0 }] } });
        mockedAxios.get.mockResolvedValueOnce({ data: { current_weather: { temperature: 0, weathercode: 45, is_day: 1 } } });
        expect((await service.getWeather('A')).condition).toBe('Fog');

        // Thunderstorm
        mockedAxios.get.mockResolvedValueOnce({ data: { results: [{ name: 'A', latitude: 0, longitude: 0 }] } });
        mockedAxios.get.mockResolvedValueOnce({ data: { current_weather: { temperature: 0, weathercode: 95, is_day: 1 } } });
        expect((await service.getWeather('A')).condition).toBe('Thunderstorm');
    });
});
