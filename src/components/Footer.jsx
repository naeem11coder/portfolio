import React from 'react';
import { ArrowUp, Flame, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personalInfo } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070F1E] border-t border-slate-800 text-slate-400 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-slate-800/80">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#F59E0B] flex items-center justify-center font-bold text-lg text-[#0A192F]">
                <Flame className="w-5 h-5 fill-[#0A192F]" />
              </div>
              <span className="font-heading font-extrabold text-xl text-white">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              Petroleum & Mining Engineering Graduate (CUET). Applying data-driven, physics-informed modeling to subsurface energy challenges.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 flex flex-wrap gap-4 text-xs font-medium">
            <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
            <a href="#thesis" className="hover:text-amber-400 transition-colors">PINN Thesis</a>
            <a href="#projects" className="hover:text-amber-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-amber-400 transition-colors">Skills</a>
            <a href="#training" className="hover:text-amber-400 transition-colors">Training</a>
            <a href="#leadership" className="hover:text-amber-400 transition-colors">Leadership</a>
            <a href="#education" className="hover:text-amber-400 transition-colors">Education</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-3 flex justify-start md:justify-end">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-all border border-slate-700 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-amber-400" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} Muhaiminul Islam. All Rights Reserved.
          </div>
          <div className="font-mono text-[11px] text-slate-500">
            Department of Petroleum and Mining Engineering, CUET
          </div>
        </div>

      </div>
    </footer>
  );
}
