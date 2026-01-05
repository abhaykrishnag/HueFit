"use client";

import { Upload, X, ImagePlus } from "lucide-react";
import { useState, useRef } from "react";
import Image from "next/image";
import { useUserStore } from "@/store/userProfile";

interface PhotoUploadProps {
    onUpload: () => void;
}

export function PhotoUpload({ onUpload }: PhotoUploadProps) {
    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { setProfile } = useUserStore();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setPreview(url);
            setProfile({ avatarUrl: url });
        }
    };

    const handleAnalyze = () => {
        if (!preview) return;

        onUpload();

        const img = new (window as any).Image();
        img.src = preview;
        img.crossOrigin = "Anonymous";

        img.onload = () => {
            try {
                const ColorThief = (require('color-thief-browser') as any);
                const colorThief = new ColorThief();
                const dominantColor = colorThief.getColor(img);
                const rgb = `rgb(${dominantColor[0]}, ${dominantColor[1]}, ${dominantColor[2]})`;

                // Deterministic mock logic based on the dominant color
                const isWarm = (dominantColor[0] * 0.299 + dominantColor[1] * 0.587 + dominantColor[2] * 0.114) > 128;

                setTimeout(() => {
                    setProfile({
                        skinTone: dominantColor[0] > 200 ? 'Light' : dominantColor[0] > 100 ? 'Medium' : 'Deep',
                        undertone: isWarm ? 'Warm' : 'Cool',
                        contrast: dominantColor[1] > 150 ? 'High' : 'Medium',
                        palette: {
                            season: isWarm ? 'Autumn' : 'Winter',
                            bestColors: [rgb, '#FFFFFF', '#0047AB', '#C70039', '#FFD700'],
                            neutrals: ['#000000', '#F5F5F5', '#808080'],
                            avoid: ['#F5F5DC', '#FF7F50', '#DAA520']
                        }
                    });
                }, 3000);
            } catch (error) {
                console.error("Color analysis failed", error);
                // Fallback to mock
                setTimeout(() => {
                    setProfile({
                        skinTone: 'Medium',
                        undertone: 'Cool',
                        contrast: 'High',
                        palette: {
                            season: 'Winter',
                            bestColors: ['#1A1A1A', '#FFFFFF', '#0047AB', '#C70039', '#FFD700'],
                            neutrals: ['#000000', '#F5F5F5', '#808080'],
                            avoid: ['#F5F5DC', '#FF7F50', '#DAA520']
                        }
                    });
                }, 3000);
            }
        };
    };

    return (
        <div className="w-full max-w-md mx-auto space-y-6">
            {!preview ? (
                <div
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-3xl bg-white hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                    <div className="w-16 h-16 bg-violet-50 text-violet-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Upload className="w-8 h-8" />
                    </div>
                    <p className="text-gray-600 font-medium">Click or drag photo</p>
                    <p className="text-gray-400 text-xs mt-1">PNG, JPG up to 10MB</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="relative aspect-square rounded-3xl overflow-hidden border-4 border-white shadow-lg">
                        <Image
                            src={preview}
                            alt="Preview"
                            fill
                            className="object-cover"
                        />
                        <button
                            onClick={() => setPreview(null)}
                            className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        className="w-full py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                    >
                        Start AI Analysis
                        <ImagePlus className="w-5 h-5" />
                    </button>
                </div>
            )}

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
            />
        </div>
    );
}
