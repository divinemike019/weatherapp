'use client';

import { useEffect, useState } from 'react';
import { Suspense } from 'react';
import { Cloud } from 'lucide-react';
import { WeatherCard } from '@/components/weather-card';
import { SearchBar } from '@/components/search-bar';
import { getWeatherForMajorCities, getWeatherForCity, WeatherResponse } from '@/lib/weather-service';

function LoadingCard() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-md border border-blue-100 dark:border-blue-800 animate-pulse">
      <div className="h-24 bg-blue-100 dark:bg-blue-900 rounded mb-4" />
      <div className="h-4 bg-blue-100 dark:bg-blue-900 rounded mb-2 w-3/4" />
      <div className="h-4 bg-blue-100 dark:bg-blue-900 rounded w-1/2" />
    </div>
  );
}

export default function Page() {
  const [weatherData, setWeatherData] = useState<WeatherResponse[]>([]);
  const [searchResults, setSearchResults] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInitialWeather = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getWeatherForMajorCities();
        setWeatherData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load weather data');
        console.error('Error loading weather:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialWeather();
  }, []);

  const handleSearch = async (city: string) => {
    try {
      setIsSearching(true);
      setError(null);
      const result = await getWeatherForCity(city);
      setSearchResults(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'City not found');
      setSearchResults(null);
    } finally {
      setIsSearching(false);
    }
  };

  const handleClearSearch = () => {
    setSearchResults(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="border-b border-blue-100 dark:border-blue-900 bg-white dark:bg-slate-800 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Cloud className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">WeatherHub</h1>
                <p className="text-xs sm:text-sm text-muted-foreground">Global weather conditions</p>
              </div>
            </div>
            <SearchBar onSearch={handleSearch} isLoading={isSearching} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-700 dark:text-red-200">{error}</p>
          </div>
        )}

        {/* Search Results */}
        {searchResults && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Search Result</h2>
              <button
                onClick={handleClearSearch}
                className="text-sm px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Clear Search
              </button>
            </div>
            <WeatherCard weather={searchResults} />
          </div>
        )}

        {/* Major Cities Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">
            {searchResults ? 'Other Major Cities' : 'Major Cities Worldwide'}
          </h2>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <LoadingCard key={i} />
              ))}
            </div>
          ) : weatherData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {weatherData.map((weather) => (
                <WeatherCard key={weather.name} weather={weather} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No weather data available</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
