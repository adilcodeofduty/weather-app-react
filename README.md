# Weather App

A clean and responsive weather application built with **React**, **Vite**, **Tailwind CSS**, and the **Open-Meteo API**. The app allows users to search for any city and view current weather conditions, weather highlights, and a 5-day forecast with a modern desktop-friendly UI.

## Live Demo

**Vercel:** https://your-vercel-link.vercel.app

## Screenshots

![alt text](image.png)

### Desktop View

![Weather App Desktop](./public/screenshots/weather-desktop.png)

## Features

- Search weather by city name
- Current weather information
- Real-time date and time display
- Feels like temperature
- Daily high and low temperature
- Weather condition mapping (Sunny, Cloudy, Rainy, etc.)
- Dynamic weather icons
- Weather highlights
  - Humidity
  - Wind Speed
  - Pressure
  - Visibility
  - UV Index
  - Air Quality

- 5-day weather forecast
- Responsive layout for desktop, tablet, and mobile
- Loading state while fetching data
- Error handling for invalid city names

## Tech Stack

- React
- Vite
- Tailwind CSS
- Axios
- Lucide React
- Open-Meteo Weather API
- Open-Meteo Air Quality API

## Project Structure

```text
src
├── assets
│   └── images
├── components
│   ├── layout
│   │   └── Header.jsx
│   └── weather
│       ├── CurrentWeather.jsx
│       ├── ForecastSection.jsx
│       └── WeatherHighlights.jsx
├── pages
│   └── Home.jsx
├── services
│   └── weatherApi.js
├── utils
│   ├── formatDate.js
│   ├── formatDateTime.js
│   ├── weatherCodeMap.js
│   └── weatherImages.js
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/weather-app.git
```

### 2. Navigate to the project

```bash
cd weather-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## API

This project uses the **Open-Meteo API** for weather and air quality data.

- Geocoding API
- Forecast API
- Air Quality API

## Deployment

The application is deployed on **Vercel**.

## License

This project is open source and available under the **MIT License**.
