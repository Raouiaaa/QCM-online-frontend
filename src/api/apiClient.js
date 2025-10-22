import axios from "axios";

const apiClient = axios.create({
    baseURL: import.meta.env?.VITE_API_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 50000,
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const msg = error?.response?.data?.message ||
                    error?.response?.data?.error ||
                    error?.message ||
        console.error("API Error:", msg);
        return Promise.reject(error);
    }
);

export default apiClient;