"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutGrid,
    Shirt,
    Palette,
    Wand2,
    User,
    Settings,
    Menu
} from "lucide-react";
import { useState } from "react";

const navItems = [
    { href: "/dashboard", label: "Overview", icon: LayoutGrid },
    { href: "/dashboard/wardrobe", label: "Wardrobe", icon: Shirt },
    { href: "/dashboard/palettes", label: "Color Palettes", icon: Palette },
    { href: "/dashboard/generator", label: "Outfit Generator", icon: Wand2 },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Toggle */}
            <div className="md:hidden fixed top-0 left-0 right-0 p-4 bg-white border-b z-50 flex justify-between items-center">
                <span className="font-heading font-bold text-xl">HueFit</span>
                <button onClick={() => setIsOpen(!isOpen)}>
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Sidebar Container */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 bg-white border-r border-gray-100 z-40 w-64 transform transition-transform duration-200 ease-in-out md:translate-x-0 pt-16 md:pt-0",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="p-6">
                    <h1 className="text-2xl font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500 hidden md:block">
                        HueFit
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 hidden md:block">AI Personal Stylist</p>
                </div>

                <nav className="px-4 py-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors",
                                    isActive
                                        ? "bg-violet-50 text-violet-700"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                <Icon className={cn("w-5 h-5 mr-3", isActive ? "text-violet-600" : "text-gray-400")} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-6 left-0 w-full px-6">
                    <div className="p-4 bg-gray-50 rounded-2xl">
                        <h3 className="font-medium text-sm">Need help?</h3>
                        <p className="text-xs text-gray-500 mt-1">Check our guide on how to take good photos.</p>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
