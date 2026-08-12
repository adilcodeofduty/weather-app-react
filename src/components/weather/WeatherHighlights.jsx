import { Droplets, Wind, Gauge, Eye, Sun, Leaf } from "lucide-react";

const WeatherHighlights = ({ weatherData }) => {
  const uv = weatherData?.weather?.daily?.uv_index_max?.[0] ?? 0;
  const aqi = weatherData?.air?.current?.us_aqi ?? 0;

  const highlights = [
    {
      title: "Humidity",
      value: `${weatherData?.weather?.current?.relative_humidity_2m ?? "--"}%`,
      icon: Droplets,
      color: "text-blue-500",
    },
    {
      title: "Wind Speed",
      value: `${weatherData?.weather?.current?.wind_speed_10m ?? "--"} km/h`,
      icon: Wind,
      color: "text-blue-600",
    },
    {
      title: "Pressure",
      value: `${weatherData?.weather?.current?.surface_pressure ?? "--"} hPa`,
      icon: Gauge,
      color: "text-orange-500",
    },
    {
      title: "Visibility",
      value: `${weatherData?.weather?.current?.visibility ?? "--"} km`,
      icon: Eye,
      color: "text-blue-600",
    },
    {
      title: "UV Index",
      value: uv,
      subtitle:
        uv <= 2
          ? "Low"
          : uv <= 5
            ? "Moderate"
            : uv <= 7
              ? "High"
              : uv <= 10
                ? "Very High"
                : "Extreme",
      icon: Sun,
      color: "text-amber-500",
      subtitleColor:
        uv <= 2
          ? "text-green-600"
          : uv <= 5
            ? "text-yellow-500"
            : uv <= 7
              ? "text-orange-500"
              : "text-red-500",
    },
    {
      title: "Air Quality",
      value: aqi,
      subtitle:
        aqi <= 50
          ? "Good"
          : aqi <= 100
            ? "Moderate"
            : aqi <= 150
              ? "Unhealthy for Sensitive Groups"
              : aqi <= 200
                ? "Unhealthy"
                : aqi <= 300
                  ? "Very Unhealthy"
                  : "Hazardous",
      icon: Leaf,
      color: "text-green-600",
      subtitleColor:
        aqi <= 50
          ? "text-green-600"
          : aqi <= 100
            ? "text-yellow-500"
            : aqi <= 150
              ? "text-orange-500"
              : aqi <= 200
                ? "text-red-500"
                : aqi <= 300
                  ? "text-purple-600"
                  : "text-red-700",
    },
  ];

  return (
    <section>
      <div className="grid grid-cols-2 md:gap-4 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white py-5 px-3  shadow-sm transition hover:-translate-y-0.5 hover:shadow-md flex"
            >
              <div className="flex items-center md:gap-4 gap-2">
                <Icon
                  className={`md:h-8 md:w-8 h-6 w-6 ${item.color}`}
                  strokeWidth={2}
                />
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>
                  <p className="mt-1 md:text-xl text-base font-bold text-slate-900">
                    {item.value}
                  </p>

                  {item.subtitle && (
                    <p
                      className={`mt-1 text-sm font-semibold ${item.subtitleColor}`}
                    >
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WeatherHighlights;
