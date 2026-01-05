"use client";

import { PhotoUpload } from "../../../components/analysis/PhotoUpload";
import { AnalysisResults } from "../../../components/analysis/AnalysisResults";
import { BodyAnalysis } from "../../../components/analysis/BodyAnalysis";
import { useState } from "react";
import { useUserStore } from "@/store/userProfile";
import { Sparkles, Palette, Ruler } from "lucide-react";

export default function AnalysisPage() {
    const { profile } = useUserStore();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [activeTab, setActiveTab] = useState<'color' | 'body'>('color');

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-heading font-bold text-gray-900">Style Analysis</h1>
                <p className="text-gray-500">Discover your perfect colors and silhouettes.</p>
            </div>

            <div className="flex justify-center">
                <div className="bg-white p-1 rounded-2xl border border-gray-100 shadow-sm flex">
                    <button
                        onClick={() => setActiveTab('color')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'color' ? 'bg-violet-600 text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                    >
                        <Palette className="w-5 h-5" />
                        Color Analysis
                    </button>
                    <button
                        onClick={() => setActiveTab('body')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'body' ? 'bg-violet-600 text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                    >
                        <Ruler className="w-5 h-5" />
                        Body Shape
                    </button>
                </div>
            </div>

            {activeTab === 'color' ? (
                <>
                    {!profile.palette && !isAnalyzing ? (
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                            <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50 space-y-4">
                                <PhotoUpload onUpload={() => setIsAnalyzing(true)} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                                <div className="text-center space-y-2">
                                    <div className="w-10 h-10 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-2">1</div>
                                    <h3 className="font-semibold text-sm">Natural Light</h3>
                                    <p className="text-xs text-gray-400">Take your photo in natural daylight for accuracy.</p>
                                </div>
                                <div className="text-center space-y-2">
                                    <div className="w-10 h-10 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-2">2</div>
                                    <h3 className="font-semibold text-sm">No Makeup</h3>
                                    <p className="text-xs text-gray-400">A clean face helps us identify your true skin tone.</p>
                                </div>
                                <div className="text-center space-y-2">
                                    <div className="w-10 h-10 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-2">3</div>
                                    <h3 className="font-semibold text-sm">Neutral Background</h3>
                                    <p className="text-xs text-gray-400">Avoid bold colors in the background.</p>
                                </div>
                            </div>
                        </div>
                    ) : isAnalyzing ? (
                        <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center space-y-6 min-h-[400px]">
                            <div className="relative">
                                <div className="w-24 h-24 border-4 border-violet-100 border-t-violet-600 rounded-full animate-spin"></div>
                                <Sparkles className="w-8 h-8 text-violet-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </div>
                            <div className="text-center space-y-2">
                                <h3 className="text-xl font-bold">Analyzing your features...</h3>
                                <p className="text-gray-500">Extracting color data and identifying undertones.</p>
                            </div>
                        </div>
                    ) : (
                        <AnalysisResults />
                    )}
                </>
            ) : (
                <BodyAnalysis />
            )}
        </div>
    );
}
