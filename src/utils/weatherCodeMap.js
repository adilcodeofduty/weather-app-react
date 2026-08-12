import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
} from "lucide-react";

export const getWeatherIcon = (code) => {
  if (code === 0) return Sun;
  if ([1, 2].includes(code)) return CloudSun;
  if (code === 3) return Cloud;

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return CloudRain;
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return CloudSnow;
  }

  if ([95, 96, 99].includes(code)) {
    return CloudLightning;
  }

  return CloudFog;
};

export const getWeatherColor = (code) => {
  if (code === 0) return "text-yellow-500";
  if ([1, 2].includes(code)) return "text-amber-500";
  if (code === 3) return "text-slate-400";

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return "text-blue-500";
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return "text-cyan-500";
  }

  if ([95, 96, 99].includes(code)) {
    return "text-purple-500";
  }

  return "text-slate-500";
};
