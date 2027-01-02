import { CurrentWeather } from '../features/weather/components/current-weather';
import { WeatherCard } from '../features/weather/components/weather-card';
import { CitySearch } from '../features/search/components/city-search';
import { HourlyForecast } from '../features/weather/components/hourly-forecast';
import { WeeklyForecast } from '../features/weather/components/weekly-forecast';
import { TemperatureChart } from '../features/analytics/components/temperature-chart';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground md:px-8">
      <h1 className="text-3xl font-bold text-primary md:text-4xl">WeatherPulse 2.0</h1>

      <p className="mt-4 text-base text-muted">Weather Intelligence Platform</p>

      <CitySearch />

      <div className="mt-8">
        <CurrentWeather
          city="Khmelnytskyi, Ukraine"
          temperature={18}
          description="Partly cloudy"
          feelsLike={16}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <WeatherCard title="Temperature" value="18" unit="°C" />
        <WeatherCard title="Humidity" value="65" unit="%" />
        <WeatherCard title="Wind Speed" value="12" unit="km/h" />
      </div>
      <TemperatureChart />

      <HourlyForecast />
      <WeeklyForecast />
    </main>
  );
}
