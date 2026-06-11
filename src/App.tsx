import { useState } from "react";
import axios from "axios";
import btnSearch from "./assets/icons/search.svg";
import locationIcon from "./assets/icons/location.svg";
import dropIcon from "./assets/icons/water_drop.svg";
import windIcon from "./assets/icons/wind.svg";
import { getWeatherData } from "./services/api";
import "./App.css";

const backgroundClasses: Record<string, string> = {
  Thunderstorm: "bg-thunderstorm",
  Snow: "bg-snow",
  Rain: "bg-rain",
  Drizzle: "bg-drizzle",
  Clear: "bg-clear",
  Clouds: "bg-clouds",
};

export function App() {
  const [cityNameInput, setCityNameInput] = useState("");
  const [cityName, setCityName] = useState("");
  const [temperature, setTemperature] = useState("");
  const [description, setDescription] = useState("");
  const [humidity, setHumidity] = useState("");
  const [wind, setWind] = useState("");
  const [countryFlagUrl, setCountryFlagUrl] = useState("");
  const [weatherIconUrl, setWeatherIconUrl] = useState("");
  const [weatherCondition, setWeatherCondition] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(e: React.SubmitEvent) {
    e.preventDefault();

    if (!cityNameInput.trim()) return;

    setError(null);
    try {
      const data = await getWeatherData(cityNameInput);

      setWeatherCondition(data.weather[0].main);

      setCityName(data.name.trim());
      setTemperature(parseInt(data.main.temp).toString());
      setDescription(data.weather[0].description);
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);

      const flagUrl = `https://flagsapi.com/${data.sys.country}/shiny/64.png`;
      const iconUrl = `https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png`;

      setCountryFlagUrl(flagUrl);
      setWeatherIconUrl(iconUrl);
    } catch (err) {
      console.error("Erro capturado no componente:", err);

      setCityName("");

      if (axios.isAxiosError(err) && err.response?.status === 404) {
        setError("Cidade não encontrada.");
      } else {
        setError("Ops! Algo deu errado. Tente novamente mais tarde.");
      }
    }
  }
  const currentClass = backgroundClasses[weatherCondition] || "";

  return (
    <div className={`container ${currentClass}`}>
      <div className="weather">
        <h3>Confira do clima de uma cidade:</h3>
        <form onSubmit={handleSearch}>
          <input
            type="text"
            name="city"
            id="city"
            placeholder="Digite o nome da cidade"
            value={cityNameInput}
            onChange={(e) => setCityNameInput(e.target.value)}
          />

          <button type="submit">
            <img src={btnSearch} alt="botao de busca" />
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {cityName && !error && (
          <main>
            <h2>
              <img
                className="icon"
                src={locationIcon}
                alt="icone de localização"
              />
              {cityName}
              <img
                className="flag"
                src={countryFlagUrl}
                alt="bandeira do pais"
              />
            </h2>
            <p className="temperature">{temperature} °C</p>
            <section className="description">
              <p>{description}</p>
              <img src={weatherIconUrl} alt="icone de condição do tempo" />
            </section>

            <section className="details">
              <p className="humidity">
                <img src={dropIcon} alt="icone de umidade" />
                {humidity}%
              </p>
              <p className="wind">
                <img src={windIcon} alt="icone de vento" />
                {wind}km/h
              </p>
            </section>
          </main>
        )}
      </div>
    </div>
  );
}
