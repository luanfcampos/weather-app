const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export async function fetchWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    current: "temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m",
    hourly: "temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
    timezone: "auto",
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}

export function getWeatherDescription(code) {
  // Simplified weather code mapping based on WMO codes
  // For a full list, refer to: https://www.open-meteo.com/en/docs
  switch (code) {
    case 0: return "Céu limpo";
    case 1: return "Principalmente limpo";
    case 2: return "Parcialmente nublado";
    case 3: return "Nublado";
    case 45: return "Nevoeiro";
    case 48: return "Nevoeiro de deposição de geada";
    case 51: return "Chuvisco leve";
    case 53: return "Chuvisco moderado";
    case 55: return "Chuvisco denso";
    case 56: return "Chuvisco congelante leve";
    case 57: return "Chuvisco congelante denso";
    case 61: return "Chuva leve";
    case 63: return "Chuva moderada";
    case 65: return "Chuva forte";
    case 66: return "Chuva congelante leve";
    case 67: return "Chuva congelante forte";
    case 71: return "Queda de neve leve";
    case 73: return "Queda de neve moderada";
    case 75: return "Queda de neve forte";
    case 77: return "Grãos de neve";
    case 80: return "Pancadas de chuva leves";
    case 81: return "Pancadas de chuva moderadas";
    case 82: return "Pancadas de chuva violentas";
    case 85: return "Pancadas de neve leves";
    case 86: return "Pancadas de neve fortes";
    case 95: return "Trovoada leve ou moderada";
    case 96: return "Trovoada com granizo leve";
    case 99: return "Trovoada com granizo forte";
    default: return "Desconhecido";
  }
}


