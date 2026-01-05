"use client";

import { useState, useRef } from "react";
import { Upload, X, Check, Camera, Palette, Tag } from "lucide-react";
import { useWardrobeStore, ClothingCategory } from "@/store/wardrobeStore";
import Image from "next/image";

const categories: ClothingCategory[] = ['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Accessories'];

export function AddItem({ onComplete }: { onComplete: () => void }) {
    const { addItem } = useWardrobeStore();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [name, setName] = useState("");
    const [category, setCategory] = useState<ClothingCategory>('Tops');
    const [color, setColor] = useState("#000000");
    const [isUploading, setIsUploading] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const handleSave = () => {
        if (!name || !preview) return;

        setIsUploading(true);
        // Simulate upload delay
        setTimeout(() => {
            addItem({
                name,
                category,
                color,
                imageUrl: preview,
                tags: []
            });
            setIsUploading(false);
            onComplete();
        }, 1000);
    };

    return (
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl max-w-2xl mx-auto space-y-8 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Add to Wardrobe</h2>
                <button onClick={onComplete} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="w-6 h-6 text-gray-400" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Image Upload */}
                <div className="space-y-4">
                    {!preview ? (
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="aspect-[3/4] border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-all cursor-pointer group"
                        >
                            <div className="w-12 h-12 bg-white text-violet-600 rounded-xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                <Camera className="w-6 h-6" />
                            </div>
                            <p className="text-sm font-medium text-gray-500">Upload Photo</p>
                        </div>
                    ) : (
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-gray-100 shadow-inner">
                            <Image src={preview} alt="Preview" fill className="object-cover" />
                            <button
                                onClick={() => { setPreview(null); setFile(null); }}
                                className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                </div>

                {/* Item Details */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Item Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Blue Striped Shirt"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 font-heading">Category</label>
                        <div className="grid grid-cols-2 gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setCategory(cat)}
                                    className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${category === cat ? 'bg-violet-600 border-violet-600 text-white shadow-md' : 'bg-white border-gray-100 text-gray-500 hover:border-violet-200'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                            <Palette className="w-4 h-4" /> Main Color
                        </label>
                        <div className="flex items-center gap-4">
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="w-12 h-12 rounded-lg border-4 border-white shadow-sm cursor-pointer"
                            />
                            <span className="text-xs font-mono text-gray-400 font-heading uppercase">{color}</span>
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={!name || !preview || isUploading}
                        className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all"
                    >
                        {isUploading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Check className="w-5 h-5" />
                                Save to Wardrobe
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
