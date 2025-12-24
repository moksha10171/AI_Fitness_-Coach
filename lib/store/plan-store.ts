import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PlanData } from '@/types';

// User metadata saved with each plan
export interface UserMeta {
    name: string;
    bmi?: number;
    bmiCategory?: string;
    targetCalories?: number;
    goal?: string;
    level?: string;
}

export interface SavedPlan {
    id: string;
    createdAt: string;
    plan: PlanData;
    planName: string;
    userMeta?: UserMeta;
}

interface PlanStore {
    savedPlans: SavedPlan[];
    savePlan: (plan: PlanData, userMeta?: UserMeta, customName?: string) => void;
    deletePlan: (id: string) => void;
    getPlan: (id: string) => SavedPlan | undefined;
    clearAllPlans: () => void;
}

export const usePlanStore = create<PlanStore>()(
    persist(
        (set, get) => ({
            savedPlans: [],
            savePlan: (plan, userMeta, customName) => {
                const userName = userMeta?.name || 'User';
                const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                const newPlan: SavedPlan = {
                    id: `plan_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
                    createdAt: new Date().toISOString(),
                    plan,
                    planName: customName || `${userName}'s Plan - ${dateStr}`,
                    userMeta,
                };
                set((state) => ({ savedPlans: [newPlan, ...state.savedPlans] }));
            },
            deletePlan: (id) => {
                set((state) => ({ savedPlans: state.savedPlans.filter((p) => p.id !== id) }));
            },
            getPlan: (id) => get().savedPlans.find((p) => p.id === id),
            clearAllPlans: () => set({ savedPlans: [] }),
        }),
        {
            name: 'ai-fitness-storage',
            version: 2, // Increment to handle migration
        }
    )
);
