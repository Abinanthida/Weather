function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <div className="weather-top">
        <h2>{weather.name}</h2>
        <span className="weather-icon">☁️</span>
      </div>

      <h1 className="temp">{Math.round(weather.main.temp)}°C</h1>
      <p className="condition">{weather.weather[0].main}</p>

      <div className="details">
        <div className="detail-box">
          <h3>💧 Humidity</h3>
          <p>{weather.main.humidity}%</p>
        </div>

        <div className="detail-box">
          <h3>🌬️ Wind</h3>
          <p>{weather.wind.speed} km/h</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
