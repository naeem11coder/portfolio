import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedThesis from './components/FeaturedThesis';
import Projects from './components/Projects';
import Skills from './components/Skills';
import TrainingTimeline from './components/TrainingTimeline';
import LeadershipAchievements from './components/LeadershipAchievements';
import Education from './components/Education';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A192F] text-slate-200 font-sans selection:bg-[#D4AF37] selection:text-[#0A192F]">
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />
      
      <main>
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <About />
        <FeaturedThesis />
        <Projects />
        <Skills />
        <TrainingTimeline />
        <LeadershipAchievements />
        <Education />
        <Contact />
      </main>

      <Footer />

      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />
    </div>
  );
}
