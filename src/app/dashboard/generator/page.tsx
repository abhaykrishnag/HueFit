"use client";

import { OutfitGenerator } from "../../../components/wardrobe/OutfitGenerator";

export default function GeneratorPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="space-y-1">
                <h1 className="text-4xl font-heading font-bold text-gray-900">AI Outfit Generator</h1>
                <p className="text-gray-500">Let our stylist create the perfect look for you today.</p>
            </div>

            <OutfitGenerator />
        </div>
    );
}

