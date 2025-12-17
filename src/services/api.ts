import axios from "axios";

export const api = axios.create({
    baseURL: "https://fake-api.sidia.dev",
    headers: {
        "Content-Type": "application/json",
    },
})

api.interceptors.request.use((config) => {
    const user = localStorage.getItem("user")
    if (user) {
        config.headers.Authorization = `Bearer fake-token`
    }
    return config
})