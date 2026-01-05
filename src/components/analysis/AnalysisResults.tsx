"use client";

import { useUserStore } from "@/store/userProfile";
import { CheckCircle2, RefreshCcw, LayoutGrid, Palette } from "lucide-react";
import Link from "next/link";

export function AnalysisResults() {
    const { profile, resetProfile } = useUserStore();

    if (!profile.palette) return null;

    const { season, bestColors, neutrals, avoid } = profile.palette;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center space-y-4">
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-black text-slate-950">Analysis Complete!</h2>
                <div className="inline-block px-6 py-3 bg-violet-700 text-white rounded-full font-black text-lg shadow-lg shadow-violet-100">
                    Result: {season} {profile.undertone}
                </div>
                <p className="text-slate-600 max-w-md mx-auto font-medium">
                    Based on your features, you belong to the <span className="font-black text-slate-950">{season}</span> palette.
                    Your skin has <span className="font-black text-slate-950">{profile.undertone}</span> undertones.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Best Colors */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-2">
                        <Palette className="w-6 h-6 text-violet-700" />
                        <h3 className="text-xl font-black text-slate-950">Your Best Colors</h3>
                    </div>
                    <div className="grid grid-cols-5 gap-3">
                        {bestColors.map((color, i) => (
                            <div key={i} className="space-y-2">
                                <div
                                    className="aspect-square rounded-2xl shadow-inner border border-gray-100"
                                    style={{ backgroundColor: color }}
                                />
                                <div className="text-[10px] text-center font-mono text-gray-400 uppercase">{color}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Neutrals */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-2">
                        <LayoutGrid className="w-6 h-6 text-slate-950" />
                        <h3 className="text-xl font-black text-slate-950">Recommended Neutrals</h3>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {neutrals.map((color, i) => (
                            <div key={i} className="flex flex-col items-center gap-2">
                                <div
                                    className="w-full aspect-[4/3] rounded-2xl border border-gray-100"
                                    style={{ backgroundColor: color }}
                                />
                                <div className="text-[10px] font-mono text-gray-400 uppercase">{color}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100 space-y-4">
                <h3 className="text-lg font-bold text-orange-900">Colors to be cautious with</h3>
                <div className="flex flex-wrap gap-4">
                    {avoid.map((color, i) => (
                        <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-orange-200">
                            <div className="w-4 h-4 rounded-full border border-gray-100" style={{ backgroundColor: color }} />
                            <span className="text-xs font-mono text-orange-800 uppercase">{color}</span>
                        </div>
                    ))}
                </div>
                <p className="text-xs text-orange-700/70">
                    These colors might wash you out or clash with your natural undertones.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    href="/dashboard/wardrobe"
                    className="flex-1 py-4 bg-gray-900 text-white rounded-full font-bold text-center hover:bg-gray-800 transition-colors"
                >
                    View Wardrobe Recommendations
                </Link>
                <button
                    onClick={() => resetProfile()}
                    className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-full font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                    <RefreshCcw className="w-5 h-5" />
                    Re-analyze
                </button>
            </div>
        </div>
    );
}
