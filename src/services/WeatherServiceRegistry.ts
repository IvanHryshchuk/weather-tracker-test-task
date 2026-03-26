import { IWeatherService } from '../core/types';
import { MockWeatherService } from './MockWeatherService';
import { OpenMeteoService } from './OpenMeteoService';

export const availableServices: IWeatherService[] = [
    new OpenMeteoService(),
    new MockWeatherService(),
];

export const getService = (id: string): IWeatherService => {
    const service = availableServices.find(s => s.id === id);
    if (!service) {
        throw new Error(`Service with id ${id} not found`);
    }
    return service;
};
