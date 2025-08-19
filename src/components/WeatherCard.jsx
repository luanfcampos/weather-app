import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer } from 'lucide-react';

function getWeatherIcon(code) {
  if (code === 0 || code === 1) return <Sun className="w-12 h-12 text-yellow-500" />;
  if (code === 2 || code === 3) return <Cloud className="w-12 h-12 text-gray-500" />;
  if (code >= 51 && code <= 67) return <CloudRain className="w-12 h-12 text-blue-500" />;
  if (code >= 71 && code <= 86) return <CloudSnow className="w-12 h-12 text-blue-300" />;
  return <Cloud className="w-12 h-12 text-gray-500" />;
}

export default function WeatherCard({ weather, location }) {
  if (!weather) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-gray-500">Carregando dados do tempo...</p>
      </div>
    );
  }

  const { current, daily } = weather;

  return (
    <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg p-6 text-white">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">{location || 'Localização'}</h2>
        <div className="flex items-center justify-center mb-4">
          {getWeatherIcon(current.weather_code)}
          <div className="ml-4">
            <p className="text-4xl font-bold">{Math.round(current.temperature_2m)}°C</p>
            <p className="text-lg opacity-90">Sensação térmica</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/20 rounded-lg p-3 text-center">
          <Wind className="w-6 h-6 mx-auto mb-2" />
          <p className="text-sm opacity-90">Vento</p>
          <p className="font-semibold">{current.wind_speed_10m} km/h</p>
        </div>
        <div className="bg-white/20 rounded-lg p-3 text-center">
          <Droplets className="w-6 h-6 mx-auto mb-2" />
          <p className="text-sm opacity-90">Umidade</p>
          <p className="font-semibold">{current.relative_humidity_2m}%</p>
        </div>
      </div>

      <div className="border-t border-white/20 pt-4">
        <h3 className="text-lg font-semibold mb-3">Próximos dias</h3>
        <div className="grid grid-cols-3 gap-2">
          {daily.time.slice(1, 4).map((date, index) => (
            <div key={date} className="bg-white/20 rounded-lg p-2 text-center flex flex-col items-center">
              <p className="text-xs opacity-90 mb-1">
                {new Date(date).toLocaleDateString('pt-BR', { weekday: 'short' })}
              </p>
              {getWeatherIcon(daily.weather_code[index + 1])}
              <div className="mt-1">
                <p className="text-sm font-semibold">
                  {Math.round(daily.temperature_2m_max[index + 1])}°
                </p>
                <p className="text-xs opacity-75">
                  {Math.round(daily.temperature_2m_min[index + 1])}°
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

