import axios from "axios";

const api = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

export const getWeatherData = async (city: string) => {
  const response = await api.get("/weather", {
    params: {
      q: city,
      units: "metric",
      appid: import.meta.env.VITE_API_KEY,
      lang: "pt_br",
    },
  });

  return response.data;
};
