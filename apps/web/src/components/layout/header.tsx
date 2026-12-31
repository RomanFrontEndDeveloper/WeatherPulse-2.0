export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <h1 className="text-xl font-bold text-blue-600">
          WeatherPulse
        </h1>

        <nav className="flex gap-6 text-sm text-gray-600">
          <a href="/">Home</a>
          <a href="/forecast">Forecast</a>
        </nav>
      </div>
    </header>
  );
}