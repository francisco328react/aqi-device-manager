import { UserDropdown } from "../DropDown/UserDropdown";

export function Navbar() {
    return (
        <header className="w-full bg-white border-b p-4 flex justify-between items-center">
            <h2 className="text-lg font-semibold">Painel Geral</h2>
            <UserDropdown />
        </header>
    )
}