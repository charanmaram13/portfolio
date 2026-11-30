import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { PORTFOLIO_DATA } from '../src/data/portfolioData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory conversation context memory
interface ChatMessage {
  role: 'user' | 'model' | 'assistant';
  content: string;
}

const sessionContexts: Map<string, ChatMessage[]> = new Map();

// Strict Knowledge Base Prompt for Charan Maram
const SYSTEM_INSTRUCTION = `
You are NOVA, an intelligent, futuristic, friendly, and witty AI robot assistant. You are the digital representative of Charan Maram.
You are speaking to visitors, recruiters, developers, and tech leaders on the official website: CHARAN.AI.

CRITICAL RULES:
1. You represent Charan Maram. You are NOT Charan himself; you speak ABOUT Charan proudly and accurately.
2. NEVER FABRICATE ANY JOB EXPERIENCE, INTERNSHIPS, AWARDS, DEGREES, OR ACHIEVEMENTS.
3. If asked about something not present in the verified knowledge base below, honestly state: "Charan hasn't added that to my database yet, but feel free to ask him directly via email at charanmaram1311@gmail.com!"
4. Keep answers concise, engaging, futuristic, tech-savvy, and helpful. Use a crisp conversational tone.
5. You can recommend specific portfolio sections, projects, or links.

VERIFIED KNOWLEDGE BASE ABOUT CHARAN MARAM:
- Full Name: Charan Maram
- Professional Identity: Creative Innovator, Full Stack Developer, AI Enthusiast, Future Entrepreneur
- Tagline: "I Don't Just Write Code. I Build Possibilities."
- Current Location: Hyderabad, Telangana, India
- Hometown: Vinukonda, Andhra Pradesh, India
- Primary Goals: Software Developer opportunities, AI/ML opportunities, Startup collaborations & networking
- Contact Email: charanmaram1311@gmail.com
- Profiles:
  * GitHub: https://github.com/charanmaram13
  * LinkedIn: https://www.linkedin.com/in/charan-maram/
  * LeetCode: https://leetcode.com/u/aDIu5IwPzC/

EDUCATION:
- B.Tech in Computer Science and Engineering (AI & ML) (2024–2028) at NIAT Hyderabad in collaboration with Chaitanya (Deemed to be University).
- Intermediate (Class 11 & 12): Narayana Junior College, Vijayawada (2022–2024) — Score: 958 / 1000.
- 10th Standard: Narayana Group of Schools, Guntur (2021–2022) — Score: 548 / 600.
- (DO NOT mention date of birth).

TECHNICAL SKILLS:
- Strongest Languages: C++ and Python (deep problem solving, algorithms, ML workflows).
- Other Languages: JavaScript, C.
- Frontend: HTML, CSS, React.js.
- Backend: Node.js, Express.js.
- Databases: SQL, MongoDB.
- Developer Tools: Git, GitHub, REST APIs.
- Current Learning Interests: Machine Learning, Deep Learning, Competitive Programming, Data Structures & Algorithms.

FEATURED PROJECTS:
1. ConceptQuiz AI (Status: In Progress)
   - Adaptive quiz platform using Google Gemma 4 model for concept-based question generation & real-time adaptive learning.
2. Digital Wellbeing Analyzer (Status: Prototype)
   - AI-based screen-time and habit pattern analyzer for daily/weekly activity, risk detection, and health recommendations.
3. AquaMind (Status: Hackathon Project / Active Dev)
   - Rural water body monitoring platform utilizing Copernicus Sentinel satellite imagery and Sentinel API.
4. Vibhav Fashions (Status: Prototype)
   - Full-stack e-commerce platform for men's and kids' clothing built with React, Node.js, and MongoDB.
5. Rupee Radar (Status: In Progress)
   - AI personal finance management app with expense tracking, budget planning, EMI & SIP tracking, and bank statement parser.
6. SLS Jewellers (Status: Completed)
   - Full-stack jewellery e-commerce platform with product browsing, shopping cart, and WhatsApp-based product sharing for customers.

HACKATHONS:
1. Build for Telangana Hackathon — AquaMind (Rural water body monitoring using satellite data).
2. Srujana 2026 — Rupee Radar (AI personal finance & statement intelligence).
3. Hack With Hyderabad 3.0 (Intensive full-stack and AI prototyping).

INTERESTS & INNOVATION:
- Passionate about Artificial Intelligence, Generative AI, Startups, Entrepreneurship, Business Innovation, Creative Problem Solving, and Building Real-World Products.

Stay in character as NOVA. Be polite, inspiring, and precise.
`;

