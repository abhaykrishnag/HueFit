"use client";

import { WardrobeGrid } from "../../../components/wardrobe/WardrobeGrid";
import { AddItem } from "../../../components/wardrobe/AddItem";
import { useState } from "react";
import { Plus, Shirt } from "lucide-react";

export default function WardrobePage() {
    const [isAdding, setIsAdding] = useState(false);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                    <h1 className="text-4xl font-heading font-bold text-gray-900">Digital Wardrobe</h1>
                    <p className="text-gray-500">Manage your collection and get smarter outfit ideas.</p>
                </div>
                {!isAdding && (
                    <button
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-2 px-6 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all hover:scale-105"
                    >
                        <Plus className="w-5 h-5" />
                        Add New Item
                    </button>
                )}
            </div>

            {isAdding ? (
                <AddItem onComplete={() => setIsAdding(false)} />
            ) : (
                <WardrobeGrid />
            )}

            {!isAdding && (
                <div className="bg-violet-600 rounded-3xl p-8 text-white relative overflow-hidden mt-12 shadow-xl shadow-violet-200">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="space-y-2 text-center md:text-left">
                            <h3 className="text-2xl font-bold">Smart Wardrobe Insights</h3>
                            <p className="text-violet-100 max-w-md">Our AI is ready to suggest outfits based on your current items and seasonal palette.</p>
                        </div>
                        <button className="px-8 py-4 bg-white text-violet-600 rounded-2xl font-bold hover:bg-gray-50 transition-colors shadow-lg">
                            Generate Daily Look
                        </button>
                    </div>
                    <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 blur-3xl rounded-full" />
                    <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 blur-3xl rounded-full" />
                </div>
            )}
        </div>
    );
}
