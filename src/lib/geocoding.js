const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCity(cityName) {
  const params = new URLSearchParams({
    name: cityName,
    count: 5,
    language: 'pt',
    format: 'json'
  });

  const response = await fetch(`${GEOCODING_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  return data.results || [];
}

