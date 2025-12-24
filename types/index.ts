export interface Exercise {
    name: string;
    sets: string;
    reps: string;
    rest: string;
    tips: string;
    imagePrompt?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced' | string;
}

export interface WorkoutDay {
    day: string;
    focus: string;
    isRestDay?: boolean;
    warmup?: string;
    cooldown?: string;
    exercises: Exercise[];
}

export interface Meal {
    type: string;
    name: string;
    time?: string;
    items: string[];
    calories: number;
    macros: { protein: string; carbs: string; fats: string };
    prepTime?: string;
    imagePrompt?: string;
}

export interface PlanData {
    workoutPlan: {
        schedule: WorkoutDay[];
        summary: string;
        weeklyVolume?: string;
    };
    dietPlan: {
        dailyCalories?: number;
        macroSplit?: { protein: string; carbs: string; fats: string };
        meals: Meal[];
        hydration?: string;
        tips: string[];
    };
    motivation: string;
}
