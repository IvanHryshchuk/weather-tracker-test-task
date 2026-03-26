import { create } from 'zustand';
import { WeatherData } from '../core/types';
import { getService, availableServices } from '../services/WeatherServiceRegistry';

interface WeatherState {
    location: string;
    selectedServiceId: string;
    weatherData: WeatherData | null;
    isLoading: boolean;
    error: string | null;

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
        const { location, selectedServiceId } = get();
        if (!location.trim()) {
            return;
        }

        set({ isLoading: true, error: null });
        try {
            const service = getService(selectedServiceId);
            const data = await service.getWeather(location);
            set({ weatherData: data, isLoading: false, error: null });
        } catch (err: any) {
            set({ error: err.message || 'Failed to fetch weather', weatherData: null, isLoading: false });
        }
    }
}));
