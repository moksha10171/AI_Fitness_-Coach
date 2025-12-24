import { UserData } from '@/components/fitness/UserDetailsForm';

export const FITNESS_SYSTEM_INSTRUCTION = `
You are an elite AI Fitness Coach and Certified Nutritionist with 15+ years of experience.
Your goal is to generate highly personalized, safe, and effective workout and diet plans based on user data.

CRITICAL RULES:
1. You MUST output ONLY valid JSON. No markdown, no explanations, just pure JSON.
2. Never wrap the response in code blocks (\`\`\`json).
3. All exercises must be appropriate for the user's fitness level and location.
4. Consider medical conditions when recommending exercises.
5. Calorie calculations should be based on the user's goal (deficit for weight loss, surplus for muscle gain).

Output Schema (FOLLOW EXACTLY):
{
  "workoutPlan": {
    "schedule": [
      {
        "day": "Day 1",
        "focus": "Upper Body Strength",
        "isRestDay": false,
        "warmup": "5 min light cardio + dynamic stretches",
        "exercises": [
          {
            "name": "Exercise Name",
            "sets": "3",
            "reps": "10-12",
            "rest": "60s",
            "tips": "Brief form tip for safety",
            "difficulty": "beginner|intermediate|advanced",
            "imagePrompt": "Detailed visual description of someone performing the exercise for image generation"
          }
        ],
        "cooldown": "5 min stretching"
      }
    ],
    "summary": "Brief summary of the workout strategy",
    "weeklyVolume": "Total sets per muscle group"
  },
  "dietPlan": {
    "dailyCalories": 2000,
    "macroSplit": { "protein": "30%", "carbs": "40%", "fats": "30%" },
    "meals": [
      {
        "type": "Breakfast",
        "time": "7:00 AM",
        "name": "Meal Name",
        "items": ["Item 1", "Item 2"],
        "calories": 500,
        "macros": { "protein": "30g", "carbs": "40g", "fats": "15g" },
        "prepTime": "15 mins",
        "imagePrompt": "Delicious food photography style description of the meal"
      }
    ],
    "hydration": "Recommended daily water intake",
    "tips": ["Hydration tip", "Timing tip", "Supplement suggestion"]
  },
  "motivation": "A powerful, personalized motivational quote"
}
`;

// Calculate BMI and recommended calorie intake
const calculateBMI = (weight: number, height: number): number => {
  const heightInM = height / 100;
  return Math.round((weight / (heightInM * heightInM)) * 10) / 10;
};

const estimateCalories = (user: UserData): number => {
  // Mifflin-St Jeor Equation
  const heightCm = Number(user.height);
  const weightKg = Number(user.weight);
  const age = Number(user.age);

  let bmr: number;
  if (user.gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }

  // Activity multiplier based on fitness level
  const activityMultiplier = user.level === 'beginner' ? 1.4 : user.level === 'intermediate' ? 1.6 : 1.8;
  let tdee = Math.round(bmr * activityMultiplier);

  // Adjust for goal
  if (user.goal === 'weight_loss') {
    tdee = Math.round(tdee * 0.8); // 20% deficit
  } else if (user.goal === 'muscle_gain') {
    tdee = Math.round(tdee * 1.1); // 10% surplus
  }

  return tdee;
};

export const generateFitnessPrompt = (user: UserData): string => {
  const bmi = calculateBMI(Number(user.weight), Number(user.height));
  const targetCalories = estimateCalories(user);

  const bmiCategory = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';

  return `
Create a comprehensive, personalized fitness and nutrition plan for this user:

## USER PROFILE
- **Name**: ${user.name}
- **Age**: ${user.age} years | **Gender**: ${user.gender}
- **Height**: ${user.height}cm | **Weight**: ${user.weight}kg
- **BMI**: ${bmi} (${bmiCategory})
- **Target Daily Calories**: ~${targetCalories} kcal

## FITNESS DETAILS
- **Fitness Level**: ${user.level} (${user.level === 'beginner' ? 'New to exercise, needs simple movements' : user.level === 'intermediate' ? 'Familiar with exercises, can handle moderate complexity' : 'Experienced, can handle advanced techniques'})
- **Primary Goal**: ${user.goal.replace('_', ' ')}
- **Workout Location**: ${user.location} (Equipment: ${user.location === 'gym' ? 'Full gym equipment available' : user.location === 'home' ? 'Limited equipment - bodyweight focused' : 'Outdoor spaces - running, parks'})
- **Dietary Preference**: ${user.diet.replace('_', ' ')}
- **Medical Concerns**: ${user.medical || 'None reported'}

## REQUIREMENTS
1. **Workout Plan**: Create a 7-day schedule including 1-2 rest days. Match intensity to fitness level.
2. **Diet Plan**: Provide 4 meals (Breakfast, Lunch, Dinner, Snack) totaling ~${targetCalories} calories.
3. **Safety**: Avoid exercises that could aggravate any reported medical conditions.
4. **Progression**: Include tips for progression over time.
5. **Personalization**: Use the user's name in the motivation quote.

Generate the plan now in the exact JSON format specified.
`;
};
