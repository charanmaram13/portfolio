# 🚀 CHARAN.AI — Futuristic AI-Powered Developer Portfolio

> **"I Don't Just Write Code. I Build Possibilities."**  
> Official interactive developer portfolio of **Charan Maram**, featuring **NOVA** — an intelligent 3D cybernetic AI representative.

---

## 🌟 Overview & Brand Identity

**CHARAN.AI** is a futuristic, immersive web experience built for **Charan Maram**:
- **Professional Identity:** Creative Innovator, Full Stack Developer, AI Enthusiast, Future Entrepreneur
- **Education:** B.Tech in CSE (AI & ML) (2024–2028), NIAT Hyderabad in collaboration with Chaitanya (Deemed to be University)
- **Strongest Languages:** C++ and Python (DSA, Machine Learning, Systems, Competitive Programming)
- **Digital Representative:** **NOVA** (v2.4) — A 3D interactive AI assistant that welcomes visitors, introduces Charan's background, and answers questions using Google Gemini and natural speech.

---

## 🤖 NOVA — The 3D AI Assistant

NOVA acts as Charan's autonomous digital representative:
- **3D Procedural Cybernetic Humanoid Rig:** Built with Three.js, React Three Fiber, and Drei.
- **Audio-Reactive Mouth & Eyes:** NOVA's mouth grid scales and flexes dynamically with spoken voice syllables.
- **Dynamic State Engine:** Visual and color-coded states for `booting`, `idle`, `listening`, `thinking`, and `speaking`.
- **Head & Gaze Tracking:** NOVA tracks user cursor movement smoothly across the 3D viewport.
- **Dual Conversational Intelligence:**
  1. **Google Gemini API:** Powered by `gemini-1.5-flash` with strict grounding on Charan's verified data.
  2. **Intelligent Local Knowledge Engine Fallback:** Automatically answers questions accurately even if API keys are not supplied.
- **Voice Intelligence:**
  1. **ElevenLabs Natural Voice Integration:** Streams natural AI voice from the backend.
  2. **Web Speech Synthesis Fallback:** Zero-configuration instant voice synthesis.
  3. **Speech-to-Text Recognition:** Speak into your microphone to converse with NOVA.

---

## 📂 Project Structure

```
porftfolio/
├── public/
│   └── resume/
│       └── Charan_Maram_Resume.pdf    # Replaceable PDF resume
├── server/
│   └── index.ts                       # Express backend (Gemini API, ElevenLabs TTS, Contact, Stats)
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx           # Verified education (NIAT Hyderabad, Narayana), philosophy
│   │   ├── ContactSection.tsx         # Validated contact form + NOVA relay
│   │   ├── Footer.tsx                 # Branding, links, copyright
│   │   ├── HackathonsSection.tsx      # AquaMind, Rupee Radar, Hack With Hyderabad 3.0
│   │   ├── HeroSection.tsx            # 3D NOVA stage, vocal briefing, CTAs
│   │   ├── InterestsSection.tsx       # AI, GenAI, Startups, Entrepreneurship
│   │   ├── LoadingScreen.tsx          # Cinematic boot sequence & diagnostics
│   │   ├── Navbar.tsx                 # Sticky navigation, audio toggles, NOVA trigger
│   │   ├── NovaChatModal.tsx          # Conversational chat modal with STT/TTS
│   │   ├── NovaRobot.tsx              # 3D procedural Three.js robot + 2D fallback
│   │   ├── ProfilesSection.tsx        # GitHub, LinkedIn, LeetCode live telemetry
│   │   ├── ProjectsSection.tsx        # 6 holographic projects + details modal
│   │   ├── ResumeModal.tsx            # In-browser CV viewer & download
│   │   └── SkillsSection.tsx          # Interactive skill matrix (C++ & Python highlighted)
│   ├── data/
│   │   └── portfolioData.ts           # Centralized verified data configuration
│   ├── utils/
│   │   └── audioEngine.ts             # Web Audio API ambient music, SFX & voice coordinator
│   ├── App.tsx                        # Master layout
│   ├── main.tsx                       # React DOM entry
│   └── index.css                      # Tailwind & cyberpunk style definitions
├── .env.example                       # Environment variables template
├── package.json                       # Scripts and dependencies
├── tailwind.config.js                 # Cyberpunk futuristic theme tokens
├── tsconfig.json                      # TypeScript configuration
└── vite.config.ts                     # Vite + React configuration with API proxy
```

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React
- **3D Graphics:** Three.js, React Three Fiber, React Three Drei
- **Audio Engine:** Web Audio API (procedural ambient synthesizer drone, futuristic SFX), Web Speech API
- **Backend:** Node.js, Express, Google Generative AI (Gemini), ElevenLabs API
- **Animation & FX:** Canvas Confetti, custom glow and scanline shaders

---

## ⚙️ Setup & Local Development

### 1. Prerequisites
Ensure you have **Node.js 18+** and **npm** installed.

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Open `.env` and configure your API keys (optional — the app works seamlessly with built-in fallbacks if omitted!):
```env
PORT=5000
GEMINI_API_KEY=your_google_gemini_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM
```

### 4. Run Development Server
To run both the backend server and frontend client concurrently:
```bash
npm run dev
```

- **Frontend Client:** [http://localhost:3000](http://localhost:3000)
- **Backend API Server:** [http://localhost:5000](http://localhost:5000)

### 5. Production Build
```bash
npm run build
npm start
```

---

## 📄 Customizing Data & Replacing Resume

1. **Portfolio Content:** Edit `src/data/portfolioData.ts` to update project details, statuses, education, or skills.
2. **Resume PDF:** Place your updated resume file in `public/resume/Charan_Maram_Resume.pdf`. The download link is dynamic and requires no code changes.

---

## 🔒 Security & Guardrails

- **Zero API Key Leakage:** Gemini and ElevenLabs keys are held exclusively on the server in `.env`.
- **Strict Anti-Hallucination Prompting:** NOVA is strictly forbidden from inventing fake jobs, internships, awards, or degrees.
- **Fail-Safe Fallbacks:** The portfolio remains 100% operational even without API keys or WebGL.

---

## 🌐 Author & Connect

**Charan Maram**
- **Email:** [charanmaram1311@gmail.com](mailto:charanmaram1311@gmail.com)
- **GitHub:** [https://github.com/charanmaram13](https://github.com/charanmaram13)
- **LinkedIn:** [https://www.linkedin.com/in/charan-maram/](https://www.linkedin.com/in/charan-maram/)
- **LeetCode:** [https://leetcode.com/u/aDIu5IwPzC/](https://leetcode.com/u/aDIu5IwPzC/)

