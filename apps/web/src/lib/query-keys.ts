export const queryKeys = {
  weather: {
    all: ['weather'] as const,
    current: (city: string) => ['weather', 'current', city] as const,
    forecast: (city: string) => ['weather', 'forecast', city] as const,
  },
};
