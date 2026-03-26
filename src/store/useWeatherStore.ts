import { create } from 'zustand';
import { WeatherData } from '../core/types';
import { getService, availableServices } from '../services/WeatherServiceRegistry';

interface WeatherState {
    location: string;
    selectedServiceId: string;
    weatherData: WeatherData | null;
    isLoading: boolean;
    error: string | null;
    lastRequestId: number;

    setLocation: (loc: string) => Promise<void>;
    setService: (serviceId: string) => Promise<void>;
    refreshWeather: () => Promise<void>;
}

export const useWeatherStore = create<WeatherState>((set, get) => ({
    location: '',
    selectedServiceId: availableServices[0].id,
    weatherData: null,
    isLoading: false,
    error: null,
    lastRequestId: 0,

    setLocation: async (loc: string) => {
        set({ location: loc });
        await get().refreshWeather();
    },

    setService: async (serviceId: string) => {
        set({ selectedServiceId: serviceId });
        if (get().location) {
            await get().refreshWeather();
        }
    },

    refreshWeather: async () => {
        const { location, selectedServiceId, lastRequestId } = get();
        if (!location.trim()) {
            return;
        }

        const currentRequestId = lastRequestId + 1;
        set({ isLoading: true, error: null, lastRequestId: currentRequestId });

        try {
            const service = getService(selectedServiceId);
            const data = await service.getWeather(location);

            if (get().lastRequestId === currentRequestId) {
                set({ weatherData: data, isLoading: false, error: null });
            }
        } catch (err: any) {
            if (get().lastRequestId === currentRequestId) {
                set({ error: err.message || 'Failed to fetch weather', weatherData: null, isLoading: false });
            }
        }
    }
}));
