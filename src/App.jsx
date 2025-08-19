import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import { fetchWeather } from './lib/weatherApi';
import { searchCity } from './lib/geocoding';
import LogoImage from './assets/logo.png'
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (cityName, lat, lon) => {
    setLoading(true);
    setError('');
    
    try {
      let latitude = lat;
      let longitude = lon;
      let locationName = location;

      if (cityName) {
        // Buscar coordenadas da cidade
        const cities = await searchCity(cityName);
        if (cities.length === 0) {
          throw new Error('Cidade não encontrada');
        }
        
        const city = cities[0];
        latitude = city.latitude;
        longitude = city.longitude;
        locationName = `${city.name}, ${city.country}`;
      } else if (lat && lon) {
        locationName = 'Sua localização';
      }

      // Buscar dados do tempo
      const weatherData = await fetchWeather(latitude, longitude);
      setWeather(weatherData);
      setLocation(locationName);
    } catch (err) {
      setError(err.message || 'Erro ao buscar dados do tempo');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className='flex justify-center items-center gap-4 mb-5'>
            <img src={LogoImage} alt="" className='h-14'/>
            <h1 className="text-4xl font-bold text-gray-800">
              Previsão do Tempo
            </h1>
          </div>
          
          <p className="text-gray-600">
            Consulte a previsão do tempo para qualquer cidade
          </p>
        </div>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p className="font-medium">Erro:</p>
            <p>{error}</p>
          </div>
        )}

        <WeatherCard weather={weather} location={location} />

        {weather && (
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>Dados fornecidos por Open-Meteo</p>
            <p>Última atualização: {new Date().toLocaleString('pt-BR')}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

