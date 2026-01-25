import { useState, useEffect } from 'react';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const useWeather = () => {
    const [search, setSearch] = useState("");
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeatherData = async (city) => {
        setLoading(true);
        setError(null);
        try {
            const query = city || search;
            if (!query) return;
            
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`);
            setWeatherData(response.data);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            setWeatherData(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeatherData();
    }, []);

    return { search, setSearch, weatherData, loading, error, fetchWeatherData };
};

export default useWeather;
