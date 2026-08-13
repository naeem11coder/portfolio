import React from 'react';
import { motion } from 'framer-motion';
import { Factory, Compass, ShieldCheck, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function TrainingTimeline() {
  const { training } = portfolioData;

  const iconMap = [Factory, Compass, ShieldCheck];

  return (
    <section id="training" className="py-20 bg-[#0A192F] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-amber-400 text-xs font-mono font-semibold">
            <Factory className="w-3.5 h-3.5" />
            <span>INDUSTRIAL TRAINING & FIELD ATTACHMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Refinery Operations & <span className="gold-gradient-text">Mining Site Visits</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Practical field exposures to downstream oil refining, underground coal extraction, hard rock stoping, and process safety.
          </p>
        </div>

        {/* Timeline Cards Container */}
        <div className="space-y-8 relative">
          
          {/* Vertical Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-6 bottom-6 left-1/2 w-0.5 bg-slate-800 -translate-x-1/2" />

          {training.map((item, idx) => {
            const IconComponent = iconMap[idx % iconMap.length];
            const isEven = idx % 2 === 0;

            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Desktop Central Node Indicator */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-slate-900 border-2 border-amber-500 items-center justify-center text-amber-400 shadow-lg z-20">
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Card Content */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:pr-12' : 'lg:pl-12 lg:col-start-7'}`}>
                  <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-4">
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-mono font-bold">
                        {item.badge}
                      </span>
                      <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        {item.duration}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white leading-snug">
                        {item.organization}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-amber-400 font-medium mt-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{item.location} • {item.role}</span>
                      </div>
                    </div>

                    {/* Detailed bullet list */}
                    <div className="space-y-2 pt-2">
                      {item.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
