interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export function Input({error, id, label, ...props}: InputProps) {
    const inputId = id || crypto.randomUUID();

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={inputId} className="text-sm font-medium">
                {label}
            </label>

            <input
                id={inputId}
                aria-invalid={!!error}
                aria-describedby={error ? `${inputId}-error` : undefined}
                className={`
                    border rounded-lg px-3 py-2
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    ${error ? "border-red-500" : ""}
                `}
                {...props}
            />

            {error && (
                <span id={`${inputId}-error`} className="text-xs text-red-500">
                    {error}
                </span>
            )}
        </div>
    );
}