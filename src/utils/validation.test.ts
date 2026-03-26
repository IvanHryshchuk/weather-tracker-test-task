import { validateLocation } from './validation';

describe('validateLocation', () => {
    it('should return null for valid locations', () => {
        expect(validateLocation('London')).toBeNull();
        expect(validateLocation('New York, NY')).toBeNull();
        expect(validateLocation('San Francisco')).toBeNull();
    });

    it('should return error for empty string', () => {
        expect(validateLocation('')).toBe('Location must be at least 2 characters long');
    });

    it('should return error for single character', () => {
        expect(validateLocation('A')).toBe('Location must be at least 2 characters long');
    });

    it('should return error for invalid characters', () => {
        expect(validateLocation('London123')).toBe('Location can only contain letters, spaces, commas, periods, and hyphens');
        expect(validateLocation('Paris!')).toBe('Location can only contain letters, spaces, commas, periods, and hyphens');
    });
});
