type WeeklyForecastItem = {
  day: string;
  condition: string;
  maxTemperature: number;
  minTemperature: number;
};

const weeklyData: WeeklyForecastItem[] = [
  { day: 'Monday', condition: '☀️', maxTemperature: 21, minTemperature: 14 },
  { day: 'Tuesday', condition: '🌤️', maxTemperature: 23, minTemperature: 15 },
  { day: 'Wednesday', condition: '☁️', maxTemperature: 19, minTemperature: 12 },
  { day: 'Thursday', condition: '🌧️', maxTemperature: 17, minTemperature: 11 },
  { day: 'Friday', condition: '☀️', maxTemperature: 22, minTemperature: 13 },
  { day: 'Saturday', condition: '🌤️', maxTemperature: 24, minTemperature: 16 },
  { day: 'Sunday', condition: '☁️', maxTemperature: 20, minTemperature: 14 },
];

export function WeeklyForecast() {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        7-Day Forecast
      </h2>

      <div className="space-y-3">
        {weeklyData.map((item) => (
          <div
            key={item.day}
            className="grid grid-cols-4 items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <p className="font-medium text-gray-700">{item.day}</p>

            <p className="text-2xl">{item.condition}</p>

            <p className="text-right font-bold text-gray-900">
              {item.maxTemperature}°C
            </p>

            <p className="text-right text-gray-500">
              {item.minTemperature}°C
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}