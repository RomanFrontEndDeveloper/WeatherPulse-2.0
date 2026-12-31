type WeatherCardProps = {
  title: string;
  value: string;
  unit: string;
};

export function WeatherCard({ title, value, unit }: WeatherCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>

      <p className="mt-2 text-2xl font-bold text-gray-900">
        {value} <span className="text-base">{unit}</span>
      </p>
    </div>
  );
}
