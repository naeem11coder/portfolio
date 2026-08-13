import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Calendar, User, ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { secondaryProject } = portfolioData;

  return (
    <section id="projects" className="py-20 bg-[#0A192F] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-sky-400 text-xs font-mono font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>SECONDARY RESEARCH & POSTER PRESENTATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Underground Mining & <span className="gold-gradient-text">Material Transport</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Review of industrial conveyor systems, shaft hoisting, and material handling at Barapukuria Coal Mine.
          </p>
        </div>

        {/* Project Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Poster Graphic Left */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-slate-900 group">
              <img 
                src={secondaryProject.image} 
                alt={secondaryProject.title} 
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-500"
              />
              <div className="p-3 bg-slate-900/90 text-xs text-slate-300 border-t border-slate-800 font-mono flex items-center justify-between">
                <span>Barapukuria Coal Mine (BCMCL)</span>
                <span className="text-amber-400 font-semibold">{secondaryProject.type}</span>
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-6 space-y-5">
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-mono font-bold">
                  {secondaryProject.type}
                </span>
                <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {secondaryProject.date}
                </span>
                <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-500" />
                  {secondaryProject.role}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {secondaryProject.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                {secondaryProject.description}
              </p>

              {/* Key Insights List */}
              <div className="space-y-2.5 pt-2">
                <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                  Key Technical Review Findings:
                </h4>
                {secondaryProject.keyInsights.map((insight, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/80">
                {secondaryProject.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 text-xs font-mono">
                    #{tag}
                  </span>
                ))}
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
