import { Sidebar } from "../Sidebar/Sidebar"
import { Navbar } from "../Navbar/Navbar"

interface MainLayoutProps {
    children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="flex h-screen w-full">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="p-6 bg-gray-100 flex-1 overflow-y-auto">{children}</main>
            </div>
        </div>
    )
}