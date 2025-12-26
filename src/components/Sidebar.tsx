"use client";

import Link from "next/link";
import { LayoutDashboard, FolderOpen, BarChart3, Bot, Settings } from "lucide-react";

export default function Sidebar() {
    const menuItems = [
        { name: "Inicio", icon: LayoutDashboard, href: "/" },
        { name: "Archivos", icon: FolderOpen, href: "/files" },
        { name: "Estadísticas", icon: BarChart3, href: "/stats" },
        { name: "Asistente", icon: Bot, href: "/assistant" },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-24 md:w-64 glass-panel m-4 flex flex-col items-center md:items-start py-8 z-50">
            <div className="mb-10 px-4">
                <h1 className="hidden md:block text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    Mi Asistente
                </h1>
                <div className="md:hidden w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold">
                    A
                </div>
            </div>

            <nav className="flex-1 w-full px-2 space-y-4">
                {menuItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-4 p-3 rounded-xl text-gray-600 hover:bg-white/40 hover:text-purple-700 transition-all group"
                    >
                        <item.icon className="w-8 h-8 group-hover:scale-110 transition-transform text-purple-500" />
                        <span className="hidden md:block font-medium text-lg">{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="mt-auto px-2 w-full space-y-2">
                <button className="w-full flex items-center gap-4 p-3 rounded-xl text-gray-500 hover:bg-white/40 hover:text-red-500 transition-colors">
                    <Settings className="w-7 h-7" />
                    <span className="hidden md:block font-medium">Ajustes</span>
                </button>
            </div>
        </aside>
    );
}
