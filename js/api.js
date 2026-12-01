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

export async function requestPlantsLocalAPI() {

    try {

        const response = await fetch("./data/data.json");
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        return data.plants;

    } catch(error) {
        console.log(error);
    }

}