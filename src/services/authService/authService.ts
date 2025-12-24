import { api } from "../api";

type LoginResponse = {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
};

export const login = async (email: string, password: string) => {
    const { data } = await api.post<LoginResponse>("/auth/login", {
        email,
        password,
    });

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    return data.user;
}