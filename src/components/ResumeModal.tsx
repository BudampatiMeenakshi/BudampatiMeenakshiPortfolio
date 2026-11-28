import React, { useEffect } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  ExternalLink, 
  FileText, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap,
  Award,
  Layers,
  Cpu,
  CheckCircle2
} from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { personalInfo, educationList, certifications, projects } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Container */}
      <div 
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl border border-orange-200 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-orange-50/80 border-b border-orange-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold text-sm">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-gray-900 text-base leading-tight">
                Meenakshi Budampati — Curriculum Vitae
              </h3>
              <p className="text-[11px] text-gray-500">
                Computer Science &amp; AI Undergraduate
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.png"
              download="Meenakshi_Budampati_Resume.png"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-orange-700 border border-orange-200 hover:bg-orange-100 transition-colors shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-orange-600" />
              <span>Download File</span>
            </a>

            <button
              onClick={handlePrint}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold btn-gradient-orange text-white shadow-2xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 print:p-0 print:overflow-visible">
          
          {/* Header */}
          <div className="border-b-2 border-orange-500 pb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4">
            <div>
              <h1 className="text-3xl font-display font-black text-gray-900 tracking-tight">
                BUDAMPATI MEENAKSHI
              </h1>
              <p className="text-sm font-bold text-orange-600 mt-0.5">
                Computer Science Undergraduate | AI &amp; Computational Intelligence Enthusiast
              </p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-1 gap-x-4 text-xs text-gray-600 mt-3">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-orange-600" />
                  {personalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-orange-600" />
                  {personalInfo.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-orange-600" />
                  Guntur, Andhra Pradesh
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-xs text-right sm:text-right">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-teal-700 font-semibold hover:underline flex items-center gap-1 justify-center sm:justify-end"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>www.linkedin.com/in/budampati-meenakshi-25555631b</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="text-gray-800 font-semibold hover:underline flex items-center gap-1 justify-center sm:justify-end"
              >
                <Github className="w-3.5 h-3.5" />
                <span>github.com/BudampatiMeenakshi</span>
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-orange-700 mb-2 border-b border-orange-200 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs text-gray-700 leading-relaxed text-justify">
              {personalInfo.bio} Seeking a challenging software engineering role across software development, AI/ML, cloud, or data where I can contribute meaningfully, continuously learn, and grow into a high-impact engineer.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-orange-700 mb-3 border-b border-orange-200 pb-1">
              Education
            </h2>
            <div className="space-y-3">
              {educationList.map((edu, i) => (
                <div key={i} className="flex justify-between items-start text-xs">
                  <div>
                    <div className="font-bold text-gray-900">{edu.degree}</div>
                    <div className="text-gray-600 italic">{edu.institution}</div>
                    {edu.specialization && (
                      <div className="text-[11px] text-orange-700">{edu.specialization}</div>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-gray-700">{edu.period}</div>
                    <div className="font-bold text-orange-600">{edu.scoreType}: {edu.score}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Projects */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-orange-700 mb-3 border-b border-orange-200 pb-1">
              Key Projects
            </h2>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="text-xs space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-gray-900 text-sm">{proj.title}</span>
                    <span className="text-[11px] text-gray-500 font-mono">{proj.technologies.slice(0, 4).join(', ')}</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-gray-700">
                    {proj.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-orange-700 mb-2 border-b border-orange-200 pb-1">
              Certifications
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {certifications.map(c => (
                <div key={c.id} className="bg-orange-50/60 p-2 rounded-lg border border-orange-200/60">
                  <div className="font-bold text-gray-900">{c.title}</div>
                  <div className="text-[10px] text-gray-500">{c.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Compact */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-orange-700 mb-2 border-b border-orange-200 pb-1">
              Technical Skillset
            </h2>
            <div className="text-xs text-gray-700 space-y-1">
              <div><strong className="text-gray-900">Programming:</strong> C, Java, Python</div>
              <div><strong className="text-gray-900">Frontend &amp; Web:</strong> HTML, CSS, JavaScript, React.js, Next.js</div>
              <div><strong className="text-gray-900">Backend &amp; APIs:</strong> Node.js, NestJS, REST APIs</div>
              <div><strong className="text-gray-900">Databases:</strong> SQL, PostgreSQL, MySQL, MongoDB, Redis</div>
              <div><strong className="text-gray-900">DevOps &amp; Tools:</strong> Git, GitHub, Docker, GitHub Actions, Postman, Prisma ORM</div>
              <div><strong className="text-gray-900">AI &amp; Data:</strong> Artificial Intelligence, Machine Learning, Data Analysis, OpenCV</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
