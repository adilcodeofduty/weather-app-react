import { useEffect, useState } from "react";
import { getWeatherByCity } from "../services/weatherApi";
import Header from "../components/layout/Header";
import CurrentWeather from "../components/weather/CurrentWeather";
import ForecastSection from "../components/weather/ForecastSection";
import WeatherHighlights from "../components/weather/WeatherHighlights";

const Home = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getWeatherByCity("Ahmedabad");
        setWeatherData(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      // Cleanup
    };
  }, []);

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeatherByCity(city);
      setWeatherData(data);
      setLoading(false);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="space-y-6">
      <Header onSearch={handleSearch} error={error} loading={loading} />
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-4  font-medium text-slate-600">
            Fetching weather data...
          </p>
        </div>
      ) : weatherData ? (
        <>
          <CurrentWeather weatherData={weatherData} />
          <WeatherHighlights weatherData={weatherData} />
          <ForecastSection weatherData={weatherData} />
        </>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-500">
          Search for a city to view weather information.
        </div>
      )}
    </div>
  );
};

export default Home;
