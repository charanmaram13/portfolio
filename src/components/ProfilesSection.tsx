import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Code, ExternalLink, Activity, CheckCircle, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEngine } from '../utils/audioEngine';

export const ProfilesSection: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setIsLoadingStats(false);
      })
      .catch(() => {
        setIsLoadingStats(false);
      });
  }, []);

  return (
    <section id="profiles" className="relative py-24 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-3">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>DEVELOPER ECOSYSTEM TELEMETRY</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Verified <span className="text-cyan-400">Coding Profiles</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            Inspect Charan's real-time commits, open-source repositories, professional updates, and algorithmic problem-solving logs.
          </p>
        </div>

        {/* 3 Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-7 rounded-2xl bg-slate-950/80 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 flex flex-col justify-between shadow-[0_0_30px_rgba(0,240,255,0.08)] hover:shadow-[0_0_35px_rgba(0,240,255,0.2)] hover:-translate-y-1 backdrop-blur-md"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white">
                  <Github className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>CONNECTED</span>
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-1">
                GitHub
              </h3>
              <p className="text-xs font-mono text-cyan-400 mb-3">
                @{PORTFOLIO_DATA.codingProfiles.github.username}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {PORTFOLIO_DATA.codingProfiles.github.highlights}
              </p>

              {/* Stats Box */}
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs font-mono space-y-1.5 mb-4">
                <div className="flex justify-between text-slate-400">
                  <span>Public Repositories:</span>
                  <span className="text-cyan-300 font-bold">{stats?.github?.repos || '12+'}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Repository State:</span>
                  <span className="text-green-400 font-bold">Synchronized</span>
                </div>
              </div>
            </div>

            <a
              href={PORTFOLIO_DATA.codingProfiles.github.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playBeep(1000, 0.04)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-xs font-mono text-slate-200 hover:text-cyan-300 flex items-center justify-center gap-2 transition"
            >
              <span>Explore GitHub Repos</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-7 rounded-2xl bg-slate-950/80 border border-blue-500/30 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between shadow-[0_0_30px_rgba(0,112,243,0.08)] hover:shadow-[0_0_35px_rgba(0,112,243,0.2)] hover:-translate-y-1 backdrop-blur-md"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-400">
                  <Linkedin className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-blue-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  <span>NETWORK</span>
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-1">
                LinkedIn
              </h3>
              <p className="text-xs font-mono text-blue-400 mb-3">
                in/{PORTFOLIO_DATA.codingProfiles.linkedin.username}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {PORTFOLIO_DATA.codingProfiles.linkedin.highlights}
              </p>

              {/* Details Box */}
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs font-mono space-y-1.5 mb-4">
                <div className="flex justify-between text-slate-400">
                  <span>Current Focus:</span>
                  <span className="text-blue-300 font-bold">Full Stack & AI/ML</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Open To:</span>
                  <span className="text-green-400 font-bold">Collabs & Opps</span>
                </div>
              </div>
            </div>

            <a
              href={PORTFOLIO_DATA.codingProfiles.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playBeep(1000, 0.04)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-blue-400 text-xs font-mono text-slate-200 hover:text-blue-300 flex items-center justify-center gap-2 transition"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-7 rounded-2xl bg-slate-950/80 border border-yellow-500/30 hover:border-yellow-400 transition-all duration-300 flex flex-col justify-between shadow-[0_0_30px_rgba(255,215,0,0.08)] hover:shadow-[0_0_35px_rgba(255,215,0,0.2)] hover:-translate-y-1 backdrop-blur-md"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-yellow-400">
                  <Code className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-yellow-950 border border-yellow-500/30 text-yellow-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                  <span>ALGORITHMS</span>
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-1">
                LeetCode
              </h3>
              <p className="text-xs font-mono text-yellow-400 mb-3">
                u/{PORTFOLIO_DATA.codingProfiles.leetcode.username}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {PORTFOLIO_DATA.codingProfiles.leetcode.highlights}
              </p>

              {/* Stats Box */}
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs font-mono space-y-1.5 mb-4">
                <div className="flex justify-between text-slate-400">
                  <span>Primary Languages:</span>
                  <span className="text-yellow-300 font-bold">C++ & Python</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Core Focus:</span>
                  <span className="text-green-400 font-bold">DSA & Optimization</span>
                </div>
              </div>
            </div>

            <a
              href={PORTFOLIO_DATA.codingProfiles.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playBeep(1000, 0.04)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-yellow-400 text-xs font-mono text-slate-200 hover:text-yellow-300 flex items-center justify-center gap-2 transition"
            >
              <span>View LeetCode Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

