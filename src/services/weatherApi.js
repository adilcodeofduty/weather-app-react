import axios from "axios";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";
const AIR_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

export const getWeatherByCity = async (city) => {
  // 1. Get latitude & longitude
  const geoRes = await axios.get(GEO_URL, {
    params: {
      name: city,
      count: 1,
    },
  });

  const location = geoRes.data.results?.[0];

  if (!location) {
    throw new Error("Location not found");
  }

  // 2. Get weather data
  const weatherRes = await axios.get(WEATHER_URL, {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,

      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "weather_code",
        "surface_pressure",
        "wind_speed_10m",
        "visibility",
      ],
      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "uv_index_max",
      ],
      timezone: "auto",
      forecast_days: 5,
    },
  });
  const airRes = await axios.get(AIR_URL, {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      current: "us_aqi",
      timezone: "auto",
    },
  });
  return {
    location,
    weather: weatherRes.data,
    air: airRes.data,
  };
};
