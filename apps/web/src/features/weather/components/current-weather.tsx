type CurrentWeatherProps = {
  city: string;
  temperature: number;
  description: string;
  feelsLike: number;
};

export function CurrentWeather({ city, temperature, description, feelsLike }: CurrentWeatherProps) {
  return (
    <section className="rounded-2xl bg-blue-600 p-6 text-white shadow-md">
      <p className="text-sm text-blue-100">{city}</p>

      <h2 className="mt-3 text-5xl font-bold">{temperature}°C</h2>

      <p className="mt-2 text-lg">{description}</p>

      <p className="mt-4 text-sm text-blue-100">Feels like {feelsLike}°C</p>
    </section>
  );
}
