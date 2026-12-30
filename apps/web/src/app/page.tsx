import { Button } from "../components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground md:px-8">
      <h1 className="text-3xl font-bold text-primary md:text-4xl">WeatherPulse 2.0</h1>
      <Button>Explore Weather</Button>
      <p className="mt-4 text-base text-muted">Weather Intelligence Platform</p>
      
    </main>
  );
}
