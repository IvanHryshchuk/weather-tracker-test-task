import { MockWeatherService } from './MockWeatherService';

describe('MockWeatherService', () => {
    const service = new MockWeatherService();

    it('should have correct id and name', () => {
        expect(service.id).toBe('mock');
        expect(service.name).toBe('Mock Service');
    });

    it('should return valid mock data for normal location', async () => {
        const data = await service.getWeather('London');
        expect(data.locationName).toBe('London (Mock)');
        expect(data.temperature).toBeDefined();
        expect(data.condition).toContain('Mock');
        expect(data.isDay).toBe(false);
    });

    it('should throw an error if location is "error"', async () => {
        await expect(service.getWeather('error')).rejects.toThrow('Simulated error from mock service');
    });
});
