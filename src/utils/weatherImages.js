import sun from "../assets/images/weather/sun.svg";
import cloudSun from "../assets/images/weather/cloud-sun.svg";
import cloud from "../assets/images/weather/cloud.svg";
import rain from "../assets/images/weather/rain.svg";
import storm from "../assets/images/weather/storm.svg";
import snow from "../assets/images/weather/snow.svg";
import fog from "../assets/images/weather/fog.svg";

export const getWeatherImage = (code) => {
  if (code === 0) return sun; // Clear sky
  if ([1, 2].includes(code)) return cloudSun; // Partly cloudy
  if (code === 3) return cloud; // Overcast

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return rain;
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return snow;
  }

  if ([95, 96, 99].includes(code)) {
    return storm;
  }

  return fog;
};
