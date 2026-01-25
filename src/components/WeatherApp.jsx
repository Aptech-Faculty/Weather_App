import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import useWeather from '../hooks/useWeather';
import SearchBar from './SearchBar';
import WeatherCard from './WeatherCard';
import styles from '../css/weather.module.css';
import logo from '../images/logo.png';

const BACKGROUNDS = {
    Clear: 'https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=1974&auto=format&fit=crop',
    Clouds: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1951&auto=format&fit=crop',
    Rain: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=2070&auto=format&fit=crop',
    Drizzle: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?q=80&w=2070&auto=format&fit=crop',
    Thunderstorm: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?q=80&w=2071&auto=format&fit=crop',
    Snow: 'https://images.unsplash.com/photo-1477601372959-fac7c03057fb?q=80&w=2074&auto=format&fit=crop',
    Mist: 'https://images.unsplash.com/photo-1487621167305-5d248087c724?q=80&w=1932&auto=format&fit=crop',
    Default: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?q=80&w=1974&auto=format&fit=crop'
};

const WeatherApp = () => {
    const { search, setSearch, weatherData, loading, error, fetchWeatherData } = useWeather();
    const [bgImage, setBgImage] = useState(BACKGROUNDS.Default);

    useEffect(() => {
        if (weatherData && weatherData.weather && weatherData.weather[0]) {
            const main = weatherData.weather[0].main;
            setBgImage(BACKGROUNDS[main] || BACKGROUNDS.Default);
        }
    }, [weatherData]);

    const handleSearch = () => {
        fetchWeatherData();
    };

    return (
        <div
            className={styles.appContainer}
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            <div className={styles.overlay}></div>
            <Container className={styles.mainContent}>
                <Row className="justify-content-center">
                    <Col xs={12} md={8} lg={5} className="d-flex flex-column align-items-center">

                        <div className="d-flex align-items-center mb-4">
                            <img src={logo} alt="Weather Logo" className={styles.headerLogo} />
                            <h1 className={styles.appTitle}>Weather App</h1>
                        </div>

                        <SearchBar
                            search={search}
                            setSearch={setSearch}
                            handleSearch={handleSearch}
                        />

                        {loading && (
                            <div className={styles.loading}>
                                <div className={styles.spinner}></div>
                            </div>
                        )}

                        {error && (
                            <div className={styles.error}>
                                <i className="fas fa-exclamation-triangle me-2"></i>
                                <span>{error}</span>
                            </div>
                        )}

                        {!loading && !error && weatherData && (
                            <WeatherCard data={weatherData} />
                        )}

                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default WeatherApp;
