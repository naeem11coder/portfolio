import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Mail, MapPin, Award, Database, Cpu, ArrowDownRight, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const { personalInfo } = portfolioData;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-[#070F1E] via-[#0A192F] to-[#0F172A]">
      
      {/* Subtle Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Pills */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>CUET Graduate • {personalInfo.degree}</span>
            </div>

            {/* Name */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none">
                Hi, I'm <span className="gold-gradient-text">{personalInfo.name}</span>
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-medium text-amber-400/90 font-heading">
                {personalInfo.title}
              </p>
            </div>

            {/* Tagline Quote */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-light border-l-2 border-amber-500/60 pl-4 py-1 italic bg-slate-900/30 rounded-r-lg">
              "{personalInfo.tagline}"
            </p>

            {/* Location & Institution Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
                <Award className="w-4 h-4 text-sky-400" />
                <span>CUET B.Sc. CGPA {personalInfo.cgpa}</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0A192F] font-bold text-sm sm:text-base hover:brightness-110 transition-all shadow-lg shadow-amber-500/25 active:scale-95 cursor-pointer"
              >
                <FileText className="w-5 h-5" />
                <span>View Resume (PDF)</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base border border-slate-700 hover:border-amber-500/50 transition-all active:scale-95"
              >
                <Mail className="w-5 h-5 text-amber-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Tech Badges */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/80">
                <div className="text-amber-400 font-mono font-bold text-base">CMG GEM</div>
                <div className="text-[11px] text-slate-400">Reservoir Simulation</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/80">
                <div className="text-sky-400 font-mono font-bold text-base">PINN ML</div>
                <div className="text-[11px] text-slate-400">160x Speedup Model</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/80">
                <div className="text-emerald-400 font-mono font-bold text-base">CO2 CCS</div>
                <div className="text-[11px] text-slate-400">Sequestration Physics</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/80">
                <div className="text-amber-400 font-mono font-bold text-base">SPE Chapter</div>
                <div className="text-[11px] text-slate-400">Ex-President 6268</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Headshot Photo Frame & Technical Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-sm sm:max-w-md w-full">
              
              {/* Outer Decorative Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500/40 via-sky-500/20 to-[#D4AF37]/40 blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt" />

              {/* Headshot Card Wrapper */}
              <div className="relative rounded-2xl bg-slate-900 border border-slate-700/80 p-3 shadow-2xl overflow-hidden">
                <div className="relative rounded-xl overflow-hidden aspect-square bg-slate-800">
                  <img
                    src={personalInfo.headshotUrl}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-transparent opacity-60" />
                </div>

                {/* Overlaid Title Badge */}
                <div className="p-4 bg-slate-900/90 backdrop-blur-md rounded-xl border border-slate-800 mt-3 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-amber-400 font-mono font-semibold uppercase tracking-wider">
                      CUET PME Dept.
                    </div>
                    <div className="text-sm font-bold text-white">
                      Subsurface Engineering & Data Science
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xs">
                    PME
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
