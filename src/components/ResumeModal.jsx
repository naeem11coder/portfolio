import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download, Mail, Phone, MapPin, Linkedin, GraduationCap, Award, Briefcase, Code, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { personalInfo, about, featuredThesis, secondaryProject, skills, training, leadership, achievements, education } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-slate-900 border border-slate-700 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-slate-200 p-6 sm:p-10 space-y-8 print:p-0 print:bg-white print:text-black print:max-h-none print:shadow-none"
        >
          
          {/* Header Action Controls (Hidden on Print) */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="text-xs font-mono font-bold text-slate-300">CURRICULUM VITAE — MUHAIMINUL ISLAM</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document */}
          <div className="space-y-8">
            
            {/* Header */}
            <div className="border-b border-slate-800 print:border-slate-300 pb-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-extrabold text-white print:text-black font-heading">
                    {personalInfo.name}
                  </h1>
                  <p className="text-amber-400 print:text-amber-700 font-semibold text-sm mt-1">
                    {personalInfo.title}
                  </p>
                </div>

                <div className="text-xs font-mono text-slate-400 print:text-slate-700 space-y-1 sm:text-right">
                  <div>{personalInfo.email}</div>
                  <div>{personalInfo.phone}</div>
                  <div>{personalInfo.linkedinDisplay}</div>
                  <div>{personalInfo.location}</div>
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider border-b border-slate-800 print:border-slate-300 pb-1">
                Executive Profile Summary
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 print:text-slate-800 leading-relaxed">
                {about.summary} {about.targetRole}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider border-b border-slate-800 print:border-slate-300 pb-1">
                Academic Qualifications
              </h2>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-xs sm:text-sm">
                    <div>
                      <div className="font-bold text-white print:text-black">{edu.degree}</div>
                      <div className="text-amber-400/90 print:text-amber-800 font-medium">{edu.institution}</div>
                      <div className="text-slate-400 print:text-slate-600 text-xs mt-0.5">{edu.notes}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono font-bold text-amber-400 print:text-amber-800">{edu.grade}</div>
                      <div className="text-[11px] text-slate-500">{edu.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Undergraduate Thesis */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider border-b border-slate-800 print:border-slate-300 pb-1">
                Undergraduate Research Thesis
              </h2>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="font-bold text-white print:text-black">
                  "{featuredThesis.title}"
                </div>
                <div className="text-slate-400 print:text-slate-700 text-xs">
                  Supervisor: {featuredThesis.supervisor} ({featuredThesis.supervisorRole}) • Target: {featuredThesis.targetJournal}
                </div>
                <ul className="list-disc pl-4 space-y-1 text-slate-300 print:text-slate-800 text-xs">
                  <li>Built Physics-Informed Neural Network (PINN) embedding van Genuchten capillary pressure models and multiphase CO₂ migration PDEs.</li>
                  <li>Achieved R² ~0.89–0.91 vs ~0.72–0.79 baseline model with ~160x inference speedup over CMG GEM numerical reservoir simulation.</li>
                </ul>
              </div>
            </div>

            {/* Training & Attachments */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider border-b border-slate-800 print:border-slate-300 pb-1">
                Industrial Training & Field Attachments
              </h2>
              <div className="space-y-3">
                {training.map((item, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex justify-between font-bold text-white print:text-black">
                      <span>{item.organization} — {item.role}</span>
                      <span className="font-mono text-slate-400">{item.duration}</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-0.5 text-slate-300 print:text-slate-800">
                      {item.details.map((d, dIdx) => (
                        <li key={dIdx}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider border-b border-slate-800 print:border-slate-300 pb-1">
                Technical Skills & Tools
              </h2>
              <div className="grid grid-cols-2 gap-4 text-xs text-slate-300 print:text-slate-800">
                <div>
                  <strong className="text-white print:text-black">Software & Simulation:</strong> CMG (GEM/IMEX), Rockworks, MS Excel, Adobe Premiere Pro
                </div>
                <div>
                  <strong className="text-white print:text-black">Programming & Data:</strong> Python (ML/PINN), C, PyTorch/TensorFlow, Matplotlib
                </div>
                <div>
                  <strong className="text-white print:text-black">Soft Skills:</strong> Team Leadership, Cross-functional Communication, Problem Solving
                </div>
                <div>
                  <strong className="text-white print:text-black">Languages:</strong> Bengali (Native), English (Professional), Chinese (Beginner)
                </div>
              </div>
            </div>

            {/* Leadership & Honors */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider border-b border-slate-800 print:border-slate-300 pb-1">
                Leadership Roles & Honors
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-slate-800">
                <div>• President, CUET SPE Student Chapter 6268 (2024–2025)</div>
                <div>• Vice President (Logistics), CUET MUN Club (2025–2026)</div>
                <div>• Champion, CUET SPE Presentation Contest (2023)</div>
                <div>• Best Mentor Award, CUET Inter-Department Debate (2023)</div>
              </div>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="border-t border-slate-800 pt-4 flex justify-end print:hidden">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Close Resume View
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
