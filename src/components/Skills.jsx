import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Wrench, Users, Languages, Check, Star } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Star },
    { id: 'programming', label: 'Programming & ML', icon: Code },
    { id: 'software', label: 'Reservoir & Mining Software', icon: Database },
    { id: 'productivity', label: 'Productivity & Media', icon: Wrench },
    { id: 'soft', label: 'Soft Skills', icon: Users },
    { id: 'languages', label: 'Languages', icon: Languages },
  ];

  return (
    <section id="skills" className="py-20 bg-[#070F1E] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
            <Code className="w-3.5 h-3.5" />
            <span>TECHNICAL & PROFESSIONAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Toolbox & <span className="gold-gradient-text">Domain Competencies</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Hands-on expertise across petroleum simulation software, data science frameworks, and interpersonal leadership.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0A192F] font-bold shadow-lg shadow-amber-500/20'
                    : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-slate-700/50'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Sections Grid */}
        <div className="space-y-12">
          
          {/* Programming & ML Section */}
          {(activeTab === 'all' || activeTab === 'programming') && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2 font-mono">
                <Code className="w-5 h-5 text-amber-400" />
                <span>Programming & Data Science Workflows</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {skills.programming.map((item, idx) => (
                  <div key={idx} className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-base">{item.name}</span>
                      <span className="text-xs font-mono text-amber-400 font-bold">{item.level}%</span>
                    </div>
                    <p className="text-xs text-slate-300">{item.desc}</p>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: `${item.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Reservoir & Mine Software */}
          {(activeTab === 'all' || activeTab === 'software') && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2 font-mono">
                <Database className="w-5 h-5 text-sky-400" />
                <span>Reservoir & Mine Design Software</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {skills.software.map((item, idx) => (
                  <div key={idx} className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-base">{item.name}</span>
                      <span className="text-xs font-mono text-sky-400 font-bold">{item.level}%</span>
                    </div>
                    <p className="text-xs text-slate-300">{item.desc}</p>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-400 rounded-full" style={{ width: `${item.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Productivity Tools */}
          {(activeTab === 'all' || activeTab === 'productivity') && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2 font-mono">
                <Wrench className="w-5 h-5 text-emerald-400" />
                <span>Productivity & Technical Media Tools</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {skills.productivity.map((item, idx) => (
                  <div key={idx} className="glass-card glass-card-hover rounded-2xl p-5 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-base">{item.name}</span>
                      <span className="text-xs font-mono text-emerald-400 font-bold">{item.level}%</span>
                    </div>
                    <p className="text-xs text-slate-300">{item.desc}</p>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${item.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Soft Skills & Languages Dual Grid */}
          {(activeTab === 'all' || activeTab === 'soft' || activeTab === 'languages') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Soft Skills */}
              {(activeTab === 'all' || activeTab === 'soft') && (
                <div className={`${activeTab === 'soft' ? 'lg:col-span-12' : 'lg:col-span-7'} space-y-4`}>
                  <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2 font-mono">
                    <Users className="w-5 h-5 text-amber-400" />
                    <span>Soft Skills & Professional Leadership</span>
                  </h3>
                  <div className="glass-card rounded-2xl p-6 border border-slate-800">
                    <div className="flex flex-wrap gap-2.5">
                      {skills.softSkills.map((skill, idx) => (
                        <div key={idx} className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-200 text-xs font-medium">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Languages */}
              {(activeTab === 'all' || activeTab === 'languages') && (
                <div className={`${activeTab === 'languages' ? 'lg:col-span-12' : 'lg:col-span-5'} space-y-4`}>
                  <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2 font-mono">
                    <Languages className="w-5 h-5 text-sky-400" />
                    <span>Language Proficiencies</span>
                  </h3>
                  <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3">
                    {skills.languages.map((lang, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                        <span className="font-bold text-white">{lang.name}</span>
                        <span className="px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 font-mono font-medium">
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
