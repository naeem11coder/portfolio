import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Cpu, Factory, Award, Target, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personalInfo, about } = portfolioData;

  return (
    <section id="about" className="py-20 bg-[#0A192F] relative overflow-hidden border-t border-slate-800/60">
      
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>PROFILE & ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Bridging Subsurface Physics with <span className="gold-gradient-text">Machine Learning</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Petroleum & Mining Engineering graduate dedicated to computational reservoir modeling, carbon sequestration, and energy production optimization.
          </p>
        </div>

        {/* Top Info Grid: Degree Card + Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* CUET Degree Spotlight Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 border border-amber-500/20 shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-mono font-bold">
                  B.Sc. DEGREE
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {personalInfo.duration}
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  Petroleum & Mining Engineering
                </h3>
                <p className="text-amber-400 font-medium text-sm mt-1">
                  Chittagong University of Engineering and Technology (CUET)
                </p>
              </div>

              {/* CGPA Score Chip */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-mono uppercase">Cumulative GPA</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                    {personalInfo.cgpa}
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
                  First Class Standard
                </div>
              </div>

              {/* Key Competency Checkmarks */}
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Reservoir Simulation (CMG GEM / IMEX)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Physics-Informed Neural Networks (PINN)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Geological & Mine Design (Rockworks)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Refinery Process Operations & Safety (ERL)</span>
                </div>
              </div>
            </div>

            {/* Target Role Footer */}
            <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center gap-3">
              <Target className="w-5 h-5 text-amber-400 shrink-0" />
              <p className="text-xs text-slate-300 font-medium leading-relaxed">
                {about.targetRole}
              </p>
            </div>
          </motion.div>

          {/* Profile Highlights Cards Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {about.highlights.map((item, idx) => {
              const iconMap = {
                Cpu: Cpu,
                CloudRain: Layers,
                Factory: Factory,
                Award: Award
              };
              const IconComp = iconMap[item.icon] || BookOpen;

              return (
                <div 
                  key={idx}
                  className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-amber-400 shadow-md">
                      <IconComp className="w-6 h-6 text-amber-400" />
                    </div>
                    <h4 className="text-lg font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>CUET PME Focus</span>
                    <span className="text-amber-400 font-semibold">Core Expertise</span>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
