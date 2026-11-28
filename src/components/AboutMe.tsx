import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Brain, 
  Code, 
  Sparkles, 
  Compass, 
  Heart, 
  Languages, 
  Camera, 
  BookOpen, 
  CheckCircle2,
  MapPin,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { personalInfo, stats } from '../data/portfolioData';

export const AboutMe: React.FC = () => {
  const highlights = [
    {
      icon: Brain,
      title: 'AI & Computational Intelligence',
      description: 'Specializing in machine learning paradigms, deep learning computer vision with CNNs, and data-driven insight extraction.',
      color: 'from-amber-500 to-orange-600',
      tag: 'Specialization'
    },
    {
      icon: Code,
      title: 'Full Stack Engineering',
      description: 'Building end-to-end web architectures using Next.js, NestJS, PostgreSQL, Prisma ORM, and resilient RESTful APIs.',
      color: 'from-orange-500 to-red-600',
      tag: 'Architecture'
    },
    {
      icon: Award,
      title: 'Academic Diligence',
      description: 'Maintaining a 9.19 CGPA in Computer Science, with strong foundations in Data Structures, Algorithms, and System Design.',
      color: 'from-teal-600 to-emerald-600',
      tag: 'Distinction'
    },
    {
      icon: Sparkles,
      title: 'Creative Problem Solver',
      description: 'Bridging technical logic with intuitive UI/UX design, team leadership, and impactful community initiatives.',
      color: 'from-amber-600 to-teal-700',
      tag: 'Leadership'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white/70">
      {/* Decorative ambient elements */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 rounded-full bg-orange-200/30 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-teal-200/30 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-200">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            Engineering Tomorrow with <span className="text-gradient-warm">Code &amp; Intelligence</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            A deep dive into my academic path, technical focus, and passion for engineering systems that make human lives simpler and healthier.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel p-5 sm:p-6 rounded-2xl text-left border border-orange-200/70 shadow-sm hover:border-orange-400 hover:shadow-md transition-all group"
            >
              <div className="text-3xl sm:text-4xl font-display font-extrabold bg-gradient-to-r from-orange-600 via-amber-600 to-teal-700 bg-clip-text text-transparent group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-gray-900 mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Layout: Story Card & Highlight Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Detailed Story Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-orange-200/80 shadow-md space-y-6">
              
              <div className="flex items-center gap-3 pb-4 border-b border-orange-100">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-md">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-gray-900 text-lg leading-tight">
                    KL University
                  </h3>
                  <p className="text-xs text-orange-700 font-semibold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Vijayawada, Andhra Pradesh (2023–2027)
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  I am a dedicated Computer Science and Engineering undergraduate pursuing my B.Tech with an honors specialization in <strong className="text-gray-900 font-semibold">AI &amp; Computational Intelligence</strong>.
                </p>
                <p>
                  My engineering journey is driven by one central goal: <em>building systems that solve practical, high-stakes human challenges</em>. Whether it is architecting an 8-desk hospital outpatient management platform (OPMS) to optimize clinical wait times or training neural networks to predict realistic color distributions in black-and-white photography, I take pride in end-to-end craftsmanship.
                </p>
                <p>
                  Alongside technical implementation, I actively foster community collaboration, organizing technical workshops and driving initiatives that demystify modern full-stack workflows and AI.
                </p>
              </div>

              {/* Languages Spoken */}
              <div className="pt-4 border-t border-orange-100">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Languages className="w-4 h-4 text-teal-600" />
                  <span>Languages</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.languages.map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 text-orange-800 border border-orange-200"
                    >
                      <span className="font-bold">{item.language}</span>
                      <span className="text-[10px] text-orange-600/80">({item.proficiency})</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Personal Interests */}
              <div className="pt-2">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span>Hobbies &amp; Creative Passions</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.interests.map((hobby, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200/80"
                    >
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right: 4 Core Pillars Cards (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel glass-panel-hover p-6 rounded-3xl border border-orange-200/70 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.color} flex items-center justify-center text-white shadow-md`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                        {item.tag}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-gray-900 text-lg mb-2">
                      {item.title}
                    </h4>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-orange-100/80 flex items-center gap-1.5 text-xs font-semibold text-orange-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Applied in practical projects &amp; academic work</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
