// Using OpenWeather API for accurate weather conditions
const API_KEY = 'c50ac57dc2e9202ef6b67b061ae6ff14';

export interface WeatherResponse {
  name: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
}

const MAJOR_CITIES = [
  { name: 'New York', lat: 40.7128, lon: -74.006 },
  { name: 'London', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', lat: 48.8566, lon: 2.3522 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708 },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
  { name: 'Toronto', lat: 43.6532, lon: -79.3832 },
  { name: 'Mumbai', lat: 19.0760, lon: 72.8855 },
  { name: 'Bangkok', lat: 13.7563, lon: 100.5018 },
  { name: 'Barcelona', lat: 41.3851, lon: 2.1734 },
  { name: 'Amsterdam', lat: 52.3676, lon: 4.9041 },
];

async function fetchWeatherFromCoordinates(
  latitude: number,
  longitude: number,
  cityName: string
): Promise<WeatherResponse> {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`,
      { next: { revalidate: 600 } }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch weather data from OpenWeather API');
    }

    const data = await response.json();

    return {
      name: data.name || cityName,
      country: data.sys?.country || 'World',
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed),
      visibility: Math.round((data.visibility || 10000) / 1000),
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw new Error('Failed to fetch weather data');
  }
}

export async function getWeatherForCity(cityName: string): Promise<WeatherResponse> {
  // Find city in major cities list
  const city = MAJOR_CITIES.find(
    (c) => c.name.toLowerCase() === cityName.toLowerCase()
  );

  if (city) {
    return fetchWeatherFromCoordinates(city.lat, city.lon, city.name);
  }

  // Try searching by city name using OpenWeather API
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`,
      { next: { revalidate: 600 } }
    );

    if (!response.ok) {
      throw new Error(`City "${cityName}" not found`);
    }

    const data = await response.json();

    return {
      name: data.name,
      country: data.sys?.country || 'World',
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed),
      visibility: Math.round((data.visibility || 10000) / 1000),
    };
  } catch (error) {
    throw new Error(`City "${cityName}" not found. Please try another city.`);
  }
}

export async function getWeatherForMajorCities(): Promise<WeatherResponse[]> {
  try {
    const weatherPromises = MAJOR_CITIES.map((city) =>
      fetchWeatherFromCoordinates(city.lat, city.lon, city.name)
    );

    const results = await Promise.all(weatherPromises);
    return results;
  } catch (error) {
    console.error('Error fetching weather for major cities:', error);
    throw new Error('Failed to fetch weather data');
  }
}
