import React from 'react';
import { Download, Printer, Award, FileText, CheckCircle, X } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATIONS, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    window.open('/api/resume/download', '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 relative animate-fadeIn">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Brian Kipkoech - Professional Resume Document
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download (.TXT/PDF)</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Resume</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted Resume Body */}
        <div className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-6 font-sans text-slate-800 dark:text-slate-200">
          
          {/* Header */}
          <div className="text-center space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              {PERSONAL_INFO.title}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-mono">
              <span>✉️ {PERSONAL_INFO.email}</span>
              <span>📞 {PERSONAL_INFO.phone}</span>
              <span>📍 {PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Certification */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-1">
              Certifications
            </h2>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" />
                AWS Certified Cloud Practitioner
              </span>
              <a href={PERSONAL_INFO.credlyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                Credly Verified ↗
              </a>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-1">
              Professional Experience
            </h2>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-1 text-xs">
                <div className="flex items-baseline justify-between font-bold text-slate-900 dark:text-white">
                  <span>{exp.role} — {exp.company}</span>
                  <span className="font-mono text-slate-500">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-300 pl-1">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-1">
              Education & Cloud Programs
            </h2>
            {EDUCATIONS.map((edu) => (
              <div key={edu.id} className="text-xs space-y-0.5">
                <div className="flex items-baseline justify-between font-bold text-slate-900 dark:text-white">
                  <span>{edu.degree} — {edu.institution}</span>
                  <span className="font-mono text-slate-500">{edu.year}</span>
                </div>
                {edu.coursework && <p className="text-slate-600 dark:text-slate-400">Coursework: {edu.coursework}</p>}
                {edu.topicsCovered && <p className="text-slate-600 dark:text-slate-400">Topics: {edu.topicsCovered}</p>}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-1">
              Cloud & Technical Skills
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <strong className="text-slate-900 dark:text-white block">{cat.title}:</strong>
                  <span className="text-slate-600 dark:text-slate-400">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
