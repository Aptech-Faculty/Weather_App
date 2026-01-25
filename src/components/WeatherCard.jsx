import styles from '../css/weather.module.css';

const WeatherCard = ({ data }) => {
    if (!data) return null;

    const { name, main, weather, sys, wind } = data;
    const temp = Math.round(main?.temp);
    const feelsLike = Math.round(main?.feels_like);
    const tempMin = Math.round(main?.temp_min);
    const tempMax = Math.round(main?.temp_max);
    const humidity = main?.humidity;
    const windSpeed = wind?.speed;
    const mainWeather = weather?.[0]?.main;
    const description = weather?.[0]?.description;
    const country = sys?.country;

    const d = new Date();
    const dateOptions = { weekday: 'long', month: 'short', day: 'numeric' };
    const dateString = d.toLocaleDateString('default', dateOptions);

    const getIcon = (weatherType) => {
        switch (weatherType) {
            case 'Clouds': return 'fa-cloud';
            case 'Thunderstorm': return 'fa-bolt';
            case 'Drizzle': return 'fa-cloud-rain';
            case 'Rain': return 'fa-cloud-showers-heavy';
            case 'Snow': return 'fa-snowflake';
            case 'Clear': return 'fa-sun';
            case 'Haze': return 'fa-smog';
            case 'Mist': return 'fa-smog';
            case 'Fog': return 'fa-smog';
            case 'Smoke': return 'fa-smog';
            default: return 'fa-cloud-sun';
        }
    };

    const iconClass = getIcon(mainWeather);

    return (
        <div className={styles.weatherCard}>
            <div className={styles.cardBody}>

                <h2 className={styles.cityName}>
                    {name}<span className={styles.countryTag}>{country}</span>
                </h2>
                <p className={styles.dateText}>
                    {dateString}
                </p>

                <div className={styles.mainTempContainer}>
                    <i className={`fas ${iconClass} ${styles.weatherIcon}`}></i>
                    <span className={styles.temperature}>{temp}&deg;</span>
                </div>

                <p className={styles.weatherDesc}>{description}</p>

                <div className={styles.statsGrid}>
                    <div className={styles.statItem}>
                        <span className={styles.statLabel}>Feels Like</span>
                        <span className={styles.statValue}>{feelsLike}&deg;</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statLabel}>Min/Max</span>
                        <span className={styles.statValue}>{tempMin}&deg; / {tempMax}&deg;</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statLabel}>Humidity</span>
                        <span className={styles.statValue}>{humidity}%</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statLabel}>Wind</span>
                        <span className={styles.statValue}>{windSpeed} m/s</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default WeatherCard;
