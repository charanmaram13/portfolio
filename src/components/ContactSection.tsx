import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, ArrowUpRight, MessageSquare, Linkedin, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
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
        setStatusMessage({
          type: 'success',
          text: data.message || 'Thank you! Your message has been sent successfully.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatusMessage({
          type: 'error',
          text: data.error || 'Unable to send message right now. Please email directly.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Network error. Please email directly at charanmaram1311@gmail.com.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            Let's Start a <span className="text-[#4169E1]">Conversation</span>
          </h2>
          <p className="mt-3 text-base text-[#6B7280]">
            Whether you have an internship or full-time opportunity, project inquiry, or just want to discuss software and AI, I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl border border-[#E8E8E3] bg-white shadow-xs space-y-6">
              <h3 className="text-lg font-bold text-[#202124] tracking-tight">
                Direct Contact
              </h3>
              
              <div className="space-y-5">
                <a
                  href={`mailto:${PORTFOLIO_DATA.brand.email}`}
                  className="flex items-center gap-4 text-[#202124] hover:text-[#4169E1] transition group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 text-[#4169E1]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Email Address</span>
                    <span className="text-sm font-semibold text-[#202124] group-hover:text-[#4169E1] transition-colors">
                      {PORTFOLIO_DATA.brand.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-[#202124]">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAFAF7] border border-[#E8E8E3] flex items-center justify-center shrink-0 text-[#6B7280]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Location</span>
                    <span className="text-sm font-semibold text-[#202124]">
                      {PORTFOLIO_DATA.brand.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Quick Links */}
              <div className="pt-6 border-t border-[#E8E8E3] flex flex-wrap gap-2.5">
                <a
                  href={PORTFOLIO_DATA.brand.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl border border-[#E8E8E3] hover:border-[#0A66C2] bg-white hover:bg-blue-50/50 text-[#202124] text-xs font-semibold transition inline-flex items-center gap-1.5 shadow-2xs"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-[#6B7280]" />
                </a>

                <a
                  href={PORTFOLIO_DATA.brand.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl border border-[#E8E8E3] hover:border-[#202124] bg-white hover:bg-slate-50 text-[#202124] text-xs font-semibold transition inline-flex items-center gap-1.5 shadow-2xs"
                >
                  <Github className="w-3.5 h-3.5 text-[#202124]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-[#6B7280]" />
                </a>
              </div>
            </div>

            {/* Response Time Callout */}
            <div className="p-6 rounded-2xl bg-white border border-[#E8E8E3] shadow-2xs flex items-center gap-3">
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <p className="text-xs font-medium text-[#6B7280]">
                Quick turnaround time: typically responding within 24 hours.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl border border-[#E8E8E3] bg-white shadow-xs">
              <h3 className="text-xl font-bold text-[#202124] tracking-tight mb-2">
                Send a Direct Message
              </h3>
              <p className="text-sm text-[#6B7280] mb-6">
                Fill in the details below and your note will be delivered straight to my inbox.
              </p>

              {statusMessage && (
                <div className={`p-4 rounded-xl mb-6 flex items-start gap-3 text-xs font-medium ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}>
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] focus:border-[#4169E1] focus:bg-white text-[#202124] text-sm placeholder-[#9CA3AF] focus:outline-none transition shadow-2xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] focus:border-[#4169E1] focus:bg-white text-[#202124] text-sm placeholder-[#9CA3AF] focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity / Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] focus:border-[#4169E1] focus:bg-white text-[#202124] text-sm placeholder-[#9CA3AF] focus:outline-none transition shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your note or question here..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] focus:border-[#4169E1] focus:bg-white text-[#202124] text-sm placeholder-[#9CA3AF] focus:outline-none transition shadow-2xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-[#4169E1] hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-sm transition flex items-center justify-center gap-2 shadow-sm hover:shadow"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
export default ContactSection;
