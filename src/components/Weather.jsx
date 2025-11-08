import React, { useEffect, useState } from 'react';
import './Weather.css';
import search_icon from '../assets/search.png';
import clear_icon from '../assets/clear.png';
import cloud_icon from '../assets/cloud.png';
import drizzle_icon from '../assets/drizzle.png';
import humidity_icon from '../assets/humidity.png';
import rain_icon from '../assets/rain.png';
import snow_icon from '../assets/snow.png';
import wind_icon from '../assets/wind.png';

function Weather() {
    const [weatherData, setWeatherData] = useState(null);
    const [cityName, setCityName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const allIcons = {
        "01d": clear_icon,
        "01n": clear_icon,
        "02d": cloud_icon,
        "02n": cloud_icon,
        "03d": cloud_icon,
        "03n": cloud_icon,
        "04d": drizzle_icon,
        "04n": drizzle_icon,
        "09d": rain_icon,
        "09n": rain_icon,
        "10d": rain_icon,
        "10n": rain_icon,
        "13d": snow_icon,
        "13n": snow_icon,
    };

    useEffect(() => {
        getData("Pune");
    }, []);

    const getData = async (city) => {
        if (!city.trim()) {
            alert("Enter the city name!");
            setWeatherData(null);
            setError("");
            return;
        }

        setLoading(true);
        setError("");
        setWeatherData(null);

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`;
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);

            if (data.cod !== 200) {
                // Handle all API errors
                setError(data.message || "Error fetching data!");
                setWeatherData(null);
            } else {
                setWeatherData(data);
                setError("");
            }
        } catch (err) {
            console.log("Network error:", err);
            setError("Network error. Please try again.");
            setWeatherData(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='weather'>
            {/* Search Bar (always visible) */}
            <div className='search-bar'>
                <input
                    type='search'
                    placeholder='Search'
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && getData(cityName)} // optional: fetch on Enter key
                />
                <img src={search_icon} alt="Search" onClick={() => getData(cityName)} />
            </div>

            {/* Loading state */}
            {loading && <p className="info">Loading...</p>}

            {/* Error message */}
            {error && <p className="error">{error}</p>}

            {/* Weather Data */}
            {weatherData && !error && !loading && (
                <>
                    <img
                        src={allIcons[weatherData?.weather[0]?.icon] || clear_icon}
                        className='weather-icon'
                        alt="Weather Icon"
                    />
                    <p className='temperature'>{Math.floor(weatherData?.main?.temp)}°C</p>
                    <p className='city'>{weatherData?.name}</p>

                    <div className='weather-data'>
                        <div className='col'>
                            <img src={humidity_icon} alt="Humidity" />
                            <div>
                                <p>{weatherData?.main?.humidity}%</p>
                                <span>Humidity</span>
                            </div>
                        </div>
                        <div className='col'>
                            <img src={wind_icon} alt="Wind" />
                            <div>
                                <p>{weatherData?.wind?.speed} km/hr</p>
                                <span>Wind speed</span>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default Weather;
