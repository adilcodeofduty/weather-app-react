export const getWeatherCondition = (code) => {
  if (code === 0) return "Sunny";
  if ([1].includes(code)) return "Mainly Clear";
  if ([2].includes(code)) return "Partly Cloudy";
  if ([3].includes(code)) return "Cloudy";
  if ([45, 48].includes(code)) return "Foggy";

  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return "Rainy";
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return "Snowy";
  }

  if ([95, 96, 99].includes(code)) {
    return "Thunderstorm";
  }

  return "Unknown";
};
