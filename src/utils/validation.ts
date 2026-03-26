import { z } from 'zod';

export const locationSchema = z.object({
    location: z.string()
        .min(2, 'Location must be at least 2 characters long')
        .max(50, 'Location is too long')
        .regex(/^[0-9a-zA-Zа-яА-ЯёЁіІєЄґҐ\s',.-]+$/, 'Location can only contain letters, digits, spaces, commas, periods, hyphens, and apostrophes'),
});

export const validateLocation = (location: string): string | null => {
    const result = locationSchema.safeParse({ location: location.trim() });
    if (result.success) {
        return null;
    }
    return result.error.issues[0].message;
};