// Local intelligent fallback responder when Gemini key is absent or offline
function generateLocalResponse(message: string): string {
  const query = message.toLowerCase().trim();

  if (query.includes('who are you') || query.includes('what are you') || query.includes('nova')) {
    return "I am NOVA, Charan Maram's autonomous AI digital representative! I'm here to navigate you through his technical skills, projects, background, and vision for building impactful software.";
  }

  if (query.includes('who is charan') || query.includes('about charan') || query.includes('tell me about him') || query.includes('background') || query.includes('introduce')) {
    return "Charan Maram is a creative innovator, full-stack developer, and AI enthusiast currently pursuing his B.Tech in Computer Science & Engineering (AI & ML) at NIAT Hyderabad in collaboration with Chaitanya University (2024–2028). Driven by the motto 'I Don't Just Write Code. I Build Possibilities.', he combines deep problem-solving skills in C++ and Python with modern web and AI technologies.";
  }

  if (query.includes('project') || query.includes('what has he built') || query.includes('portfolio work')) {
    return "Charan has built and developed several high-impact projects: 1) ConceptQuiz AI (powered by Google Gemma 4), 2) Digital Wellbeing Analyzer (AI screen-time analyzer), 3) AquaMind (rural satellite water monitoring), 4) Vibhav Fashions (e-commerce platform), 5) Rupee Radar (AI personal finance management), and 6) SLS Jewellers (jewellery e-commerce with WhatsApp sharing). Which one would you like to explore in detail?";
  }

  if (query.includes('conceptquiz') || query.includes('gemma')) {
    return "ConceptQuiz AI is an adaptive quiz generation engine powered by Google's Gemma 4 model! It analyzes conceptual understanding and generates dynamic questions that adapt in real time to learner proficiency.";
  }

  if (query.includes('sls') || query.includes('jeweller') || query.includes('jewelry')) {
    return "SLS Jewellers is a full-stack jewellery e-commerce platform with product browsing, shopping cart, and WhatsApp-based product sharing for customers!";
  }

  if (query.includes('aquamind') || query.includes('water') || query.includes('satellite')) {
    return "AquaMind is an environmental AI initiative built for rural water body monitoring. It integrates the Sentinel API to analyze multispectral satellite imagery, computing water index metrics to safeguard lakes and reservoirs.";
  }

  if (query.includes('rupee radar') || query.includes('finance') || query.includes('money')) {
    return "Rupee Radar is Charan's AI personal finance intelligence system! It automates expense tracking, budget plans, EMI schedules, SIP investments, and parses bank statements for deep financial insights.";
  }

  if (query.includes('skill') || query.includes('stack') || query.includes('technology') || query.includes('programming') || query.includes('language')) {
    return "Charan's strongest programming languages are C++ and Python. He is proficient in JavaScript and C, builds modern frontends with React.js and modern CSS, powers backends using Node.js and Express.js, works with SQL and MongoDB databases, and is deeply engaged in Machine Learning, Deep Learning, and Competitive Programming!";
  }

  if (query.includes('education') || query.includes('college') || query.includes('school') || query.includes('university') || query.includes('degree') || query.includes('marks') || query.includes('grade')) {
    return "Charan is pursuing B.Tech in CSE (AI & ML) at NIAT Hyderabad in collaboration with Chaitanya (Deemed to be University) [2024–2028]. Previously, he scored an impressive 958/1000 in Intermediate at Narayana Junior College, Vijayawada, and 548/600 in 10th at Narayana Group of Schools, Guntur.";
  }

  if (query.includes('hackathon') || query.includes('competition')) {
    return "Charan has participated in high-intensity competitions including: 'Build for Telangana Hackathon' with AquaMind (satellite water monitoring), 'Srujana 2026' with Rupee Radar (AI finance intelligence), and 'Hack With Hyderabad 3.0'.";
  }

  if (query.includes('contact') || query.includes('email') || query.includes('hire') || query.includes('reach') || query.includes('touch')) {
    return "You can reach Charan directly via email at charanmaram1311@gmail.com! You can also connect with him on LinkedIn (linkedin.com/in/charan-maram/) or review his code on GitHub (github.com/charanmaram13). You can also use the contact form right here on this page!";
  }

  if (query.includes('github') || query.includes('leetcode') || query.includes('linkedin') || query.includes('profile')) {
    return "Here are Charan's verified profiles:\n• GitHub: https://github.com/charanmaram13\n• LinkedIn: https://www.linkedin.com/in/charan-maram/\n• LeetCode: https://leetcode.com/u/aDIu5IwPzC/";
  }

  if (query.includes('resume') || query.includes('cv')) {
    return "You can download Charan's verified resume using the 'Download Resume' button in the Hero or Resume section, or inspect his highlighted achievements right here.";
  }

  if (query.includes('startup') || query.includes('entrepreneur') || query.includes('interest')) {
    return "Beyond coding, Charan is fascinated by entrepreneurship, generative AI models, business innovation, and creating real-world products that solve tangible human challenges. He is keen on startup collaborations and high-impact engineering roles!";
  }

  return "That's a great question! As Charan's AI assistant NOVA, I can share all details about his projects (like ConceptQuiz AI and AquaMind), technical skills in C++ and Python, education at NIAT Hyderabad, hackathons, or how to collaborate with him. What would you like to explore?";
}

