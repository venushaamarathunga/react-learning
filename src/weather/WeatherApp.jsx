import { useState } from "react";
import { FaSearch, FaWind } from "react-icons/fa";
import { MdWaterDrop } from "react-icons/md";
import contrast from "../assets/contrast.png";
import "./WeatherApp.css";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  // `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  // `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const handleFetch = async () => {
    if (!city) return;

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const res = await fetch(apiUrl);
      const data = await res.json();
      console.log(data);
      setData(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <div className="weatherContainer">
      <h1>Weather App</h1>
      <div className="searchContainer">
        <input type="text" name="city" id="city" placeholder="City" className="searchInput" value={city} onChange={(e) => setCity(e.target.value)} />
        <button className="searchButton" onClick={handleFetch}>
          <FaSearch />
        </button>
      </div>
      <img src={data?.weather?.[0]?.icon ? `https://openweathermap.org/img/wn/${data.weather[0].icon}.png` : contrast} alt="weather icon" className="imgIcon" />
      <p className="tempreture">{data?.main?.temp ? Math.round(data.main.temp) : "--"}°C</p>
      <p className="city">{data?.name}</p>
      <div className="infoContainer">
        <div className="infoSubContainer">
          <MdWaterDrop className="infoIcon" />
          <div>
            <p>{data?.main?.humidity ? data.main.humidity : "--"}%</p>
            <p>Humidity</p>
          </div>
        </div>
        <div className="infoSubContainer">
          <FaWind className="infoIcon" />
          <div>
            <p>{data?.wind?.speed ? data.wind.speed : "--"} m/s</p>
            <p>Wind Speed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherApp;
