import { requestPlantsLocalAPI } from "./api.js"

export function requestRenderHTMLProducts(product) {

    return `

        <div id="${product.id}" data-products="true" class="grid gap-3 bg-white rounded-lg p-4 w-full">

            <div>
                <img class="w-full h-60 rounded-md" src="${product.image}" alt="">
            </div>

            <div class="flex flex-col xl:flex-row gap-2">

                <p class="bg-[#E6F0EB] text-[#0F2A24] text-xs px-4 py-1.5 rounded-full">${product.category}</p>
                <p class="${product.quantity <= 5 ? "" : "hidden"} bg-[#B42318] text-xs text-white px-4 py-1.5 rounded-full">Stock critique</p>

            </div>

            <div>

                <h3 class="font-bold text-xl">${product.name}</h3>
                <p class="text-gray-400">${product.scientificName}</p>

            </div>

            <div class="flex justify-between">
                <p class="${product.quantity <= 5 ? "text-[#B42318]" : ""} font-bold">Stock : ${product.quantity}</p>
                <p class="font-bold">${product.price} DH</p>
            </div>

            <div class="flex justify-between gap-2">
                <button data-action="update" data-id="${product.id}" class="bg-[#E6F0EB] hover:bg-[#E6F0EB]/70 px-5 py-1.5 w-full rounded-md cursor-pointer">Modifier</button>
                <button data-action="delete" data-id="${product.id}" class="bg-[#B42318] hover:bg-[#B42318]/90 text-white px-5 py-1.5 w-full rounded-md cursor-pointer">Supprimer</button>
            </div>

        </div>
    
    `
}

export function renderProducts(products) {

    const container_products = document.getElementById("container_products");
    if (!container_products) return false;

    container_products.innerHTML = "";

    if (!products || products.length === 0) {
        container_products.innerHTML = `
            <div class="col-span-full bg-white border border-gray-300 rounded-lg p-6 text-center">
                <p class="font-semibold">Aucune plante trouvée.</p>
            </div>
        `;
        return false;
    }

    products.forEach(value => {
        container_products.innerHTML += requestRenderHTMLProducts(value);
    });

}

export async function loadDashboardUI() {

    const refTotal = await requestPlantsLocalAPI();
    if (!refTotal) return false;

    const text_ref_total = document.getElementById("text-ref-total");
    if (text_ref_total) {
        text_ref_total.textContent = refTotal.length;
    }

    const text_count_total = document.getElementById("text-count-total");
    if (text_count_total) {
        const countTotal = refTotal.reduce((total, product) => total + Number(product.quantity), 0);
        text_count_total.textContent = countTotal
    }

    const text_price_total = document.getElementById("text-price-total");
    if (text_price_total) {
        const priceTotal = refTotal.reduce((total, product) => total + (Number(product.price) * Number(product.quantity)), 0);
        text_price_total.textContent = `${priceTotal.toFixed(2)} DH`
    }

}