import { requestPlantsLocalAPI } from "./api.js";
import { renderProducts, loadDashboardUI } from "./ui.js";

function toggleMenuManager() {

    const container_mng_menu = document.getElementById("container-mng-menu");
    if (!container_mng_menu) return false;

    container_mng_menu.removeAttribute("data-id");
    container_mng_menu.classList.toggle("hidden");

    const btn_mng_action = document.getElementById("btn-mng-action");
    btn_mng_action.textContent = "Ajouter la plante";

    const input_mng_name = document.getElementById("input-mng-name");
    const input_mng_scientifique = document.getElementById("input-mng-scientifique");
    const select_mng_category = document.getElementById("select-mng-category");
    const select_mng_exposition = document.getElementById("select-mng-exposition");
    const select_mng_watering = document.getElementById("select-mng-watering");
    const input_mng_quantity = document.getElementById("input-mng-quantity");
    const input_mng_price = document.getElementById("input-mng-price");
    const input_mng_urlImage = document.getElementById("input-mng-urlImage");

    input_mng_name.value = "";
    input_mng_scientifique.value = "";
    select_mng_category.value = "";
    select_mng_exposition.value = "";
    select_mng_watering.value = "";
    input_mng_quantity.value = "";
    input_mng_price.value = "";
    input_mng_urlImage.value = "";

    return true

}

async function loadInputPlantDataFromID(plantID) {

    const plantData = await requestPlantsLocalAPI();
    if (!plantData) return false;

    const result = plantData.find(value => { return value.id === plantID });

    const input_mng_name = document.getElementById("input-mng-name");
    const input_mng_scientifique = document.getElementById("input-mng-scientifique");
    const select_mng_category = document.getElementById("select-mng-category");
    const select_mng_exposition = document.getElementById("select-mng-exposition");
    const select_mng_watering = document.getElementById("select-mng-watering");
    const input_mng_quantity = document.getElementById("input-mng-quantity");
    const input_mng_price = document.getElementById("input-mng-price");
    const input_mng_urlImage = document.getElementById("input-mng-urlImage");

    input_mng_name.value = result.name;
    input_mng_scientifique.value = result.scientificName;
    select_mng_category.value = result.category;
    select_mng_exposition.value = result.exposition;
    select_mng_watering.value = result.watering;
    input_mng_quantity.value = result.quantity;
    input_mng_price.value = result.price;
    input_mng_urlImage.value = result.image;

}

function checkInputVerification(productID) {

    const input_mng_name = document.getElementById("input-mng-name");
    const input_mng_scientifique = document.getElementById("input-mng-scientifique");
    const select_mng_category = document.getElementById("select-mng-category");
    const select_mng_exposition = document.getElementById("select-mng-exposition");
    const select_mng_watering = document.getElementById("select-mng-watering");
    const input_mng_quantity = document.getElementById("input-mng-quantity");
    const input_mng_price = document.getElementById("input-mng-price");
    const input_mng_urlImage = document.getElementById("input-mng-urlImage");

    const patterns = {
        name: /^.{3,30}$/,
        scientific: /^.{3,30}$/,
        quantity: /^[1-9]\d*$/,
        price: /^(?:[1-9]\d*(?:\.\d+)?|0?\.\d*[1-9]\d*)$/
    };

    if (!patterns.name.test(input_mng_name.value.trim()))
        return "Invalid plant name";

    if (!patterns.scientific.test(input_mng_scientifique.value.trim()))
        return "Invalid scientific name";

    if (select_mng_category.selectedIndex === 0)
        return "Please select a category";

    if (select_mng_exposition.selectedIndex === 0)
        return "Please select an exposition";

    if (select_mng_watering.selectedIndex === 0)
        return "Please select an watering option";

    if (!patterns.quantity.test(input_mng_quantity.value.trim()))
        return "Quantity must be a whole number";

    if (!patterns.price.test(input_mng_price.value))
        return "Price must be a valid number";

    return {
        id: productID ?? crypto.randomUUID(),
        name: input_mng_name.value.trim(),
        scientificName: input_mng_scientifique.value.trim(),
        category: select_mng_category.value,
        exposition: select_mng_exposition.value,
        watering: select_mng_watering.value,
        quantity: input_mng_quantity.value,
        price: input_mng_price.value,
        image: input_mng_urlImage.value.trim()
    };

}

async function setPlantProduct(data) {

    if (!data || typeof data !== "object")
        return false;

    const products = await requestPlantsLocalAPI();
    const foundProductExist = products.find(value => { return value.id === data.id })

    if (foundProductExist && data.id) {

        foundProductExist.name = data.name;
        foundProductExist.scientificName = data.scientificName;
        foundProductExist.category = data.category;
        foundProductExist.exposition = data.exposition;
        foundProductExist.watering = data.watering;
        foundProductExist.quantity = Number(data.quantity);
        foundProductExist.price = Number(data.price);
        foundProductExist.image = data.image;

        localStorage.setItem("plants", JSON.stringify(products));

        renderProducts(products);
        toggleMenuManager();
        loadDashboardUI();

        return true;

    }

    products.push(data);

    localStorage.setItem("plants", JSON.stringify(products));

    renderProducts(products);
    toggleMenuManager();
    loadDashboardUI();

}

async function removeProduct(productID) {

    const products = await requestPlantsLocalAPI();
    if (!products) return false;

    for (let i=0; i<products.length; i++) {
        if (products[i].id === productID) {
            products.splice(i, 1);
            localStorage.setItem("plants", JSON.stringify(products));
            return true;
        }
    }

}

export function loadManagerEvents() {

    const btn_add_plante = document.getElementById("btn-add-plante");
    if (btn_add_plante) {
        btn_add_plante.addEventListener("click", () => toggleMenuManager())
    }

    const container_mng_menu = document.getElementById("container-mng-menu");
    if (container_mng_menu) {
        container_mng_menu.addEventListener("click", (event) => {

            if (event.target === event.currentTarget) {
                container_mng_menu.classList.add("hidden");
                return true;
            }

            if (event.target.id === "btn-mng-exit") {

                toggleMenuManager()

            } else if (event.target.id === "btn-mng-action") {

                const result = checkInputVerification(container_mng_menu.dataset.id);
                if (typeof result === "string") {
                    alert(result);
                    return false
                }

                setPlantProduct(result);

            }

        })
    }

    const container_products = document.getElementById("container_products");
    if (container_products) {

        container_products.addEventListener("click", async (event) => {
            if (event.target && event.target.dataset.action) {
                if (event.target.dataset.action === "update") {

                    const container_mng_menu = document.getElementById("container-mng-menu");
                    if (!container_mng_menu) return false;

                    container_mng_menu.classList.remove("hidden");
                    container_mng_menu.dataset.id = event.target.dataset.id;

                    const btn_mng_action = document.getElementById("btn-mng-action");
                    if (!btn_mng_action) return false;

                    btn_mng_action.textContent = "Modifier la plante";

                    loadInputPlantDataFromID(event.target.dataset.id)

                } else if (event.target.dataset.action === "delete") {

                    const parent = event.target.closest("[data-products]");
                    if (!parent) return false;

                    const productID = parent.id;
                    if (!productID) return false;

                    const userConfirmed = confirm("Are you sure you want to delete this proiduct?");
                    if (userConfirmed) {

                        const deleteOK = await removeProduct(productID);
                        if (!deleteOK) return false;
    
                        parent.remove();
                        loadDashboardUI();

                    }

                }
            }

        })

    }

}