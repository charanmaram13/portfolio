import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Send, Mic, MicOff, Volume2, VolumeX, Bot, User, 
  Sparkles, RefreshCw, MessageSquare 
} from 'lucide-react';
import { soundEngine } from '../utils/audioEngine';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface Message {
  id: string;
  sender: 'nova' | 'user';
  text: string;
  timestamp: string;
  source?: string;
}

interface NovaChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const NovaChatModal: React.FC<NovaChatModalProps> = ({ isOpen, onClose, initialPrompt }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'nova',
      text: "Greetings! I'm NOVA, Charan Maram's autonomous AI assistant. Ask me anything about his technical projects, C++ and Python problem-solving, education at NIAT Hyderabad, or hackathons!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState<string>('');
  const [isHandsFree, setIsHandsFree] = useState(false);
  const isHandsFreeRef = useRef(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    isHandsFreeRef.current = isHandsFree;
  }, [isHandsFree]);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentSubtitle]);

  // Handle initial prompt
  useEffect(() => {
    if (isOpen && initialPrompt) {
      sendMessage(initialPrompt);
    }
  }, [isOpen, initialPrompt]);

  // Sync mute state
  useEffect(() => {
    setIsMuted(soundEngine.getIsMuted());
  }, [isOpen]);

  // Setup Web Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          setIsListening(true);
          soundEngine.setState('listening');
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setInputText(transcript);
            sendMessage(transcript);
          }
        };

        recognition.onerror = () => {
          setIsListening(false);
          soundEngine.setState('idle');
        };

        recognition.onend = () => {
          setIsListening(false);
          if (soundEngine.getState() === 'listening') {
            soundEngine.setState('idle');
          }
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleMic = () => {
    soundEngine.playBeep(900, 0.05);
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please use Google Chrome, Edge, or text input!");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        recognitionRef.current.stop();
      }
    }
  };

  const toggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    soundEngine.playBeep(700, 0.05);
  };

  const sendMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text || isLoading) return;

    soundEngine.playBeep(1100, 0.04);

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);
    soundEngine.setState('thinking');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();
      const replyText = data.reply || "I've received your query. Charan is continually refining my neural pathways!";

      const novaMessage: Message = {
        id: `nova-${Date.now()}`,
        sender: 'nova',
        text: replyText,
        source: data.source,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, novaMessage]);
      setIsLoading(false);

      // Speak response through voice engine
      if (!soundEngine.getIsMuted()) {
        soundEngine.speak(
          replyText,
          (sub) => setCurrentSubtitle(sub),
          () => {
            setCurrentSubtitle('');
            if (isHandsFreeRef.current && recognitionRef.current) {
              setTimeout(() => {
                try {
                  recognitionRef.current.start();
                } catch (e) {}
              }, 400);
            }
          }
        );
      } else {
        soundEngine.setState('idle');
        if (isHandsFreeRef.current && recognitionRef.current) {
          setTimeout(() => {
            try {
              recognitionRef.current.start();
            } catch (e) {}
          }, 400);
        }
      }
    } catch (error) {
      setIsLoading(false);
      soundEngine.setState('idle');
      const errMessage: Message = {
        id: `err-${Date.now()}`,
        sender: 'nova',
        text: "I experienced a temporary network disconnection. But rest assured, you can reach Charan Maram anytime at charanmaram1311@gmail.com!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errMessage]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage(inputText);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/80 backdrop-blur-md">
        {/* Holographic Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl h-[90vh] max-h-[720px] flex flex-col bg-slate-950/95 border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.2)] overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-cyan-500/20 bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl bg-cyan-950/80 border border-cyan-400/50 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <Bot className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white tracking-wide flex items-center gap-2">
                  NOVA <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">AI REPRESENTATIVE</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">Charan Maram Digital Intelligence</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  soundEngine.playBeep(1000, 0.05);
                  setIsHandsFree(!isHandsFree);
                  if (!isHandsFree && !isListening) {
                    toggleMic();
                  }
                }}
                title={isHandsFree ? 'Disable Hands-Free Continuous Mode' : 'Enable Hands-Free Continuous Voice Mode'}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono transition flex items-center gap-1.5 ${
                  isHandsFree
                    ? 'bg-cyan-950/90 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                    : 'bg-slate-900/80 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Mic className={`w-3.5 h-3.5 ${isHandsFree ? 'text-cyan-400 animate-pulse' : ''}`} />
                <span className="hidden sm:inline">{isHandsFree ? 'Hands-Free: ON' : 'Hands-Free'}</span>
              </button>

              <button
                onClick={toggleMute}
                title={isMuted ? 'Unmute NOVA' : 'Mute NOVA'}
                className="p-2 rounded-lg bg-slate-900/80 border border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 transition"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
              </button>
              <button
                onClick={() => {
                  soundEngine.stopSpeech();
                  onClose();
                }}
                className="p-2 rounded-lg bg-slate-900/80 border border-slate-700 hover:border-red-500/50 text-slate-400 hover:text-red-400 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Subtitle Telemetry Bar (When NOVA speaks) */}
          {currentSubtitle && (
            <div className="px-4 py-2 bg-cyan-950/40 border-b border-cyan-500/20 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <p className="text-xs font-mono text-cyan-300 truncate">
                AUDIO SYNC: "{currentSubtitle}"
              </p>
            </div>
          )}

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-sm scrollbar-thin scrollbar-thumb-cyan-500/20">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'nova' && (
                  <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl p-3.5 shadow-md ${
                    msg.sender === 'user'
                      ? 'bg-blue-600/90 text-white rounded-br-xs border border-blue-400/30'
                      : 'bg-slate-900/90 text-slate-200 rounded-bl-xs border border-cyan-500/20 backdrop-blur-md'
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                  <div className="flex items-center justify-between gap-3 mt-1.5 pt-1 border-t border-white/10 text-[10px] text-slate-400 font-mono">
                    <span>{msg.sender === 'nova' ? 'NOVA AI' : 'VISITOR'}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-blue-950 border border-blue-500/40 flex items-center justify-center text-blue-400 flex-shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 text-cyan-400"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/40 flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/80 border border-cyan-500/20 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  <span className="text-xs font-mono text-cyan-300 ml-2">Synthesizing neural response...</span>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Pills */}
          <div className="px-4 py-2 border-t border-cyan-500/10 bg-slate-900/40 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-[10px] font-mono text-cyan-400 whitespace-nowrap">SUGGESTIONS:</span>
            {PORTFOLIO_DATA.nova.quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(q)}
                className="text-xs font-mono whitespace-nowrap px-3 py-1 rounded-full bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 text-cyan-200 transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box & Mic Controls */}
          <div className="p-4 border-t border-cyan-500/20 bg-slate-950">
            <div className="flex items-center gap-2 bg-slate-900/90 rounded-xl border border-cyan-500/30 p-2 focus-within:border-cyan-400 transition shadow-inner">
              <button
                onClick={toggleMic}
                title={isListening ? 'Stop Listening' : 'Voice Input (Microphone)'}
                className={`p-2 rounded-lg transition ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-slate-800 text-cyan-400 hover:bg-slate-700'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? "Listening to your voice..." : "Ask NOVA about Charan's projects, skills, education..."}
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none px-2"
                disabled={isLoading}
              />

              <button
                onClick={() => sendMessage(inputText)}
                disabled={!inputText.trim() || isLoading}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold text-xs tracking-wider uppercase transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
              >
                <span>Transmit</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-slate-500 font-mono">
              <span>Secured backend • Gemini & Speech Enabled</span>
              <span>CHARAN.AI • Verified Information</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

