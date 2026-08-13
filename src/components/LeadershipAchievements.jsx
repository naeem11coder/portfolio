import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Trophy, Star, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function LeadershipAchievements() {
  const { leadership, achievements } = portfolioData;

  return (
    <section id="leadership" className="py-20 bg-[#070F1E] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
            <Trophy className="w-3.5 h-3.5" />
            <span>LEADERSHIP & HONORS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Extracurricular Leadership & <span className="gold-gradient-text">Awards</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Active organizational leadership across student engineering societies, MUN, film, photography, and national competitions.
          </p>
        </div>

        {/* Top Grid: Honors & Awards Showcase */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <span>Key Academic & Contest Honors</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-amber-500/30 relative overflow-hidden bg-gradient-to-br from-slate-900 via-[#112240] to-slate-900"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-bl-full pointer-events-none" />

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-[#D4AF37] text-[#0A192F] flex items-center justify-center font-bold shrink-0 shadow-lg shadow-amber-500/20">
                    <Trophy className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[11px] font-mono font-bold">
                      {item.category}
                    </span>
                    <h4 className="text-lg font-bold text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership Grid */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
            <Users className="w-5 h-5 text-sky-400" />
            <span>Campus Organizational Roles</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-slate-800 text-amber-400 text-xs font-mono font-bold border border-slate-700">
                      {item.tenure}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">CUET Campus</span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-white leading-tight">
                      {item.role}
                    </h4>
                    <p className="text-xs font-semibold text-amber-400 mt-1">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Student Leadership</span>
                  <ChevronRight className="w-4 h-4 text-amber-400" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
