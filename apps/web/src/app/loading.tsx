import { WeatherSkeleton } from '../features/weather/components/weather-skeleton';

export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <WeatherSkeleton />
    </main>
  );
}
