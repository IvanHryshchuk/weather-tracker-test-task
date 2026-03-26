import { getService, availableServices } from './WeatherServiceRegistry';

describe('WeatherServiceRegistry', () => {
    test('availableServices is not empty', () => {
        expect(availableServices.length).toBeGreaterThan(0);
    });

    test('getService returns correct service by id', () => {
        const first = availableServices[0];
        const service = getService(first.id);
        expect(service.id).toBe(first.id);
        expect(service.name).toBe(first.name);
    });

    test('getService throws on unknown id', () => {
        expect(() => getService('invalid-id')).toThrow('Service with id invalid-id not found');
    });
});
