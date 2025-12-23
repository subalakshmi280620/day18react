import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
      );
      setData(res.data);
      setError("");
    } catch {
      setError("City not found");
    }
  };

  return (
    <div>
      <input onChange={e => setCity(e.target.value)} />
      <button onClick={getWeather}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {data && <h3>{data.name} : {data.main.temp}°C</h3>}
    </div>
  );
}

export default Weather;
