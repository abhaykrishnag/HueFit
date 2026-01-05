import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ColorPalette {
    season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
    bestColors: string[]; // Hex codes
    neutrals: string[];
    avoid: string[];
}

interface UserProfile {
    name: string;
    skinTone: 'Light' | 'Medium' | 'Deep' | null;
    undertone: 'Warm' | 'Cool' | 'Neutral' | null;
    contrast: 'High' | 'Medium' | 'Low' | null;
    palette: ColorPalette | null;
    bodyShape: 'Hourglass' | 'Pear' | 'Apple' | 'Rectangle' | 'Inverted Triangle' | null;
    measurements: {
        bust?: number;
        waist?: number;
        hips?: number;
        shoulders?: number;
    } | null;
    avatarUrl: string | null; // Blob URL
}

interface UserStore {
    profile: UserProfile;
    setProfile: (profile: Partial<UserProfile>) => void;
    resetProfile: () => void;
}

export const useUserStore = create<UserStore>()(
    persist(
        (set) => ({
            profile: {
                name: 'User',
                skinTone: null,
                undertone: null,
                contrast: null,
                palette: null,
                bodyShape: null,
                measurements: null,
                avatarUrl: null,
            },
            setProfile: (newProfile) =>
                set((state) => ({ profile: { ...state.profile, ...newProfile } })),
            resetProfile: () =>
                set({
                    profile: {
                        name: 'User',
                        skinTone: null,
                        undertone: null,
                        contrast: null,
                        palette: null,
                        bodyShape: null,
                        measurements: null,
                        avatarUrl: null,
                    }
                }),
        }),
        {
            name: 'huefit-user-storage',
        }
    )
);
