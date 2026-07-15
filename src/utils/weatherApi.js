// Open-Meteo (https://open-meteo.com) is a free, no-API-key-required
// public weather API.

const CITIES = {
  'New York, USA': { lat: 40.7128, lon: -74.006, tz: 'America/New_York' },
  'Los Angeles, USA': { lat: 34.0522, lon: -118.2437, tz: 'America/Los_Angeles' },
  'London, UK': { lat: 51.5074, lon: -0.1278, tz: 'Europe/London' },
  'Tokyo, Japan': { lat: 35.6762, lon: 139.6503, tz: 'Asia/Tokyo' },
  'Sydney, Australia': { lat: -33.8688, lon: 151.2093, tz: 'Australia/Sydney' },
};

export const CITY_NAMES = Object.keys(CITIES);

/** 16-day forecast used by the dashboard. */
export async function fetchForecast(cityName) {
  const city = CITIES[cityName];
  if (!city) throw new Error(`Unknown city: ${cityName}`);

  const params = new URLSearchParams({
    latitude: city.lat,
    longitude: city.lon,
    daily: 'temperature_2m_max',
    temperature_unit: 'fahrenheit',
    timezone: city.tz,
    forecast_days: '16',
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Weather API request failed with status ${response.status}`);
  }
  const data = await response.json();

  return data.daily.time.map((dateStr, i) => ({
    date: dateStr,
    temperatureF: data.daily.temperature_2m_max[i],
  }));
}

/**
 * Single-day temperature lookup, used by the detail view so a direct link
 * (e.g. someone opening /2026-07-20 without visiting the dashboard first)
 * still has real data to show.
 */
export async function fetchTemperatureForDate(cityName, dateStr) {
  const city = CITIES[cityName];
  if (!city) throw new Error(`Unknown city: ${cityName}`);

  const params = new URLSearchParams({
    latitude: city.lat,
    longitude: city.lon,
    daily: 'temperature_2m_max',
    temperature_unit: 'fahrenheit',
    timezone: city.tz,
    start_date: dateStr,
    end_date: dateStr,
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Weather API request failed with status ${response.status}`);
  }
  const data = await response.json();

  if (!data.daily.time.length) return null;
  return {
    date: data.daily.time[0],
    temperatureF: data.daily.temperature_2m_max[0],
  };
}