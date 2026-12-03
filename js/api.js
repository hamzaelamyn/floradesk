const API_URL = 'https://simplonline-v3-prod.s3.eu-west-3.amazonaws.com/media/file/json/plants-6b0d395414a78018518164.json';

async function requestPlantsAPI() {

    try {

        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        return data.plants;

    } catch (error) {
        console.error('Fetch error:', error);
    }

}

export let PRODUCTS_CACHE = [];

export async function requestPlantsLocalAPI() {

    if (PRODUCTS_CACHE.length > 0)
        return PRODUCTS_CACHE;

    try {

        const response = await fetch("./data/data.json");
        if (!response.ok)
            throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();
        PRODUCTS_CACHE = [...data.plants];
        return data.plants;

    } catch(error) {
        console.log(error);
    }

}

async function requestCityPositionAPI(city) {

    try {

        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);

        if (!response.ok)
            throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();
        return data.results ? data.results[0] : data.results;

    } catch(error) {
        console.log(error);
    }

}

async function requestCityWeatherFromPosition(latitude, longitude) {

    try {

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,dew_point_2m,cloud_cover,pressure_msl,wind_speed_10m,precipitation,weather_code&daily=precipitation_probability_max&forecast_days=1&timezone=auto`);

        if (!response.ok)
            throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();
        return data;

    } catch (error) {
        console.log(error);
    }

}

export async function requestCityWeather(city) {

    const cityPosition = await requestCityPositionAPI(city);
    if (!cityPosition) return false;

    const cityWeather = await requestCityWeatherFromPosition(cityPosition.latitude, cityPosition.longitude);
    if (!cityWeather) return false;

    return cityWeather;

}