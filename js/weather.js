import { requestCityWeather } from "./api.js"

function loadWeatherStatus(weather) {
    
    if (!weather) {
        return "Invalid to load weather status!";
    }

    if (weather.precipitation > 0) {
        return `Alert: It is currently raining precipitation ${weather.precipitation} mm`;
    }

    if (weather.temperature_2m >= 38) {
        return "Extreme heat requires more water";
    }

    if (weather.temperature_2m > 30) {
        return "Forte chaleur surveiller l’hydratation";
    }

    if (weather.temperature_2m < 20) {
        if (weather.cloud_cover > 50) {
            return "Alert: There is a chance of rain";
        }
        return `Cold weather with humidity percent ${weather.relative_humidity_2m}%`;
    }

    if (weather.cloud_cover > 50 && weather.relative_humidity_2m > 40) {
        return "Alert: There is a chance of rain";
    }

    if (weather.cloud_cover < 15) {
        return "Clear weather with some humidity";
    }

    if (weather.cloud_cover < 30) {
        return `Clear weather with humidity percent ${weather.relative_humidity_2m}%`;
    }

    return "Moderate weather conditions";

}

export async function loadWeather(city) {

    const text_weather_error = document.getElementById("text-weather-error");

    if (!city || !city.trim()) {
        if (text_weather_error) {
            text_weather_error.textContent = "Veuillez saisir un nom de ville.";
            text_weather_error.classList.remove("hidden");
        }
        return false;
    }

    const weatherData = await requestCityWeather(city.trim());
    if (!weatherData) {
        if (text_weather_error) {
            text_weather_error.textContent = `Ville "${city.trim()}" introuvable.`;
            text_weather_error.classList.remove("hidden");
        }
        return false;
    }

    if (text_weather_error) {
        text_weather_error.textContent = "";
        text_weather_error.classList.add("hidden");
    }

    const text_weather_status = document.getElementById("text-weather-status");
    if (text_weather_status) {
        const weatherStatus = loadWeatherStatus(weatherData.current);
        text_weather_status.textContent = weatherStatus;
    }

    const text_weather_c = document.getElementById("text-weather-c");
    if (text_weather_c)
        text_weather_c.textContent = `${weatherData.current.temperature_2m} ${weatherData.current_units.temperature_2m}`;

    const text_wind_speed = document.getElementById("text-wind-speed");
    if (text_wind_speed)
        text_wind_speed.textContent = `Vent ${weatherData.current.wind_speed_10m} ${weatherData.current_units.wind_speed_10m} | Precipitations ${weatherData.current.precipitation} ${weatherData.current_units.precipitation}`

    const text_cloud_cover = document.getElementById("text-cloud-cover");
    if (text_cloud_cover)
        text_cloud_cover.textContent = `Cloud cover: ${weatherData.current.cloud_cover}${weatherData.current_units.cloud_cover} | Humidity: ${weatherData.current.relative_humidity_2m}${weatherData.current_units.relative_humidity_2m}`

    return true;

}

export async function loadWeatherEvents() {

    const select_city = document.getElementById("select-city");
    const btn_weather_search = document.getElementById("btn-weather-search");

    if (select_city) {
        select_city.addEventListener("change", () => {
            const input_city = document.getElementById("input-city");
            if (input_city) input_city.value = "";
            loadWeather(select_city.value);
        })
    }

    if (btn_weather_search) {
        btn_weather_search.addEventListener("click", () => {
            const input_city = document.getElementById("input-city");
            loadWeather(input_city.value);
        })
    }

}