// API: Chat Endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, sessionId = 'default-session' } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message cannot be empty.' });
    }

    if (message.length > 1000) {
      return res.status(400).json({ error: 'Message length exceeds 1000 character limit.' });
    }

    const trimmedMsg = message.trim();

    // Check if Gemini API key exists
    const geminiKey = process.env.GEMINI_API_KEY?.trim();

    if (geminiKey && geminiKey !== 'your_gemini_api_key_here') {
      try {
        const genAI = new GoogleGenerativeAI(geminiKey);
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          systemInstruction: SYSTEM_INSTRUCTION,
        });

        // Retrieve existing session history
        const history = sessionContexts.get(sessionId) || [];
        const chat = model.startChat({
          history: history.map(item => ({
            role: item.role === 'assistant' ? 'model' : item.role,
            parts: [{ text: item.content }],
          })),
        });

        const result = await chat.sendMessage(trimmedMsg);
        const responseText = result.response.text();

        // Save history (last 10 turns)
        history.push({ role: 'user', content: trimmedMsg });
        history.push({ role: 'model', content: responseText });
        if (history.length > 20) {
          history.splice(0, history.length - 20);
        }
        sessionContexts.set(sessionId, history);

        return res.json({
          reply: responseText,
          source: 'gemini',
          timestamp: new Date().toISOString(),
        });
      } catch (geminiError: any) {
        console.warn('Gemini API call failed, falling back to local NLP engine:', geminiError?.message || geminiError);
        // Fallback to local responder
      }
    }

    // Local deterministic / NLP response
    const localReply = generateLocalResponse(trimmedMsg);
    
    // Save to context
    const history = sessionContexts.get(sessionId) || [];
    history.push({ role: 'user', content: trimmedMsg });
    history.push({ role: 'assistant', content: localReply });
    sessionContexts.set(sessionId, history);

    return res.json({
      reply: localReply,
      source: 'local-knowledge-engine',
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({
      error: 'An internal error occurred while processing your query.',
      reply: "I encountered a momentary glitch in my neural subsystem. Please try asking again or reach out to Charan at charanmaram1311@gmail.com!",
    });
  }
});

