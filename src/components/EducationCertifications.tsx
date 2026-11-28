import React, { useState } from 'react';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles, 
  Cloud, 
  Database, 
  Code, 
  BookOpen,
  FileBadge
} from 'lucide-react';
import { educationList, certifications } from '../data/portfolioData';

export const EducationCertifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const certIcons: Record<string, any> = {
    Cloud,
    Database,
    Code,
    ShieldCheck
  };

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-orange-50/30 to-[#FFFDF8]">
      {/* Background Blurs */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 rounded-full bg-orange-200/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-teal-200/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-200">
            <Award className="w-3.5 h-3.5 text-orange-600" />
            <span>Academic Rigor &amp; Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            Education &amp; <span className="text-gradient-warm">Certifications</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Solid foundations in computer science theory and industry-recognized certifications across Cloud, Databases, and Full Stack Engineering.
          </p>
        </div>

        {/* Dual Column Layout: Education Timeline (Left) & Certifications (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* =========================================
              LEFT: EDUCATION TIMELINE (6 cols)
             ========================================= */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-orange-200/70">
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-gray-900">
                Academic Background
              </h3>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-orange-200/80">
              {educationList.map((edu, idx) => (
                <div key={idx} className="relative pl-12 group">
                  {/* Timeline Dot */}
                  <div className="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-orange-500 group-hover:scale-125 group-hover:bg-orange-500 transition-all shadow-xs"></div>

                  {/* Education Card */}
                  <div className="glass-panel p-6 rounded-2xl border border-orange-200/70 shadow-sm hover:border-orange-300 transition-all">
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-orange-700 bg-orange-100/90 px-2.5 py-0.5 rounded-full border border-orange-200">
                        {edu.period}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-300/80">
                        <span>{edu.scoreType}:</span>
                        <span className="text-orange-700 font-extrabold text-sm">{edu.score}</span>
                      </div>
                    </div>

                    <h4 className="font-display font-bold text-gray-900 text-lg">
                      {edu.institution}
                    </h4>

                    <p className="text-sm font-semibold text-gray-700 mt-1">
                      {edu.degree}
                    </p>

                    {edu.specialization && (
                      <p className="text-xs text-orange-800 font-medium mt-1 bg-orange-50/80 p-2 rounded-lg border border-orange-200/60">
                        <strong>Specialization:</strong> {edu.specialization}
                      </p>
                    )}

                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{edu.location}</span>
                    </div>

                    {edu.highlights && (
                      <ul className="mt-3 space-y-1.5 pt-3 border-t border-orange-100">
                        {edu.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="text-xs text-gray-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0"></span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {edu.badge && (
                      <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{edu.badge}</span>
                      </div>
                    )}

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* =========================================
              RIGHT: CERTIFICATIONS SECTION (6 cols)
             ========================================= */}
          <div id="certifications" className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-orange-200/70">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900">
                  Verified Industry Certifications
                </h3>
              </div>
              <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                4 Credentials
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert) => {
                const Icon = certIcons[cert.icon] || FileBadge;
                return (
                  <div
                    key={cert.id}
                    className="glass-panel p-5 rounded-2xl border border-orange-200/70 shadow-sm hover:border-orange-400 hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-white border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Verified</span>
                        </span>
                      </div>

                      <h4 className="font-display font-bold text-gray-900 text-sm sm:text-base leading-snug group-hover:text-orange-600 transition-colors">
                        {cert.title}
                      </h4>

                      <p className="text-xs font-semibold text-gray-500 mt-1">
                        {cert.issuer}
                      </p>

                      {/* Verified Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-orange-100">
                        {cert.skillsLearned.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] font-medium bg-white/90 text-gray-700 px-2 py-0.5 rounded border border-orange-100"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-orange-100/70 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-gray-400">Industry Validated</span>
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-600 hover:text-orange-700 transition-colors"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Certification Trust Note */}
            <div className="bg-gradient-to-r from-orange-50 to-teal-50 p-4 rounded-2xl border border-orange-200/80 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-orange-600 shrink-0" />
              <p className="text-xs text-gray-700 leading-relaxed">
                Demonstrated competencies in enterprise Java application development, document database design with MongoDB, cloud fundamentals with AWS, and data governance best practices.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
