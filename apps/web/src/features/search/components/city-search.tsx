'use client';

import { useState, useEffect } from 'react';
import { useDebounce } from '../../../hooks/use-debounce';

export function CitySearch() {
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const debouncedCity = useDebounce(city, 500);

  useEffect(() => {
    if (debouncedCity.trim().length >= 2) {
      console.log('Debounced city:', debouncedCity);
    }
  }, [debouncedCity]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError('Please enter a city name.');
      return;
    }

    if (trimmedCity.length < 2) {
      setError('City name must contain at least 2 characters.');
      return;
    }

    setError('');
    console.log('Searching for:', trimmedCity);
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-2xl gap-2">
      <div className="flex-1">
        <input
          type="text"
          value={city}
          onChange={(event) => {
            setCity(event.target.value);
            setError('');
          }}
          placeholder="Enter city name..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
        />

        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>

      <button type="submit" className="rounded-lg bg-blue-600 px-5 py-3 text-white">
        Search
      </button>
    </form>
  );
}
