'use client';

import React, { useState, useEffect } from 'react';

const apiKey = 'f56dc9cd55125b97cdcc04e321df9888';

const weatherBackgroundsFree = {
  Clear:
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  Clouds:
    'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=800&q=80',
  Rain:
    'https://png.pngtree.com/thumb_back/fh260/background/20210903/pngtree-rainy-weather-image_795021.jpg',
  Thunderstorm:
    'https://thumbs.dreamstime.com/b/lightning-thunderstorm-flash-raining-background-bad-weather-cloudy-problem-aerial-satellite-signal-rain-154064137.jpg',
  Snow:
    'https://ricoaviation.com/wp-content/uploads/2019/01/ryan-pohanic-13342-unsplash.jpg',
  Mist:
    'https://media.istockphoto.com/id/1434013788/photo/the-road-was-thick-with-fog-with-trees-on-both-sides-morning-atmosphere-where-the-sun-is.jpg?s=612x612&w=0&k=20&c=CVxcBTyjncJD3u-orPMs0Oc--C9ydBwuO0ZRYPNO9Rs=',
  Default:
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80',
} as const;

type WeatherKey = keyof typeof weatherBackgroundsFree;

export default function Home() {
  const [city, setCity] = useState('Banjul');
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any[]>([]);

  const fetchWeather = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    setWeather(data);
  };

  const fetchForecast = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    const daily = data.list.filter((item: any, index: number) =>
      index % 8 === 0
    );
    setForecast(daily);
  };

  useEffect(() => {
    fetchWeather();//live
    fetchForecast();
  }, []);

  const handleSearch = (e: any) => {
    e.preventDefault();
    fetchWeather();
    fetchForecast();
  };

  const currentWeather: WeatherKey = (weather?.weather?.[0]?.main as WeatherKey) || 'Default';
  const bg = weatherBackgroundsFree[currentWeather] || weatherBackgroundsFree.Default;

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full font-sans">
      {/* Left Panel */}
      <div
        className="lg:w-1/2 w-full bg-cover bg-center text-white p-6 lg:p-10"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      >
        <form onSubmit={handleSearch} className="mb-6">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="p-2 rounded text-black w-2/3"
            placeholder="Search city"
          />
          <button type="submit" className="ml-2 bg-white text-black px-3 py-2 rounded">
            Search
          </button>
        </form>

        {weather && weather.main && (
          <div>
            <h1 className="text-4xl font-bold">{weather.name}</h1>
            <p className="text-lg">{weather.sys?.country}</p>
            <p className="text-md mb-2">{today}</p>
            <h2 className="text-6xl my-4">{Math.round(weather.main.temp)}°C</h2>
            <p className="text-xl capitalize mb-4">{weather.weather[0].description}</p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <p>🌡 Max: {Math.round(weather.main.temp_max)}°C</p>
              <p>🌡 Min: {Math.round(weather.main.temp_min)}°C</p>
              <p>💧 Humidity: {weather.main.humidity}%</p>
              <p>💨 Wind: {weather.wind.speed} m/s</p>
            </div>
          </div>
        )}
      </div>

      {/* Right Panel - Forecast */}
      <div className="lg:w-1/2 w-full p-6 lg:p-10 bg-gray-100 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-5">5-Day Forecast</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {forecast.map((item, idx) => {
            const date = new Date(item.dt_txt);
            const day = date.toLocaleDateString(undefined, { weekday: 'long' });
            const temp = Math.round(item.main.temp);
            const icon = item.weather[0].icon;

            return (
              <div
                key={idx}
                className="p-5 bg-white shadow-md rounded flex items-center justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold">{day}</h3>
                  <p className="text-sm capitalize">{item.weather[0].description}</p>
                  <p className="text-xl font-bold mt-1">{temp}°C</p>
                </div>
                <img
                  src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                  alt="icon"
                  className="w-16 h-16"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}