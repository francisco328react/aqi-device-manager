import { createContext } from "react";

export interface User {
    id: number;
    name: string;
    email: string;
}

export interface AuthContextProps {
    user: User | null;
    token: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextProps | null>(null);