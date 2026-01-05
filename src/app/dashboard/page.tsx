"use client";

import { useUserStore } from "@/store/userProfile";
import { Palette, Ruler, ArrowRight, Sparkles, Shirt } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    const { profile } = useUserStore();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-heading font-black text-slate-950">Welcome Back, {profile.name}</h2>
                    <p className="text-slate-600 font-medium mt-1">Here is your style overview for today.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Color Analysis Card */}
                <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all group">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Palette className="w-6 h-6" />
                        </div>
                        {profile.palette && (
                            <span className="text-xs font-bold px-3 py-1 bg-green-50 text-green-600 rounded-full">Complete</span>
                        )}
                    </div>
                    <h3 className="font-black text-xl mb-2 text-slate-950">Color Palette</h3>
                    <p className="text-sm text-slate-600 font-medium mb-6">
                        {profile.palette
                            ? `You are a ${profile.palette.season} with ${profile.undertone} undertones.`
                            : "Discover your seasonal colors to always look your best."}
                    </p>
                    <Link
                        href="/dashboard/analysis"
                        className="flex items-center text-sm font-bold text-violet-600 hover:gap-2 transition-all"
                    >
                        {profile.palette ? "View Details" : "Start Analysis"} <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </div>

                {/* Body Shape Card */}
                <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all group">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Ruler className="w-6 h-6" />
                        </div>
                        {profile.bodyShape && (
                            <span className="text-xs font-bold px-3 py-1 bg-green-50 text-green-600 rounded-full">Complete</span>
                        )}
                    </div>
                    <h3 className="font-black text-xl mb-2 text-slate-950">Body Shape</h3>
                    <p className="text-sm text-slate-600 font-medium mb-6">
                        {profile.bodyShape
                            ? `Your detected shape is ${profile.bodyShape}.`
                            : "Understand your proportions for the perfect fit."}
                    </p>
                    <Link
                        href="/dashboard/analysis"
                        className="flex items-center text-sm font-bold text-pink-600 hover:gap-2 transition-all"
                    >
                        {profile.bodyShape ? "View Recommendations" : "Analyze Shape"} <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </div>

                {/* Quick Actions Card */}
                <div className="bg-gray-900 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden">
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <h3 className="font-black text-xl mb-2 text-white">What's Next?</h3>
                            <p className="text-slate-300 text-sm font-medium mb-6">Ready to transform your wardrobe?</p>
                        </div>
                        <div className="space-y-3">
                            <Link
                                href="/dashboard/wardrobe"
                                className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                            >
                                <Shirt className="w-4 h-4" />
                                My Wardrobe
                            </Link>
                            <Link
                                href="/dashboard/generator"
                                className="w-full py-3 bg-violet-600 hover:bg-violet-700 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                            >
                                <Sparkles className="w-4 h-4" />
                                Generate Outfit
                            </Link>
                        </div>
                    </div>
                    <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-violet-600/20 blur-3xl rounded-full" />
                </div>
            </div>

            {/* Daily Inspiration Placeholder */}
            {profile.palette && (
                <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
                    <h3 className="font-bold text-xl mb-6">Style Inspiration for {profile.palette.season}s</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-[3/4] rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300 text-xs">
                                Outfit Look {i}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

