"use client";

import { useWardrobeStore, ClothingCategory } from "@/store/wardrobeStore";
import { Trash2, Tag, Search, Filter } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function WardrobeGrid() {
    const { items, removeItem } = useWardrobeStore();
    const [filter, setFilter] = useState<ClothingCategory | 'All'>('All');
    const [searchTerm, setSearchTerm] = useState("");

    const filteredItems = items.filter(item => {
        const matchesCategory = filter === 'All' || item.category === filter;
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search your wardrobe..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                    />
                </div>

                <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto max-w-full">
                    <button
                        onClick={() => setFilter('All')}
                        className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${filter === 'All' ? 'bg-violet-600 text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                    >
                        All Items
                    </button>
                    {['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Accessories'].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat as ClothingCategory)}
                            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${filter === cat ? 'bg-violet-600 text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {filteredItems.length === 0 ? (
                <div className="bg-white p-20 rounded-3xl border border-gray-100 shadow-sm text-center space-y-4">
                    <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Filter className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold">No items found</h3>
                    <p className="text-gray-500 max-w-xs mx-auto text-sm">Try adjusting your filters or add new items to your wardrobe.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {filteredItems.map((item) => (
                        <div key={item.id} className="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all">
                            <div className="aspect-[3/4] relative overflow-hidden bg-gray-50">
                                <Image src={item.imageUrl} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="absolute top-3 right-3 p-2 bg-white/90 text-red-500 rounded-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-red-500 hover:text-white"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className="absolute bottom-3 left-3 px-2 py-1 bg-white/90 rounded-lg text-[10px] font-bold text-gray-700 shadow-sm">
                                    {item.category}
                                </div>
                            </div>
                            <div className="p-4 space-y-1">
                                <h4 className="font-bold text-sm truncate">{item.name}</h4>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full border border-gray-100" style={{ backgroundColor: item.color }} />
                                    <span className="text-[10px] font-mono text-gray-400 uppercase">{item.color}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
