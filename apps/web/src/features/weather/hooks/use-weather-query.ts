import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '../../../lib/query-keys';

type CurrentWeatherResponse = {
  city: string;
  temperature: number;
  description: string;
  feelsLike: number;
};

const mockWeather: Record<string, CurrentWeatherResponse> = {
  khmelnytskyi: {
    city: 'Khmelnytskyi, Ukraine',
    temperature: 18,
    description: 'Partly cloudy',
    feelsLike: 16,
  },
  kyiv: {
    city: 'Kyiv, Ukraine',
    temperature: 21,
    description: 'Sunny',
    feelsLike: 20,
  },
  lviv: {
    city: 'Lviv, Ukraine',
    temperature: 45,
    description: 'Cloudy',
    feelsLike: 14,
  },
};

async function getMockWeather(city: string): Promise<CurrentWeatherResponse> {
  // Імітуємо затримку відповіді сервера
  await new Promise((resolve) => setTimeout(resolve, 800));

  const weather = mockWeather[city.trim().toLowerCase()];

  if (!weather) {
    throw new Error(`Weather data for "${city}" not found.`);
  }

  return weather;
}

export function useWeatherQuery(city: string) {
  return useQuery({
    queryKey: queryKeys.weather.current(city),
    queryFn: () => getMockWeather(city),
    enabled: Boolean(city.trim()),
  });
}
