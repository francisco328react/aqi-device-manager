import { createContext } from "react";

export interface User {
    name: string;
    email: string;
}

export interface AuthContextProps {
    user: User | null;
    login: (email: string) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextProps | null>(null);