import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WorkExperience from './components/WorkExperience';
import FeaturedProjects from './components/FeaturedProjects';
import TechnicalSkills from './components/TechnicalSkills';
import Education from './components/Education';
import Achievements from './components/Achievements';
import PersonalEditorial from './components/PersonalEditorial';
import Footer from './components/Footer';
import AssistantBot from './components/AssistantBot';
import ContactModal from './components/ContactModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B3048] text-[#F2F0E9] font-sans selection:bg-[#B9F12F]/25 selection:text-[#B9F12F]">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main>
        {/* 1. Hero: Obsidian #101B35 split editorial */}
        <Hero onOpenContact={() => setIsContactOpen(true)} />

        {/* 2. About: Warm Ivory #E9EDF5 editorial introduction */}
        <About onOpenContact={() => setIsContactOpen(true)} />

        {/* 3. Experience: Deep Slate #1A2B4C / Obsidian #101B35 Marvedge case-study */}
        <WorkExperience />

        {/* 4. Featured Projects: Alternating large showcases */}
        <FeaturedProjects />

        {/* 5. Technical Skills: Warm Ivory #E9EDF5 capability matrix */}
        <TechnicalSkills />

        {/* 6. Education: Warm Ivory #E9EDF5 editorial academic layout */}
        <Education />

        {/* 7. Achievements & Recognition */}
        <Achievements />

        {/* 8. Beyond The Code (Instagram): Untouched */}
        <PersonalEditorial />
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />

      <AssistantBot />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
