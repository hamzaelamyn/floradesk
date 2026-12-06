export async function requestPlantsLocalAPI() {

    const loading_element = document.getElementById("container-loading");    
    const text_loading_info = document.getElementById("text-loading-info");

    const STORAGE_PRODUCTS = JSON.parse(localStorage.getItem("plants"));
    if (STORAGE_PRODUCTS && STORAGE_PRODUCTS.length > 0) {

        if (loading_element && text_loading_info) {
            loading_element.classList.add("hidden");
            text_loading_info.textContent = "Please wait request products plants ...";
        }

        return STORAGE_PRODUCTS;

    }

    try {

        const response = await fetch("./data/data.jsons");
        if (!response.ok) {

            let message = `(Status: ${response.status}): Failed to fetch category country !`;

            if (response.status === 404) {
                message = `(Status: ${response.status}): The requested products plants could not be found !`;
            } else if (response.status === 500) {
                message = `(Status: ${response.status}): The API server encountered an internal error. Please try again later !`;
            }

            throw new Error(message);

        }

        const data = await response.json();

        localStorage.setItem("plants", JSON.stringify(data.plants));

        if (loading_element && text_loading_info) {
            loading_element.classList.add("hidden");
            text_loading_info.textContent = "Please wait request products plants ...";
        }

        return data.plants;

    } catch(error) {

        if (loading_element && text_loading_info) {
            loading_element.classList.remove("hidden");
            text_loading_info.textContent = error;
        }

    }

}

async function requestCityPositionAPI(city) {

    try {

        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr`);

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