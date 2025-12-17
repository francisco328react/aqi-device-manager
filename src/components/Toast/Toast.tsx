import { useEffect } from "react"

type ToastProps = {
    message: string;
    type?: "success" | "error" | "info";
    onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(onClose, 2500)
        return () => clearTimeout(timer)
    }, [onClose])

    const colors = 
        type === "success"
        ? "bg-green-600"
        : type === "error"
        ? "bg-red-600"
        : "bg-blue-600";

    return (    
        <div className={`${colors} text-white px-4 py-3 rounded-xl shadow-lg fixed top-5 right-5 z-50`}>
            {message}
        </div>
    )
}