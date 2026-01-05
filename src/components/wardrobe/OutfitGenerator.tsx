"use client";

import { useUserStore } from "@/store/userProfile";
import { useWardrobeStore, WardrobeItem } from "@/store/wardrobeStore";
import { Sparkles, RefreshCcw, Heart, Share2, Info } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

interface Outfit {
    top: WardrobeItem | null;
    bottom: WardrobeItem | null;
    dress: WardrobeItem | null;
    outerwear: WardrobeItem | null;
    shoes: WardrobeItem | null;
    score: number;
}

export function OutfitGenerator() {
    const { profile } = useUserStore();
    const { items } = useWardrobeStore();
    const [outfit, setOutfit] = useState<Outfit | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const [isTryingOn, setIsTryingOn] = useState(false);
    const [tryOnImage, setTryOnImage] = useState<string | null>(null);

    const generateOutfit = () => {
        if (items.length === 0) return;

        setIsGenerating(true);
        setTryOnImage(null);

        // Simulate "AI" thinking
        setTimeout(() => {
            const tops = items.filter(i => i.category === 'Tops');
            const bottoms = items.filter(i => i.category === 'Bottoms');
            const dresses = items.filter(i => i.category === 'Dresses');
            const outerwear = items.filter(i => i.category === 'Outerwear');
            const shoes = items.filter(i => i.category === 'Shoes');

            let selectedOutfit: Outfit = {
                top: null,
                bottom: null,
                dress: null,
                outerwear: null,
                shoes: null,
                score: 0
            };

            // Heuristic: Prefer Top + Bottom or Dress
            const chooseTwoPiece = dresses.length === 0 || Math.random() > 0.3;

            if (chooseTwoPiece && tops.length > 0 && bottoms.length > 0) {
                selectedOutfit.top = tops[Math.floor(Math.random() * tops.length)];
                selectedOutfit.bottom = bottoms[Math.floor(Math.random() * bottoms.length)];
            } else if (dresses.length > 0) {
                selectedOutfit.dress = dresses[Math.floor(Math.random() * dresses.length)];
            } else if (tops.length > 0 && bottoms.length > 0) {
                selectedOutfit.top = tops[Math.floor(Math.random() * tops.length)];
                selectedOutfit.bottom = bottoms[Math.floor(Math.random() * bottoms.length)];
            }

            if (outerwear.length > 0 && Math.random() > 0.5) {
                selectedOutfit.outerwear = outerwear[Math.floor(Math.random() * outerwear.length)];
            }

            if (shoes.length > 0) {
                selectedOutfit.shoes = shoes[Math.floor(Math.random() * shoes.length)];
            }

            setOutfit(selectedOutfit);
            setIsGenerating(false);
        }, 1500);
    };

    const handleTryOn = () => {
        if (!outfit) return;
        setIsTryingOn(true);
        // Simulate AI generation delay
        setTimeout(() => {
            setTryOnImage(profile.avatarUrl || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800');
            setIsTryingOn(false);
        }, 3000);
    };

    if (items.length === 0) {
        return (
            <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm text-center space-y-4">
                <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Your wardrobe is empty</h3>
                <p className="text-gray-500 max-w-xs mx-auto text-sm">Add some clothes to your digital wardrobe first to start generating outfits.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-heading font-black text-slate-950">Daily Outfit Generator</h2>
                        <p className="text-slate-600 text-sm font-medium">AI-coordinated looks based on your <span className="text-violet-700 font-bold">{profile.palette?.season || 'style'}</span> palette.</p>
                    </div>
                    <button
                        onClick={generateOutfit}
                        disabled={isGenerating}
                        className="flex items-center gap-2 px-6 py-3 bg-violet-600 text-white rounded-xl font-bold hover:bg-violet-700 transition-all disabled:bg-violet-300 shadow-lg shadow-violet-100"
                    >
                        {isGenerating ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <RefreshCcw className="w-4 h-4" />
                                Generate Look
                            </>
                        )}
                    </button>
                </div>

                {!outfit && !isGenerating ? (
                    <div className="p-12 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 bg-gray-50/50">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-violet-400 shadow-sm">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <p className="text-gray-400 text-sm max-w-xs">Click the generate button to find your perfect outfit for today.</p>
                    </div>
                ) : isGenerating ? (
                    <div className="h-[400px] flex flex-col items-center justify-center space-y-4">
                        <div className="relative">
                            <div className="w-20 h-20 border-4 border-violet-100 border-t-violet-600 rounded-full animate-spin"></div>
                            <Sparkles className="w-6 h-6 text-violet-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                        <p className="text-violet-900 font-bold animate-pulse">Matching colors and styles...</p>
                    </div>
                ) : (outfit && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            {tryOnImage ? (
                                <div className="aspect-[3/4] relative rounded-3xl overflow-hidden border border-violet-200 shadow-2xl animate-in zoom-in-95 duration-700">
                                    <Image src={tryOnImage} alt="Virtual Try-On" fill className="object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                                        <div className="text-white">
                                            <p className="text-xs font-bold text-violet-300 uppercase tracking-widest">AI Visualization</p>
                                            <h4 className="font-bold text-lg">Your New Look</h4>
                                        </div>
                                        <button
                                            onClick={() => setTryOnImage(null)}
                                            className="px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-xl text-xs font-bold hover:bg-white/30 transition-colors"
                                        >
                                            View Components
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-4">
                                    {(outfit.top || outfit.dress) && (
                                        <div className="aspect-[3/4] relative rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 shadow-sm">
                                            <Image src={(outfit.top || outfit.dress)!.imageUrl} alt="Top" fill className="object-cover" />
                                            <div className="absolute bottom-2 left-2 px-2 py-1 bg-white/90 rounded-lg text-[10px] font-bold">{(outfit.top || outfit.dress)!.category}</div>
                                        </div>
                                    )}
                                    {outfit.bottom && (
                                        <div className="aspect-[3/4] relative rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 shadow-sm">
                                            <Image src={outfit.bottom.imageUrl} alt="Bottom" fill className="object-cover" />
                                            <div className="absolute bottom-2 left-2 px-2 py-1 bg-white/90 rounded-lg text-[10px] font-bold">Bottoms</div>
                                        </div>
                                    )}
                                    {outfit.outerwear && (
                                        <div className="aspect-[3/4] relative rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 shadow-sm">
                                            <Image src={outfit.outerwear.imageUrl} alt="Outerwear" fill className="object-cover" />
                                            <div className="absolute bottom-2 left-2 px-2 py-1 bg-white/90 rounded-lg text-[10px] font-bold">Outerwear</div>
                                        </div>
                                    )}
                                    {outfit.shoes && (
                                        <div className="aspect-[3/4] relative rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 shadow-sm">
                                            <Image src={outfit.shoes.imageUrl} alt="Shoes" fill className="object-cover" />
                                            <div className="absolute bottom-2 left-2 px-2 py-1 bg-white/90 rounded-lg text-[10px] font-bold">Shoes</div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col justify-between space-y-8">
                            <div className="space-y-6">
                                <div className="p-6 bg-violet-50 rounded-2xl border border-violet-100">
                                    <div className="flex items-center gap-2 text-violet-700 mb-2">
                                        <Info className="w-4 h-4" />
                                        <h4 className="font-black text-sm text-violet-900 uppercase tracking-widest">Stylist Note</h4>
                                    </div>
                                    <p className="text-sm text-violet-900 leading-relaxed font-medium">
                                        This combination uses {profile.palette?.season || 'your'} palette to create a high-impact look.
                                        The {outfit.top?.color || outfit.dress?.color || 'primary'} color complements your {profile.undertone || 'natural'} undertones.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="font-black text-slate-950 text-sm uppercase tracking-widest">Color Harmony</h4>
                                    <div className="flex gap-2">
                                        {[outfit.top?.color, outfit.bottom?.color, outfit.dress?.color, outfit.outerwear?.color, outfit.shoes?.color]
                                            .filter(Boolean)
                                            .map((color, i) => (
                                                <div key={i} className="flex flex-col items-center gap-1">
                                                    <div className="w-10 h-10 rounded-full border border-gray-200" style={{ backgroundColor: color }} />
                                                    <span className="text-[8px] font-mono text-gray-400">{color}</span>
                                                </div>
                                            ))
                                        }
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button
                                    onClick={handleTryOn}
                                    disabled={isTryingOn}
                                    className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                                >
                                    {isTryingOn ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5 text-violet-400" />
                                            Visual Try-On
                                        </>
                                    )}
                                </button>
                                <div className="flex gap-3">
                                    <button className="flex-1 py-4 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-gray-700">
                                        <Heart className="w-5 h-5" /> Favorite
                                    </button>
                                    <button className="p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors">
                                        <Share2 className="w-5 h-5 text-gray-400" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