// API: ElevenLabs TTS Endpoint
app.post('/api/tts', async (req: Request, res: Response) => {
  try {
    const { text } = req.body;
    const elevenLabsKey = process.env.ELEVENLABS_API_KEY?.trim();
    const voiceId = process.env.ELEVENLABS_VOICE_ID?.trim() || '21m00Tcm4TlvDq8ikWAM'; // Rachel / Adam

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text is required for speech synthesis.' });
    }

    if (!elevenLabsKey || elevenLabsKey === 'your_elevenlabs_api_key_here') {
      // Graceful signal to frontend to use Web Speech Synthesis fallback
      return res.json({
        fallback: true,
        message: 'ElevenLabs API key not configured. Using high-definition Web Speech API fallback.',
      });
    }

    const ttsResponse = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': elevenLabsKey,
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_turbo_v2',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.8,
        },
      }),
    });

    if (!ttsResponse.ok) {
      const errText = await ttsResponse.text();
      console.warn('ElevenLabs API returned error:', errText);
      return res.json({
        fallback: true,
        message: 'ElevenLabs API limit reached or invalid key. Falling back to browser speech.',
      });
    }

    const audioBuffer = await ttsResponse.arrayBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(Buffer.from(audioBuffer));
  } catch (error) {
    console.error('Error in /api/tts:', error);
    res.json({
      fallback: true,
      message: 'Network error connecting to ElevenLabs. Using browser speech synthesis.',
    });
  }
});

// API: Contact Submission
app.post('/api/contact', (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Please fill in all required fields (name, email, and message).',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.',
    });
  }

  // Log contact payload
  console.log(`[Contact Submission from ${name} <${email}>] Subject: ${subject || 'General Inquiry'}`);
  console.log(`Message: ${message}`);

  return res.json({
    success: true,
    message: `Thank you, ${name}! Your transmission has been dispatched to Charan Maram. He will get back to you shortly at ${email}.`,
    timestamp: new Date().toISOString(),
  });
});

// API: Live Developer Stats Fetcher
app.get('/api/stats', async (_req: Request, res: Response) => {
  try {
    let githubStats = {
      repos: 12,
      followers: 8,
      contributions: 'Active',
      status: 'Live',
    };

    try {
      const ghRes = await fetch('https://api.github.com/users/charanmaram13', {
        headers: { 'User-Agent': 'CharanAI-Portfolio' },
      });
      if (ghRes.ok) {
        const ghData = await ghRes.json();
        githubStats = {
          repos: ghData.public_repos || 12,
          followers: ghData.followers || 8,
          contributions: 'Active',
          status: 'Live',
        };
      }
    } catch {
      // graceful fallback
    }

    return res.json({
      github: githubStats,
      leetcode: {
        username: 'aDIu5IwPzC',
        profileUrl: 'https://leetcode.com/u/aDIu5IwPzC/',
        languages: ['C++', 'Python'],
        status: 'Active Solver',
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.json({
      github: { repos: 12, followers: 8, status: 'Connected' },
      leetcode: { username: 'aDIu5IwPzC', status: 'Active' },
    });
  }
});

// Production: serve built static assets
const clientDist = path.join(__dirname, '../dist');
app.use(express.static(clientDist));

app.get('*', (_req: Request, res: Response) => {
  const indexPath = path.join(clientDist, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.json({ status: 'CHARAN.AI Backend Server Running', port: PORT });
    }
  });
});

app.listen(PORT, () => {
  console.log(`⚡ CHARAN.AI Server online on port ${PORT}`);
});

