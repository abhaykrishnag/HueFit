"use client";

import { useUserStore } from "@/store/userProfile";
import { Palette, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function PalettesPage() {
    const { profile } = useUserStore();
    const [selectedColor, setSelectedColor] = useState<string | null>(profile.palette?.bestColors[0] || null);

    if (!profile.palette) {
        return (
            <div className="space-y-6">
                <h1 className="text-4xl font-heading font-bold text-gray-900">Color Palettes</h1>
                <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm text-center space-y-4">
                    <div className="w-20 h-20 bg-violet-50 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Palette className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold">No palette found</h3>
                    <p className="text-gray-500 max-w-md mx-auto">Analyze your photo first to unlock your personalized seasonal color palette.</p>
                    <Link
                        href="/dashboard/analysis"
                        className="inline-block px-8 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 transition-colors"
                    >
                        Analyze Now
                    </Link>
                </div>
            </div>
        );
    }

    const { season, bestColors, neutrals } = profile.palette;

    const getColorTip = (color: string) => {
        const tips: Record<string, string> = {
            'Winter': "This high-contrast jewel tone works best when paired with crisp neutrals like stark black or icy white. Avoid mixing with warm browns or muted earth tones.",
            'Summer': "This soft, muted tone is best for creating elegant, monochromatic looks. Pair with cool greys or soft charcoal for a sophisticated silhouette.",
            'Autumn': "This rich, earthy tone glows when paired with gold accessories and warm creams. Avoid cool silvers or icy blues which can wash you out.",
            'Spring': "This vibrant, clear color is perfect for statement pieces. Pair with warm tans or bright leafy greens for a fresh, energetic look."
        };
        return tips[season as keyof typeof tips] || "A key color for your palette. Use it for statement pieces or as an accent in accessories.";
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                    <h1 className="text-5xl font-heading font-black text-slate-950 tracking-tighter">
                        Your <span className="text-gradient">{season}</span> Palette
                    </h1>
                    <p className="text-slate-600 font-medium text-lg">Curated tones that elevate your natural {profile.undertone} undertones.</p>
                </div>
                <div className="glass-card shadow-sm px-6 py-3 rounded-2xl flex items-center gap-3">
                    <Info className="w-5 h-5 text-violet-600" />
                    <span className="text-sm font-bold text-gray-700">Seasonal Guide</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-10">
                    <div className="glass-card p-10 rounded-[3rem] space-y-8">
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-black tracking-tight text-slate-950">Signature Colors</h3>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Click to view tips</p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
                            {bestColors.map((color, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedColor(color)}
                                    className={`group relative flex flex-col items-center transition-all duration-300 ${selectedColor === color ? 'scale-110' : 'hover:scale-105'}`}
                                >
                                    <div
                                        className={`aspect-square w-full rounded-2xl shadow-xl transition-all duration-300 ${selectedColor === color ? 'ring-4 ring-violet-600 ring-offset-4' : 'border border-white/40'}`}
                                        style={{ backgroundColor: color }}
                                    />
                                    <p className={`text-[10px] font-mono mt-3 uppercase tracking-widest ${selectedColor === color ? 'text-violet-600 font-bold' : 'text-gray-400'}`}>
                                        {color}
                                    </p>
                                </button>
                            ))}
                        </div>

                        {selectedColor && (
                            <div className="p-8 bg-black/5 rounded-3xl border border-white/20 animate-in zoom-in-95 duration-500">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: selectedColor }} />
                                    <h4 className="font-black text-slate-950">Styling Your {selectedColor}</h4>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                                    {getColorTip(selectedColor)}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="glass-card p-10 rounded-[3rem] space-y-8 overflow-hidden relative group">
                        <h3 className="text-2xl font-black tracking-tight text-gray-900">Seasonal Moodboard</h3>
                        <div className="aspect-video relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl">
                            <Image
                                src="/C:/Users/abhay.HP15S/.gemini/antigravity/brain/94230ff6-5880-4f56-89b2-26367e730c02/moodboard_winter_fashion_1767636946763.png"
                                alt="Seasonal Moodboard"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8">
                                <p className="text-xs font-bold text-white/60 uppercase tracking-[0.2em] mb-2">Editor's Pick</p>
                                <h4 className="text-white text-3xl font-black italic">The {season} Aesthetic</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="glass-card p-10 rounded-[3rem] space-y-8">
                        <h3 className="text-2xl font-black tracking-tight text-gray-900">Core Neutrals</h3>
                        <div className="space-y-6">
                            {neutrals.map((color, i) => (
                                <div key={i} className="flex items-center gap-6 group">
                                    <div
                                        className="w-20 h-16 rounded-2xl shadow-lg border-2 border-white group-hover:scale-110 transition-transform duration-300"
                                        style={{ backgroundColor: color }}
                                    />
                                    <div className="flex-1">
                                        <p className="text-sm font-black uppercase text-gray-900">{color}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Capsule Foundation</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gray-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                        <div className="relative z-10 space-y-6">
                            <h3 className="text-3xl font-black tracking-tight italic">Seasonal Insight</h3>
                            <p className="text-slate-300 leading-relaxed text-sm font-medium">
                                {season === 'Winter' && "As a Winter, you shine in high-contrast, bold, and cool colors. Think jewel tones like emerald green and royal blue. Avoid earthy, warm tones that diminish your natural radiance."}
                                {season === 'Summer' && "Summers look best in soft, cool, and muted colors. Pastel blues and rose-pinks are your go-to. Avoid high-contrast or very bright, warm colors."}
                                {season === 'Autumn' && "Autumns are complemented by rich, warm, and earthy tones. Deep oranges and olive greens are perfect. Avoid cool, icy colors."}
                                {season === 'Spring' && "Springs glow in clear, warm, and bright colors. Peach and coral are wonderful. Avoid dark, heavy, or muted cool tones."}
                            </p>
                            <button className="w-full py-4 bg-white/10 backdrop-blur-md rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-white/20 transition-all">
                                View Full Guide
                            </button>
                        </div>
                        <div className="absolute -right-20 -top-20 w-64 h-64 bg-violet-600/30 blur-[100px] rounded-full group-hover:scale-125 transition-transform duration-1000" />
                        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-pink-600/20 blur-[100px] rounded-full group-hover:scale-125 transition-transform duration-1000" />
                    </div>
                </div>
            </div>
        </div>
    );
}
