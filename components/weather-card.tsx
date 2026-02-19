'use client';

import { Cloud, CloudRain, Sun, Wind, Droplets, Eye } from 'lucide-react';

interface WeatherData {
  name: string;
  country: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  feelsLike: number;
}

export function WeatherCard({ weather }: { weather: WeatherData }) {
  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) {
      return <CloudRain className="w-16 h-16 text-primary" />;
    }
    if (lowerCondition.includes('cloud') || lowerCondition.includes('overcast')) {
      return <Cloud className="w-16 h-16 text-primary" />;
    }
    return <Sun className="w-16 h-16 text-primary" />;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-md border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground">{weather.name}</h3>
          <p className="text-sm text-muted-foreground">{weather.country}</p>
        </div>
        {getWeatherIcon(weather.condition)}
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-primary">{Math.round(weather.temperature)}°</span>
          <span className="text-sm text-muted-foreground">C</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">{weather.condition}</p>
        <p className="text-xs text-muted-foreground">Feels like {Math.round(weather.feelsLike)}°C</p>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-blue-100 dark:border-blue-800">
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <Droplets className="w-5 h-5 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground mb-1">Humidity</p>
          <p className="text-sm font-semibold text-foreground">{weather.humidity}%</p>
        </div>
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <Wind className="w-5 h-5 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground mb-1">Wind</p>
          <p className="text-sm font-semibold text-foreground">{weather.windSpeed} km/h</p>
        </div>
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <Eye className="w-5 h-5 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground mb-1">Visibility</p>
          <p className="text-sm font-semibold text-foreground">{weather.visibility} km</p>
        </div>
      </div>
    </div>
  );
}
