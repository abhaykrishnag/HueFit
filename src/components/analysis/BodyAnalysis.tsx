"use client";

import { useUserStore } from "@/store/userProfile";
import { Ruler, Check, Info, HelpCircle } from "lucide-react";
import { useState } from "react";

const bodyShapes = [
    { id: 'Hourglass', desc: 'Balanced shoulders and hips with a defined waist.' },
    { id: 'Pear', desc: 'Hips are wider than shoulders and bust.' },
    { id: 'Apple', desc: 'Weight is carried around the midsection; shoulders and hips are narrower.' },
    { id: 'Rectangle', desc: 'Shoulders, bust, and hips are fairly uniform; little waist definition.' },
    { id: 'Inverted Triangle', desc: 'Shoulders are wider than hips.' },
] as const;

export function BodyAnalysis() {
    const { profile, setProfile } = useUserStore();
    const [step, setStep] = useState<'selection' | 'measurements'>('selection');
    const [tempMeasurements, setTempMeasurements] = useState({
        shoulders: 0,
        bust: 0,
        waist: 0,
        hips: 0
    });

    const handleShapeSelect = (shape: typeof bodyShapes[number]['id']) => {
        setProfile({ bodyShape: shape });
    };

    const handleMeasurementSave = () => {
        setProfile({ measurements: tempMeasurements });
        // Simple logic to guess body shape based on measurements could go here
        // For now, we'll just save the measurements
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-heading font-black text-slate-950">Body Shape Analysis</h2>
                        <p className="text-slate-600 text-sm font-medium">Knowing your shape helps us recommend the best silhouettes for you.</p>
                    </div>
                    <div className="flex bg-gray-100 p-1 rounded-xl">
                        <button
                            onClick={() => setStep('selection')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${step === 'selection' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Visual Selection
                        </button>
                        <button
                            onClick={() => setStep('measurements')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${step === 'measurements' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Precise Measurements
                        </button>
                    </div>
                </div>

                {step === 'selection' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {bodyShapes.map((shape) => (
                            <button
                                key={shape.id}
                                onClick={() => handleShapeSelect(shape.id)}
                                className={`p-6 rounded-2xl border-2 text-left transition-all group ${profile.bodyShape === shape.id
                                    ? 'border-violet-600 bg-violet-50/50'
                                    : 'border-gray-100 hover:border-violet-200 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className={`font-black uppercase tracking-tight ${profile.bodyShape === shape.id ? 'text-violet-900' : 'text-slate-950'}`}>
                                        {shape.id}
                                    </span>
                                    {profile.bodyShape === shape.id && (
                                        <div className="w-5 h-5 bg-violet-600 text-white rounded-full flex items-center justify-center">
                                            <Check className="w-3 h-3" />
                                        </div>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed">{shape.desc}</p>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            {Object.entries(tempMeasurements).map(([key, value]) => (
                                <div key={key} className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 capitalize flex items-center gap-2">
                                        {key} (cm)
                                        <HelpCircle className="w-3 h-3 text-slate-400" />
                                    </label>
                                    <div className="relative">
                                        <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="number"
                                            value={value || ''}
                                            onChange={(e) => setTempMeasurements({ ...tempMeasurements, [key]: Number(e.target.value) })}
                                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none transition-all font-bold text-slate-900 shadow-sm"
                                            placeholder={`Enter ${key}...`}
                                        />
                                    </div>
                                </div>
                            ))}
                            <button
                                onClick={handleMeasurementSave}
                                className="w-full py-4 bg-slate-950 text-white rounded-xl font-black uppercase tracking-widest hover:bg-violet-700 transition-all shadow-lg"
                            >
                                Save Measurements
                            </button>
                        </div>
                        <div className="bg-violet-50/50 p-6 rounded-2xl border border-violet-100 space-y-4">
                            <div className="flex items-center gap-2 text-violet-700">
                                <Info className="w-5 h-5" />
                                <h4 className="font-bold">Why measurements?</h4>
                            </div>
                            <p className="text-sm text-violet-900/70 leading-relaxed">
                                Precise measurements allow our AI to calculate your body proportions mathematically.
                                This ensures high accuracy for virtual try-ons and fit recommendations for individual brands.
                            </p>
                            <div className="pt-4 space-y-3">
                                <div className="flex items-center gap-3 text-xs text-violet-900/60">
                                    <div className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                                    Measure over light clothing or skin
                                </div>
                                <div className="flex items-center gap-3 text-xs text-violet-900/60">
                                    <div className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                                    Keep the tape parallel to the floor
                                </div>
                                <div className="flex items-center gap-3 text-xs text-violet-900/60">
                                    <div className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                                    Stand tall with feet together
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
