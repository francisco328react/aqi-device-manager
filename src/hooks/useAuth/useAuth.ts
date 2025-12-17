import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import type { AuthContextProps } from "../../context/AuthContext/AuthContext";

export function useAuth(): AuthContextProps {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth deve ser usado dentro de AuthProvider");
    }

    return context;
}
