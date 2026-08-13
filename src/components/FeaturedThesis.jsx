import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Zap, User, BookOpen, Layers, CheckCircle, ArrowUpRight, ChevronDown, ChevronUp, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function FeaturedThesis() {
  const { featuredThesis } = portfolioData;
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section id="thesis" className="py-20 bg-[#070F1E] relative border-t border-slate-800/80">
      
      {/* Glow highlight */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FEATURED UNDERGRADUATE THESIS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Physics-Informed Neural Network for <span className="gold-gradient-text">CO₂ Plume Migration</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Modeling CO₂ Sequestration Trajectories in Heterogeneous Subsurface Reservoirs with Integrated Capillary Dynamics.
          </p>
        </div>

        {/* Main Featured Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl border border-amber-500/30 shadow-2xl overflow-hidden"
        >
          {/* Header Banner Strip */}
          <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-sky-500/10 p-4 sm:p-6 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-amber-400 font-mono font-semibold uppercase tracking-wider block">
                  Target Publication • Elsevier
                </span>
                <span className="text-sm font-bold text-white">
                  {featuredThesis.targetJournal}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                {featuredThesis.status}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {featuredThesis.title}
                </h3>
                <p className="text-amber-400 font-medium text-sm mt-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-amber-400" />
                  <span>Supervisor: {featuredThesis.supervisor} ({featuredThesis.supervisorRole})</span>
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {featuredThesis.overview}
              </p>

              {/* Performance Metrics Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {featuredThesis.keyMetrics.map((metric, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
                    <div className="text-[11px] text-slate-400 font-mono">{metric.label}</div>
                    <div className="text-xl sm:text-2xl font-extrabold text-amber-400 my-1 font-mono">
                      {metric.value}
                    </div>
                    <div className="text-[10px] text-sky-400 font-semibold uppercase tracking-tight">
                      {metric.badge}
                    </div>
                  </div>
                ))}
              </div>

              {/* R2 Comparison Bar Visualizer */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300">Accuracy Comparison (R² Score)</span>
                  <span className="text-amber-400 font-bold">+15% Accuracy Boost over Baseline</span>
                </div>
                
                {/* PINN Bar */}
                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span className="font-semibold text-amber-400">Physics-Informed Neural Network (PINN)</span>
                    <span className="font-mono text-amber-400 font-bold">R² ~ 0.91</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full w-[91%]" />
                  </div>
                </div>

                {/* Baseline Bar */}
                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>Standard Data-Driven ML Baseline</span>
                    <span className="font-mono">R² ~ 0.75</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-600 rounded-full w-[75%]" />
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {featuredThesis.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 text-xs font-mono">
                    #{tag}
                  </span>
                ))}
              </div>

            </div>

            {/* Right Column: Research Diagram Preview */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative group rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900">
                <img 
                  src={featuredThesis.image} 
                  alt="PINN Thesis Diagram" 
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="p-3 bg-slate-900/90 text-xs text-slate-300 border-t border-slate-800 font-mono flex items-center justify-between">
                  <span>Fig 1. PINN Architecture & CO₂ Plume Heatmap</span>
                  <span className="text-amber-400 font-bold">CMG-GEM Verified</span>
                </div>
              </div>

              <button
                onClick={() => setShowDetails(!showDetails)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-amber-400 font-semibold text-xs sm:text-sm border border-amber-500/30 transition-all cursor-pointer"
              >
                <span>{showDetails ? "Hide Full Technical Methodology" : "View Full Methodology & Physics Equations"}</span>
                {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

          </div>

          {/* Expandable Technical Methodology Section */}
          {showDetails && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.4 }}
              className="bg-slate-950 p-6 sm:p-10 border-t border-slate-800 space-y-6"
            >
              <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                <span>Technical Implementation & PDE Formulations</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
                <div className="space-y-3">
                  <h5 className="font-semibold text-amber-400 text-sm">Governing Equations & Physics Residual</h5>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    The PINN embeds the two-phase multiphase flow equation for CO₂ saturation ($S_g$) and pressure ($P_g$) incorporating Darcy's law and capillary pressure functions ($P_c(S_w)$):
                  </p>
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-amber-300">
                    <div>P_c(S_w) = P_0 \cdot \left[ S_e^{-1/m} - 1 \right]^{1-m}</div>
                    <div className="text-[11px] text-slate-400 mt-1">van Genuchten Capillary Pressure Model</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h5 className="font-semibold text-sky-400 text-sm">Key Research Deliverables</h5>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {featuredThesis.technicalHighlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

        </motion.div>

      </div>
    </section>
  );
}
