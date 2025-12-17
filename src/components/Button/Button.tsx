import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ className, children, ...props}: ButtonProps) {
    return (
        <button
            {...props}
            className={`
                px-4 py-2 bg-blue-600 text-white rounded-lg hover:blue-700 transition cursor-pointer
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-500
                focus-visible:ring-offset-2
                ${className}
            `}
        >
            {children}
        </button>
    )
}