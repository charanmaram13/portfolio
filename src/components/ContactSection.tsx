import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, MapPin, Send, MessageSquare, Bot, 
  Github, Linkedin, CheckCircle2, AlertCircle, RefreshCw 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEngine } from '../utils/audioEngine';

interface ContactSectionProps {
  onOpenChatWithQuery: (query: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenChatWithQuery }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playBeep(1100, 0.04);
    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        soundEngine.playSuccess();
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#00f0ff', '#0070f3', '#39ff14'],
        });
        setStatusMessage({
          type: 'success',
          text: data.message || 'Transmission dispatched successfully to Charan Maram!',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatusMessage({
          type: 'error',
          text: data.error || 'Unable to transmit message. Please email directly.',
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: 'Network transmission timeout. You can email Charan directly at charanmaram1311@gmail.com.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNovaRelay = () => {
    soundEngine.playSuccess();
    const relayQuery = formData.message.trim() 
      ? `Hi NOVA, please relay this inquiry from ${formData.name || 'a visitor'} (${formData.email || 'no email provided'}): "${formData.message}"`
      : "Hi NOVA, I'd like to get in touch with Charan Maram for software engineering opportunities or startup collaborations.";
    onOpenChatWithQuery(relayQuery);
  };

  return (
    <section id="contact" className="relative py-24 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-3">
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>TRANSMISSION PORTAL</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Connect with <span className="text-cyan-400">Charan</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            Have a project in mind, software opportunity, AI research initiative, or startup proposition? Initiate transmission.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Info & NOVA Relay Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Channel Box */}
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-950/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(0,240,255,0.06)] backdrop-blur-md space-y-5">
              <h3 className="font-display text-xl font-bold text-white mb-2">
                Direct Channels
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${PORTFOLIO_DATA.brand.email}`}
                  onClick={() => soundEngine.playBeep(900, 0.04)}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 text-slate-200 hover:text-cyan-300 transition group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Primary Email</span>
                    <span className="text-sm font-mono font-medium text-white group-hover:text-cyan-300">
                      {PORTFOLIO_DATA.brand.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-slate-800/80 border border-slate-700 flex items-center justify-center text-cyan-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Station Location</span>
                    <span className="text-sm font-mono font-medium text-white">
                      {PORTFOLIO_DATA.brand.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Quick Links */}
              <div className="pt-2 flex gap-3">
                <a
                  href={PORTFOLIO_DATA.brand.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/40 text-xs font-mono text-slate-300 hover:text-blue-300 flex items-center justify-center gap-2 transition"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.brand.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-xs font-mono text-slate-300 hover:text-cyan-300 flex items-center justify-center gap-2 transition"
                >
                  <Github className="w-4 h-4 text-white" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* NOVA AI Assisted Contact Experience */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/40 to-slate-950 border border-cyan-500/40 shadow-xl space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-400">
                  <Bot className="w-4 h-4" />
                </div>
                <h4 className="font-display text-sm font-bold text-white tracking-wide">
                  NOVA-Assisted Contact Protocol
                </h4>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Prefer immediate conversational assistance? Instruct NOVA to package your inquiry or answer preliminary queries regarding Charan's availability.
              </p>
              <button
                type="button"
                onClick={handleNovaRelay}
                className="w-full py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-300 text-xs font-mono flex items-center justify-center gap-2 transition"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Ask NOVA to Relay Transmission</span>
              </button>
            </div>

          </div>

          {/* Right Column: Interactive Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/90 border border-cyan-500/30 shadow-[0_0_35px_rgba(0,240,255,0.08)] backdrop-blur-md">
              
              <h3 className="font-display text-xl font-bold text-white mb-2 flex items-center gap-2">
                <span>Direct Dispatch Form</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/30 text-cyan-300">
                  SSL ENCRYPTED
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono mb-6">
                Deliver message directly to Charan's personal inbox with verified transmission.
              </p>

              {statusMessage && (
                <div className={`p-4 rounded-xl mb-6 flex items-start gap-3 text-xs font-mono ${
                  statusMessage.type === 'success'
                    ? 'bg-green-950/60 border border-green-500/40 text-green-300'
                    : 'bg-red-950/60 border border-red-500/40 text-red-300'
                }`}>
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-cyan-400 text-white text-sm font-sans placeholder-slate-600 focus:outline-none transition shadow-inner"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-cyan-400 text-white text-sm font-sans placeholder-slate-600 focus:outline-none transition shadow-inner"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5">
                    Subject / Project Context
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Software Role / AI Collaboration / AquaMind Inquiry"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-cyan-400 text-white text-sm font-sans placeholder-slate-600 focus:outline-none transition shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5">
                    Message Payload *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell Charan about your team, project requirements, or ideas..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-cyan-400 text-white text-sm font-sans placeholder-slate-600 focus:outline-none transition shadow-inner"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold text-xs font-mono tracking-widest uppercase transition flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.3)] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Transmitting Payload...</span>
                    </>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

