'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type TemperatureDataPoint = {
  time: string;
  temperature: number;
};

const temperatureData: TemperatureDataPoint[] = [
  { time: '09:00', temperature: 14 },
  { time: '10:00', temperature: 16 },
  { time: '11:00', temperature: 18 },
  { time: '12:00', temperature: 21 },
  { time: '13:00', temperature: 23 },
  { time: '14:00', temperature: 22 },
  { time: '15:00', temperature: 20 },
  { time: '16:00', temperature: 18 },
];

const temperatures = temperatureData.map((item) => item.temperature);

const maxTemperature = Math.max(...temperatures);

const minTemperature = Math.min(...temperatures);

const averageTemperature = Math.round(
  temperatures.reduce((sum, temperature) => sum + temperature, 0) / temperatures.length,
);

export function TemperatureChart() {
  return (
    <section className="mt-8 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-gray-900">Temperature Analytics</h2>
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Maximum</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{maxTemperature}°C</p>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Minimum</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{minTemperature}°C</p>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Average</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{averageTemperature}°C</p>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={temperatureData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="time" />

            <YAxis
              label={{
                value: 'Temperature (°C)',
                angle: -90,
                position: 'insideLeft',
              }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
