export function Sidebar() {
    return (
        <aside className="w-60 bg-gray-900 text-white h-screen p-4 flex flex-col gap-4">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <nav className="flex flex-col gap-2">
                <a href="/" className="hover:bg-gray-700 p-2 rounded cursor-pointer">Home</a>
                <a href="/device" className="hover:bg-gray-700 p-2 rounded cursor-pointer">Dispositivos</a>
            </nav>
        </aside>
    )
}