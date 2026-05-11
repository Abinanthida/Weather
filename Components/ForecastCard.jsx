function ForecastCard({ day, temp, icon }) {

  return (

    <div className="forecast-card">

      <h3>{day}</h3>

      <span className="forecast-icon">
        {icon}
      </span>

      <p>{temp}</p>

    </div>

  );
}

export default ForecastCard;