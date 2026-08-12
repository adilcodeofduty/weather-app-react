import { MapPin, ArrowUp, ArrowDown } from "lucide-react";
import { getWeatherImage } from "../../utils/weatherImages";
import { formatDateTime } from "../../utils/formatDateTime";
import { useEffect, useState } from "react";
import { getWeatherCondition } from "../../utils/weatherCondition";

const CurrentWeather = ({ weatherData }) => {
  const [dateTime, setDateTime] = useState(formatDateTime());

  const weatherCode = weatherData?.weather?.current?.weather_code;
  const weatherImage = getWeatherImage(weatherCode);

  const weatherCondition = weatherData?.weather?.current?.weather_code;
  const condition = getWeatherCondition(weatherCondition);

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(formatDateTime());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full px-6 py-6 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Location */}
        <div className="mb-2 flex items-center gap-2">
          <MapPin strokeWidth={3} className="h-5 w-5 text-slate-900" />
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {weatherData?.location.name}, {weatherData?.location.country}
          </h2>
        </div>

        {/* Date & Time */}
        <p className="mb-4 text-base font-medium text-slate-500">{dateTime}</p>

        {/* Weather Icon + Temperature */}
        <div className="flex flex-col items-center justify-center  sm:flex-row md:gap-4 gap-2">
          <img
            src={weatherImage}
            alt="Weather Icon"
            className="h-20 w-20 sm:h-22 sm:w-22 lg:h-25 lg:w-25 object-contain"
          />

          <h1 className="text-4xl font-bold leading-none  text-slate-800 sm:text-5xl lg:text-8xl">
            {weatherData?.weather.current.temperature_2m}
            <span className="text-slate-800 lg:text-6xl text-4xl align-super">
              °C
            </span>
          </h1>
        </div>

        {/* Condition */}
        <h3 className="mb-2 md:text-2xl text-xl font-bold text-slate-900 ">
          {condition}
        </h3>

        {/* Feels Like */}
        <p className="mb-6 font-medium text-slate-500">
          Feels like {weatherData?.weather.current.apparent_temperature}°C
        </p>

        {/* High / Low */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <ArrowUp className="h-5 w-5 text-red-500" />
            <span className="text-xl font-bold text-slate-900">
              {weatherData?.weather.daily.temperature_2m_max[0]}°C
            </span>
          </div>
          <div className="h-6 w-px bg-slate-300" />
          <div className="flex items-center gap-2">
            <ArrowDown className="h-5 w-5 text-blue-500" />
            <span className="text-xl font-bold text-slate-900">
              {weatherData?.weather.daily.temperature_2m_min[0]}°C
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentWeather;
