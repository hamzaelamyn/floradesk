import { requestPlantsLocalAPI } from "./api.js";
import { renderProducts } from "./ui.js";

renderProducts(await requestPlantsLocalAPI());