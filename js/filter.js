import { PRODUCTS_CACHE, requestPlantsLocalAPI } from "./api.js";
import { renderProducts } from "./ui.js";

async function filterProducts(search, category, sort) {

    const result = PRODUCTS_CACHE.length > 0 ? PRODUCTS_CACHE : await requestPlantsLocalAPI();

    const result_starter = result.filter(value => {
        return value.name.trim().toLowerCase().includes(search.trim().toLowerCase()) || value.scientificName.trim().toLowerCase().includes(search.trim().toLowerCase());
    });

    const result_secound = result_starter.filter(value => {
        return category === "all" ? true : value.category === category;
    });

    const result_final = result_secound.sort((a, b) => {
        if (sort === "a-z") {
            return a.name.localeCompare(b.name);
        } else if (sort === "z-a") {
            return b.name.localeCompare(a.name);
        } else if (sort === "croissant") {
            return a.price - b.price;
        } else if (sort === "decroissant") {
            return b.price - a.price;
        }
    });

    renderProducts(result_final);

}

export function loadFilterEvents() {

    const input_search = document.getElementById("input-search");
    const selected_category = document.getElementById("select-products-category");
    const selected_sort = document.getElementById("select-products-sort");

    if (input_search && selected_category && selected_sort) {

        input_search.addEventListener("input", () => {
            filterProducts(input_search.value, selected_category.value, selected_sort.value)
        })

        selected_category.addEventListener("change", () => {
            filterProducts(input_search.value, selected_category.value, selected_sort.value)
        })

        selected_sort.addEventListener("change", () => {
            filterProducts(input_search.value, selected_category.value, selected_sort.value)
        })

    }

}