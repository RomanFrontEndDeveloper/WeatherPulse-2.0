'use client';

import { useWeatherQuery } from '../hooks/use-weather-query';

type CurrentWeatherProps = {
  city: string;
};

export function CurrentWeather({ city }: CurrentWeatherProps) {
  const { data, isPending, isError, error } = useWeatherQuery(city);

  if (isPending) {
    return (
      <section className="rounded-2xl bg-blue-600 p-6 text-white shadow-md">
        <p>Loading weather for {city}...</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="rounded-2xl bg-red-600 p-6 text-white shadow-md">
        <p>Failed to load weather.</p>
        <p className="mt-2 text-sm">{error.message}</p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl bg-blue-600 p-6 text-white shadow-md">
      <p className="text-sm text-blue-100">{data.city}</p>

      <h2 className="mt-3 text-5xl font-bold">{data.temperature}°C</h2>

      <p className="mt-2 text-lg">{data.description}</p>

      <p className="mt-4 text-sm text-blue-100">
        Feels like {data.feelsLike}°C
      </p>
    </section>
  );
}