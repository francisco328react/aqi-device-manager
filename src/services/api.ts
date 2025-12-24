import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3333",
    // headers: {
    //     "Content-Type": "application/json",
    // },
})

// JWT
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// erros globais
// api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (error.response?.status === 401) {
//             localStorage.clear();
//             window.location.href = "/login";
//         }

//         return Promise.reject(error);
//     }
// )