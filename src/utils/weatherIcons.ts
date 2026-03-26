export const getWeatherIcon = (condition: string): string => {
    const c = condition.toLowerCase();
    if (c.includes('clear')) return '☀️';
    if (c.includes('cloudy')) return '⛅';
    if (c.includes('fog')) return '🌫️';
    if (c.includes('rain')) return '🌧️';
    if (c.includes('snow')) return '❄️';
    if (c.includes('storm')) return '⛈️';
    return '🌡️';
};
