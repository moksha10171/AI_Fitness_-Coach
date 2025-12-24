# 💪 AI Fitness Coach

An AI-powered fitness assistant built with Next.js that generates personalized workout and diet plans using LLMs. Features voice synthesis and AI image generation for an immersive experience.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Material UI](https://img.shields.io/badge/MUI-v6-blue?logo=mui)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)

---

## 🚀 Features

### 📋 Personalized Plan Generation
- **User Inputs**: Name, Age, Gender, Height, Weight
- **Fitness Profile**: Goal (Weight Loss/Muscle Gain/Maintenance/Endurance), Level (Beginner/Intermediate/Advanced), Location (Gym/Home/Outdoor)
- **Preferences**: Diet (Vegetarian/Non-Veg/Vegan/Keto/Paleo), Medical History, Stress Level

### 🧠 AI-Powered Content
- **Workout Plan** — 7-day schedule with exercises, sets, reps, rest times, warmup/cooldown
- **Diet Plan** — Breakfast, lunch, dinner, snacks with calories and macros
- **Motivation** — AI-generated personalized motivational quotes
- **No Hardcoded Plans** — All content is dynamically generated via external AI API

### 🔊 Voice Features (ElevenLabs + Fallback)
- High-quality text-to-speech using ElevenLabs API
- Automatic fallback to browser speech synthesis
- Play, pause, and stop controls

### 🖼️ AI Image Generation
- Click any exercise or meal to generate realistic visuals
- Powered by Pollinations.ai (free, no API key needed)
- Regenerate option for new variations

### 📱 Responsive Design
- Mobile-first approach with adaptive layouts
- Hamburger menu on mobile devices
- Touch-friendly controls

### 🎨 Modern UI/UX
- Material UI v6 components
- Dark/Light mode toggle
- Framer Motion animations
- Stats summary dashboard
- Warmup/Cooldown chips
- Difficulty level badges

### 💾 Data Features
- **Save Plans** — Local storage persistence with Zustand
- **Plan History** — View, manage, and delete saved plans
- **PDF Export** — Download plans as formatted PDFs
- **User Stats** — BMI, calories, and goals stored with plans

---

## 📁 Project Structure

```
ai_fitness_app/
├── app/
│   ├── api/
│   │   ├── generate-plan/     # AI plan generation (external API)
│   │   └── tts/               # ElevenLabs text-to-speech
│   ├── create-plan/           # Plan creation page
│   ├── my-plans/              # Saved plans history
│   └── page.tsx               # Landing page
├── components/
│   ├── fitness/
│   │   ├── PlanDisplay.tsx    # Workout & Diet display
│   │   ├── UserDetailsForm.tsx # Multi-step input form
│   │   ├── VoiceControl.tsx   # TTS controls
│   │   └── ImageViewer.tsx    # AI image modal
│   └── NavBar.tsx             # Navigation with mobile menu
├── lib/
│   ├── store/
│   │   └── plan-store.ts      # Zustand state management
│   ├── utils/
│   │   └── export.ts          # PDF export utility
│   └── theme.ts               # MUI theme configuration
├── types/
│   └── index.ts               # TypeScript interfaces
└── public/
    └── robots.txt             # SEO configuration
```

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | Next.js 16 (App Router) |
| **UI** | Material UI v6, Framer Motion |
| **Language** | TypeScript |
| **Forms** | React Hook Form, Zod |
| **State** | Zustand with persistence |
| **AI API** | External Backend API |
| **Voice** | ElevenLabs API + Web Speech API |
| **Images** | Pollinations.ai |
| **PDF** | jsPDF + autoTable |

---

## ⚡ Quick Start

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file:

```env
# ElevenLabs TTS (optional - will fallback to browser TTS)
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

---

## 🔌 API Endpoints

### POST `/api/generate-plan`

Generates a personalized fitness plan.

**Request Body:**
```json
{
  "user": {
    "name": "John Doe",
    "age": 28,
    "gender": "male",
    "height": 175,
    "weight": 75,
    "goal": "muscle_gain",
    "level": "intermediate",
    "location": "gym",
    "diet": "non_vegetarian",
    "medical": "None",
    "stressLevel": "moderate"
  }
}
```

**Response:**
```json
{
  "plan": {
    "workoutPlan": { ... },
    "dietPlan": { ... },
    "motivation": "..."
  },
  "user": {
    "bmi": 24.5,
    "targetCalories": 3007
  },
  "meta": {
    "generatedAt": "2024-12-24T10:30:00Z"
  }
}
```

### POST `/api/tts`

Converts text to speech using ElevenLabs.

**Request Body:**
```json
{
  "text": "Your workout plan starts with...",
  "voiceId": "JBFqnCBsd6RMkjVDRZzb"
}
```

**Response:** Audio stream (audio/mpeg)

---

## 🎯 Usage Flow

1. **Landing Page** — Click "Create Your Plan"
2. **Step 1** — Enter personal details (name, age, height, weight)
3. **Step 2** — Select fitness goal, level, and location
4. **Step 3** — Choose diet preference and optional info
5. **Generate** — AI creates personalized plan
6. **View Plan** — Browse workout schedule and diet plan
7. **Actions** — Listen (TTS), Save, Export PDF, or Reset
8. **History** — View saved plans in "My Plans"

---

## 📱 Screenshots

### Plan Display
- Stats summary bar showing workout days, exercises, calories, meals
- Tabbed interface for Workout and Diet plans
- Exercise cards with sets, reps, rest, difficulty badges
- Meal cards with calories, macros, prep time

### Features
- Voice playback with play/pause/stop
- AI image generation for exercises and meals
- PDF export with formatted tables
- Dark/Light mode support

---

## 🔒 Security

- **Rate Limiting** — External API handles rate limits
- **API Key Protection** — Keys stored in environment variables
- **Input Validation** — Zod schema validation on all inputs
- **Error Handling** — Structured error codes and user-friendly messages

---

## 🚧 Future Enhancements

- [ ] User authentication
- [ ] Progress tracking
- [ ] Social sharing
- [ ] Workout timer
- [ ] Nutrition logging
- [ ] Calendar integration

---

## 📄 License

MIT License

---

## 🙏 Credits

- **AI Backend**: External Gemini-powered API
- **Voice**: ElevenLabs
- **Images**: Pollinations.ai
- **UI**: Material UI
- **Animations**: Framer Motion

---

Built with ❤️ using Next.js and AI
