import React, { useState, useEffect } from 'react';
import { 
  ArrowDown, 
  Download, 
  Send, 
  Sparkles, 
  Code2, 
  Cpu, 
  Layers, 
  Activity, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  Terminal
} from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const roles = personalInfo.roles;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Animated typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex, roles]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[95vh] pt-28 pb-16 flex items-center overflow-hidden bg-gradient-to-b from-amber-50/70 via-orange-50/40 to-[#FFFDF8]">
      {/* Background Decorative Mesh & Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>
      <div className="ambient-glow-1 -top-24 -left-24 w-96 h-96"></div>
      <div className="ambient-glow-2 top-1/2 -right-32 w-[32rem] h-[32rem]"></div>
      <div className="ambient-glow-1 bottom-10 left-1/3 w-80 h-80 opacity-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100/80 border border-orange-300/80 text-orange-800 text-xs sm:text-sm font-semibold backdrop-blur-sm shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Available for Software Engineering Roles & Summer Internships</span>
              <span className="text-orange-400">|</span>
              <span className="text-orange-700 font-bold">CGPA: 9.19</span>
            </div>

            {/* Greeting & Main Headline */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-orange-600 flex items-center gap-2">
                <span>Hi, I'm Meenakshi Budampati</span>
                <span className="inline-block animate-bounce text-2xl">👋</span>
              </h2>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-gray-900 tracking-tight leading-[1.15]">
                Building <span className="text-gradient-warm">Intelligent Solutions</span> &{' '}
                <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent">Digital Experiences.</span>
              </h1>

              {/* Typewriter text */}
              <div className="h-10 sm:h-12 flex items-center gap-2 text-xl sm:text-2xl font-mono font-semibold text-gray-700">
                <span className="text-orange-500">&gt;</span>
                <span className="text-gray-900 border-b-2 border-orange-500 pb-0.5">
                  {displayedText}
                </span>
                <span className="w-2 h-6 bg-orange-500 animate-pulse inline-block"></span>
              </div>
            </div>

            {/* Introduction paragraph */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl font-normal">
              Computer Science undergraduate at <strong className="text-gray-900 font-semibold">KL University</strong> specializing in{' '}
              <strong className="text-orange-700 font-semibold">AI &amp; Computational Intelligence</strong>. Passionate about building robust full-stack applications with Next.js, NestJS, and PostgreSQL, alongside computer vision and deep learning models that solve real-world problems.
            </p>

            {/* Quick Highlights Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-white/80 border border-orange-200 text-gray-800 shadow-2xs">
                <Layers className="w-3.5 h-3.5 text-orange-600" /> Full Stack (Next.js & NestJS)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-white/80 border border-teal-200 text-gray-800 shadow-2xs">
                <Cpu className="w-3.5 h-3.5 text-teal-600" /> AI & Computer Vision
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-white/80 border border-amber-200 text-gray-800 shadow-2xs">
                <Activity className="w-3.5 h-3.5 text-amber-600" /> 8-Desk Hospital Platform Architect
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-gradient-orange px-6 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenResume}
                className="px-5 py-3.5 rounded-xl font-semibold text-sm bg-white hover:bg-orange-50 text-gray-800 border border-orange-300 shadow-xs hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-orange-600" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-gradient-teal px-5 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links & Trust Indicators */}
            <div className="pt-4 flex items-center gap-6 text-sm text-gray-600">
              <span className="font-medium text-gray-500 text-xs uppercase tracking-wider">Connect:</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-orange-600 font-semibold transition-colors"
              >
                <Github className="w-5 h-5 text-gray-800" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-teal-700 font-semibold transition-colors"
              >
                <Linkedin className="w-5 h-5 text-teal-600" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-orange-600 transition-colors"
              >
                <span>{personalInfo.email}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Visual Portrait & Interactive Code Elements (5 cols) */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            {/* Ambient Background Aura */}
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-orange-400/30 via-amber-300/25 to-teal-400/25 blur-2xl animate-pulse-subtle pointer-events-none"></div>

            {/* Profile Card & Frame */}
            <div className="relative group w-full max-w-sm sm:max-w-md">
              
              {/* Outer Decorative Rings */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-teal-500 rounded-3xl blur-sm opacity-50 group-hover:opacity-80 transition duration-500"></div>

              {/* Main Card Container */}
              <div className="relative rounded-2xl bg-white/85 backdrop-blur-xl border border-orange-200/80 shadow-2xl p-4 sm:p-5">
                
                {/* Photo & Badge */}
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-orange-100/50 to-amber-50 aspect-4/5 flex items-center justify-center shadow-inner">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top rounded-xl group-hover:scale-102 transition-transform duration-500"
                    loading="eager"
                  />

                  {/* Floating Tech Chips around image */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-orange-700 shadow-md border border-orange-200/60 flex items-center gap-1.5 animate-float">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                    <span>Next.js &amp; NestJS</span>
                  </div>

                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-teal-800 shadow-md border border-teal-200/60 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                    <span>AI / CNN Models</span>
                  </div>

                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-amber-700 shadow-md border border-amber-200/60 flex items-center gap-1">
                    <span>⚡ 9.19 CGPA</span>
                  </div>
                </div>

                {/* Profile Caption */}
                <div className="mt-3.5 pt-3 border-t border-orange-100/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="font-bold text-gray-800">Meenakshi Budampati</span>
                  </div>
                  <span className="text-orange-600 font-semibold text-[11px]">KL University • 2027</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
