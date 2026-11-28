import React, { useState } from 'react';
import { 
  Hospital, 
  Palette, 
  Sparkles, 
  CheckCircle2, 
  Cpu, 
  Sliders,
  Database
} from 'lucide-react';
import { projects } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  // AI Colorization State
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeSample, setActiveSample] = useState<number>(0);

  const samples = [
    {
      id: 'heritage',
      name: 'Heritage Architecture',
      colorImg: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
      description: 'Indian palace architecture with intricate terracotta and sandstone pigmentation.'
    },
    {
      id: 'nature',
      name: 'Vibrant Nature',
      colorImg: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
      description: 'Mountain sunrise exhibiting lush forest foliage and warm atmospheric scattering.'
    },
    {
      id: 'portrait',
      name: 'Portrait & Textiles',
      colorImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      description: 'Skin tone warmth, subtle iris reflections, and textured fabric chrominance.'
    }
  ];

  const opmsProject = projects.find(p => p.id === 'opms')!;
  const aiProject = projects.find(p => p.id === 'ai-colorization')!;

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white/60">
      {/* Background Ambience */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 rounded-full bg-orange-200/25 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 rounded-full bg-teal-200/25 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-200">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            Flagship <span className="text-gradient-warm">Projects &amp; Architectures</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Real-world systems engineered with modern technologies, end-to-end data integrity, and deep learning algorithms.
          </p>
        </div>

        {/* =========================================================================
            FEATURED PROJECT 1: OUTPATIENT MANAGEMENT SYSTEM (OPMS) - HERO CARD
           ========================================================================= */}
        <div className="relative mb-20 rounded-3xl bg-gradient-to-br from-white via-orange-50/50 to-amber-50/40 border-2 border-orange-300/80 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10">
          
          {/* Top Pill / Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-orange-200/70">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-md">
                <Hospital className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 bg-orange-100/90 px-2.5 py-0.5 rounded-full border border-orange-200">
                  Featured Full-Stack Project
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900 mt-1">
                  {opmsProject.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-lg bg-orange-100 text-orange-800 border border-orange-200">
                Production-Grade Architecture
              </span>
            </div>
          </div>

          {/* Description & Metrics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-4">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
                {opmsProject.description}
              </p>

              {/* Technologies Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {opmsProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-bold bg-white text-orange-800 border border-orange-200 shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Highlights List */}
              <div className="space-y-2.5 pt-3">
                {opmsProject.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Metrics in Right Box */}
            <div className="lg:col-span-5 bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-orange-200/80 shadow-md">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-orange-600" />
                <span>System Architecture Metrics</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {opmsProject.metrics?.map((metric, i) => (
                  <div key={i} className="bg-orange-50/70 p-3 rounded-xl border border-orange-200/60 text-left">
                    <div className="text-xl sm:text-2xl font-display font-extrabold text-orange-700">
                      {metric.value}
                    </div>
                    <div className="text-xs font-medium text-gray-600 mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-orange-100 text-xs text-gray-600 leading-relaxed">
                <strong className="text-gray-900 font-semibold">Security &amp; Routing:</strong> Role-Based Access Control (RBAC) guards in NestJS ensure doctors, receptionists, nurses, and lab technicians only access their designated workflows with strict HIPAA-aligned authorization.
              </div>
            </div>
          </div>

          {/* Synchronized 8 Desks Overview */}
          <div className="mt-8 pt-6 border-t border-orange-200/80">
            <h4 className="font-display font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
              <span>Synchronized 8-Desk Clinical Workflow Architecture</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                '1. Patient Registration',
                '2. Triage & Vitals',
                '3. Doctor Consultation OPD',
                '4. Pathology Diagnostic Lab',
                '5. Radiology & Imaging',
                '6. Pharmacy Dispensing',
                '7. Billing & Cashier Desk',
                '8. Hospital Admin & Analytics'
              ].map((desk, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 p-3 rounded-xl border border-orange-200/70 text-xs font-semibold text-gray-800 flex items-center gap-2 shadow-2xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></span>
                  <span className="truncate">{desk}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* =========================================================================
            FEATURED PROJECT 2: AI-BASED IMAGE COLORIZATION (WITH INTERACTIVE SLIDER)
           ========================================================================= */}
        <div className="rounded-3xl bg-gradient-to-br from-white via-teal-50/30 to-amber-50/30 border-2 border-teal-300/70 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10">
          
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-teal-200/70">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md">
                <Palette className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700 bg-teal-100/90 px-2.5 py-0.5 rounded-full border border-teal-200">
                  AI &amp; Computer Vision
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900 mt-1">
                  {aiProject.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-lg bg-teal-100 text-teal-800 border border-teal-200">
                Deep Learning Model
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Technical Description & Deep Learning Pipeline (6 cols) */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
                {aiProject.description}
              </p>

              {/* Technologies Badges */}
              <div className="flex flex-wrap gap-2">
                {aiProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-bold bg-white text-teal-800 border border-teal-200 shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Technical Highlights */}
              <div className="space-y-2.5 pt-2">
                {aiProject.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Pipeline Step Card */}
              <div className="bg-white/80 rounded-2xl p-4 border border-teal-200/80 shadow-xs space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-800 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-teal-600" />
                  <span>CIELAB Color Space Transformation Pipeline</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-gray-100 p-2 rounded-xl border border-gray-200">
                    <div className="font-bold text-gray-900">L* Channel</div>
                    <div className="text-[10px] text-gray-500">Grayscale Lightness</div>
                  </div>
                  <div className="bg-teal-50 p-2 rounded-xl border border-teal-200">
                    <div className="font-bold text-teal-900">CNN Prediction</div>
                    <div className="text-[10px] text-teal-600">a* &amp; b* Chrominance</div>
                  </div>
                  <div className="bg-orange-50 p-2 rounded-xl border border-orange-200">
                    <div className="font-bold text-orange-900">Synthesized RGB</div>
                    <div className="text-[10px] text-orange-600">OpenCV Rendering</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Before / After Colorization Slider (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Sample Selector Tabs */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5 text-teal-600" />
                  <span>Interactive Live Colorization Comparison:</span>
                </span>
                <div className="flex gap-1.5">
                  {samples.map((sample, idx) => (
                    <button
                      key={sample.id}
                      onClick={() => setActiveSample(idx)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                        activeSample === idx
                          ? 'bg-teal-600 text-white shadow-xs'
                          : 'bg-white text-gray-600 hover:bg-teal-50 border border-teal-200'
                      }`}
                    >
                      {sample.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* The Interactive Image Slider Card */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-teal-300 aspect-16/10 select-none group bg-slate-900">
                
                {/* Full Color Image Layer (Underneath) */}
                <img
                  src={samples[activeSample].colorImg}
                  alt="Colorized Output"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Grayscale Image Layer (Clipped to slider position) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={samples[activeSample].colorImg}
                    alt="Grayscale Input"
                    className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-110"
                    style={{ width: '100%', maxWidth: 'none' }}
                  />
                  {/* Subtle Monochrome Grain / Vignette */}
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>

                {/* Vertical Divider Line with Draggable Handle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-ew-resize flex items-center justify-center"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="w-8 h-8 rounded-full bg-white shadow-lg border-2 border-teal-600 flex items-center justify-center text-teal-700 text-xs font-extrabold">
                    ⮂
                  </div>
                </div>

                {/* Overlay Floating Tags */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-md uppercase tracking-wider">
                  Grayscale (L*)
                </div>
                <div className="absolute top-3 right-3 bg-teal-600/90 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-md uppercase tracking-wider">
                  Colorized (L* + a*b*)
                </div>

                {/* Invisible Range Input for Easy Scrubbing */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  aria-label="Colorization comparison slider"
                />
              </div>

              {/* Slider Scrub Control Bar */}
              <div className="flex items-center justify-between text-xs text-gray-500 px-1">
                <span>◀ Drag slider left (More Color)</span>
                <span className="font-bold text-teal-700 font-mono">{sliderPosition}% Split</span>
                <span>Drag right (Original Monochrome) ▶</span>
              </div>

              <p className="text-xs text-gray-600 italic bg-white/60 p-2.5 rounded-xl border border-teal-100">
                "{samples[activeSample].description}"
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
