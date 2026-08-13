import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 bg-[#0A192F] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-sky-400 text-xs font-mono font-semibold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC DEGREES & QUALIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Educational <span className="gold-gradient-text">Background</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Consistent academic excellence from high school foundations to university engineering specialization.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`glass-card glass-card-hover rounded-2xl p-6 border flex flex-col justify-between ${
                idx === 0 ? 'border-amber-500/40 bg-gradient-to-b from-[#112240] to-slate-900 shadow-xl' : 'border-slate-800'
              }`}
            >
              <div className="space-y-4">
                
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${
                    idx === 0 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'bg-slate-800 text-sky-400'
                  }`}>
                    {item.grade}
                  </span>
                  <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    {item.duration}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {item.degree}
                  </h3>
                  <p className="text-xs font-semibold text-amber-400 mt-1">
                    {item.institution}
                  </p>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                  {item.notes}
                </p>

              </div>

              <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  {item.location}
                </span>
                {idx === 0 && <span className="text-amber-400 font-bold font-mono">B.Sc. Thesis</span>}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
