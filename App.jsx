import { useState } from "react";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import ForecastCard from "./Components/ForecastCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  async function getWeather() {
    setError("");
    if (city.trim() === "") {
      setError("Please enter a city name.");
      return;
    }

    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    if (!apiKey) {
      setError("Add a valid OpenWeather API key in a .env file as VITE_OPENWEATHER_API_KEY or replace the placeholder in App.jsx before searching.");
      return;
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();
    if (!response.ok) {
      setWeather(null);
      setError(data.message || "Unable to retrieve weather. Check the city name and API key.");
      return;
    }

    setWeather(data);
  }

  return (
    <div className="app">
      <div className="overlay"></div>

      <div className="dashboard">
        <h1 className="main-title">☁️ SkyCast Dashboard</h1>
        <p className="subtitle">Futuristic 3D Weather Experience</p>

        <SearchBar city={city} setCity={setCity} getWeather={getWeather} />

        {error && (
          <p className="error-message">{error}</p>
        )}

        {weather && weather.main && (
          <>
            <WeatherCard weather={weather} />

            <div className="forecast-grid">
              <ForecastCard day="Mon" temp="30°C" icon="☀️" />
              <ForecastCard day="Tue" temp="28°C" icon="🌧️" />
              <ForecastCard day="Wed" temp="31°C" icon="☁️" />
              <ForecastCard day="Thu" temp="29°C" icon="⚡" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
