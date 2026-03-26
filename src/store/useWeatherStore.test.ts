import { useWeatherStore } from './useWeatherStore';
import { getService, availableServices } from '../services/WeatherServiceRegistry';

jest.mock('../services/WeatherServiceRegistry', () => ({
    getService: jest.fn(),
    availableServices: [{ id: 'mock', name: 'Mock Service' }, { id: 'open-meteo', name: 'Open API' }]
}));

const mockService = {
    id: 'mock',
    name: 'Mock Service',
    getWeather: jest.fn().mockResolvedValue({
        temperature: 20,
        condition: 'Sunny',
        locationName: 'TestCity',
        isDay: true
    })
};

const mockOpenMeteo = {
    id: 'open-meteo',
    name: 'Open API',
    getWeather: jest.fn().mockResolvedValue({
        temperature: 15,
        condition: 'Rainy',
        locationName: 'TestCity',
        isDay: false
    })
};

(getService as jest.Mock).mockImplementation((id) => {
    return id === 'mock' ? mockService : mockOpenMeteo;
});

describe('useWeatherStore', () => {
    beforeEach(() => {
        useWeatherStore.setState({
            location: '',
            selectedServiceId: 'mock',
            weatherData: null,
            isLoading: false,
            error: null
        });
        jest.clearAllMocks();
    });

    test('should update location and fetch weather', async () => {
        await useWeatherStore.getState().setLocation('London');

        expect(useWeatherStore.getState().location).toBe('London');
        expect(mockService.getWeather).toHaveBeenCalledWith('London');
        expect(useWeatherStore.getState().weatherData?.temperature).toBe(20);
    });

    test('should refresh weather when changing service if location exists', async () => {
        useWeatherStore.setState({ location: 'Berlin' });

        await useWeatherStore.getState().setService('open-meteo');

        expect(useWeatherStore.getState().selectedServiceId).toBe('open-meteo');
        expect(mockOpenMeteo.getWeather).toHaveBeenCalledWith('Berlin');
        expect(useWeatherStore.getState().weatherData?.temperature).toBe(15);
    });

    test('should NOT refresh weather when changing service if location is empty', async () => {
        useWeatherStore.setState({ location: '' });

        await useWeatherStore.getState().setService('open-meteo');

        expect(mockOpenMeteo.getWeather).not.toHaveBeenCalled();
    });

    test('should handle service errors', async () => {
        mockService.getWeather.mockRejectedValueOnce(new Error('API Failure'));

        await useWeatherStore.getState().setLocation('London');

        expect(useWeatherStore.getState().error).toBe('API Failure');
        expect(useWeatherStore.getState().weatherData).toBeNull();
        expect(useWeatherStore.getState().isLoading).toBe(false);
    });
});
