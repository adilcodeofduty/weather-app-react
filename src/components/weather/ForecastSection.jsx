import { getWeatherIcon, getWeatherColor } from "../../utils/weatherCodeMap";
import { formatForecastDate } from "../../utils/formatDate";

const ForecastSection = ({ weatherData }) => {
  const daily = weatherData?.weather?.daily;

  const forecast =
    daily?.time?.map((date, index) => ({
      date,
      high: Math.round(daily.temperature_2m_max[index]),
      low: Math.round(daily.temperature_2m_min[index]),
      code: daily.weather_code[index],
    })) ?? [];

  return (
    <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">5-Day Forecast</h2>
      </div>

      {/* Cards */}
      <div className=" space-y-3 gap-4  px-1 pb-1 sm:grid sm:grid-cols-2 grid-cols-1 lg:grid-cols-3 xl:grid-cols-5">
        {forecast.map((item) => {
          const Icon = getWeatherIcon(item.code);
          const color = getWeatherColor(item.code);

          return (
            <div
              key={item.date}
              className="min-w-42 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center transition hover:-translate-y-0.5 hover:shadow-md sm:min-w-0"
            >
              <p className="text-base font-semibold text-slate-700">
                {formatForecastDate(item.date)}
              </p>

              <div className="my-3 flex justify-center">
                <Icon className={`h-14 w-14 ${color}`} strokeWidth={1.8} />
              </div>

              <p className="md:text-3xl text-2xl font-bold text-slate-900">
                {item.high}°C
              </p>

              <p className="mt-2 text-xl font-medium text-slate-400">
                {item.low}°C
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ForecastSection;
