import { useState } from "react";
import { Input } from "../../components/Input/Input";
import { Button } from "../../components/Button/Button";
import { useAuth } from "../../hooks/useAuth/useAuth";

export function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { login } = useAuth()

    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log("Login enviado:", { email, password })

        login(email, password)
    }

    return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-full max-w-md bg-white p-6 shadow-lg rounded-xl border">
                <h1 className="text-2xl font-bold mb-6 text-center">Acesse sua conta</h1>

                <form className="flex flex-col gap-4" onSubmit={handleLogin}>
                    <Input 
                        label="E-mail"
                        type="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <Input 
                        label="Password"
                        type="password"
                        placeholder="Digite sua senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <Button type="submit">Entrar</Button>
                </form>
            </div>
        </div>
    )
}