import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ClothingCategory = 'Tops' | 'Bottoms' | 'Dresses' | 'Outerwear' | 'Shoes' | 'Accessories';

export interface WardrobeItem {
    id: string;
    name: string;
    category: ClothingCategory;
    color: string; // Hex code
    imageUrl: string;
    tags: string[];
    createdAt: number;
}

interface WardrobeStore {
    items: WardrobeItem[];
    addItem: (item: Omit<WardrobeItem, 'id' | 'createdAt'>) => void;
    removeItem: (id: string) => void;
    updateItem: (id: string, updates: Partial<WardrobeItem>) => void;
}

export const useWardrobeStore = create<WardrobeStore>()(
    persist(
        (set) => ({
            items: [],
            addItem: (item) => set((state) => ({
                items: [
                    ...state.items,
                    {
                        ...item,
                        id: Math.random().toString(36).substring(7),
                        createdAt: Date.now()
                    }
                ]
            })),
            removeItem: (id) => set((state) => ({
                items: state.items.filter((item) => item.id !== id)
            })),
            updateItem: (id, updates) => set((state) => ({
                items: state.items.map((item) => item.id === id ? { ...item, ...updates } : item)
            })),
        }),
        {
            name: 'huefit-wardrobe-storage',
        }
    )
);
