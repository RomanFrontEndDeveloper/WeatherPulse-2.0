type HourlyForecastItem = {
  time: string;
  temperature: number;
  condition: string;
};

const hourlyData: HourlyForecastItem[] = [
  { time: '12:00', temperature: 18, condition: '☀️' },
  { time: '13:00', temperature: 20, condition: '🌤️' },
  { time: '14:00', temperature: 21, condition: '☀️' },
  { time: '15:00', temperature: 19, condition: '🌤️' },
  { time: '16:00', temperature: 17, condition: '☁️' },
  { time: '17:00', temperature: 16, condition: '☁️' },
];

export function HourlyForecast() {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-xl font-bold text-gray-900">Hourly Forecast</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {hourlyData.map((item) => (
          <div
            key={item.time}
            className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.time}</p>

            <p className="my-3 text-2xl">{item.condition}</p>

            <p className="text-xl font-bold text-gray-900">{item.temperature}°C</p>
          </div>
        ))}
      </div>
    </section>
  );
}
