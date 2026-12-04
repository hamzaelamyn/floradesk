import { requestPlantsLocalAPI } from "./api.js";
import { renderProducts, loadDashboardUI } from "./ui.js";
import { loadFilterEvents } from "./filter.js";
import { loadWeather, loadWeatherEvents } from "./weather.js";
import { loadManagerEvents } from "./manager.js";

renderProducts(await requestPlantsLocalAPI());
loadFilterEvents();

loadWeather("rabat");
loadWeatherEvents();

loadDashboardUI();

loadManagerEvents();