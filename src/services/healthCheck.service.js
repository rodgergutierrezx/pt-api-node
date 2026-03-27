// healthCheck.service.js
const axios = require("axios");

const HEALTH_URL = "https://health-check-993245145549.us-central1.run.app/";
const HEALTH_URL_GPU = "https://health-check-gpu-993245145549.us-central1.run.app/";


async function getVMStatus({ vm }) {

    const url = (vm === "cpu") ? HEALTH_URL : HEALTH_URL_GPU;

    try {
        const res = await axios.post(url); // POST como lo configuraste
        return res.data;
    } catch (err) {
        console.error("Error calling Cloud Run health-check:", err.message);
        throw new Error("Health-check request failed");
    }
}

module.exports = {
    getVMStatus
};
