import React from 'react';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES, EDUCATIONS } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface ExperienceTimelineProps {
  language: Language;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Education</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.expTitle}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.expSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Professional Experience Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Professional Experience
              </h3>
            </div>

            <div className="space-y-6 relative pl-6 border-l-2 border-blue-200 dark:border-blue-900">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative space-y-3 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md">
                  <span className="absolute -left-[31px] top-6 w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-slate-900"></span>
                  
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h4>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {exp.company}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-mono font-medium">
                        <Calendar className="w-3 h-3 text-blue-500" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>{exp.location}</span>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              ))}
            </div>
          </div>

          {/* Education & Training Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Education & AWS Cloud Training
              </h3>
            </div>

            <div className="space-y-6">
              {EDUCATIONS.map((edu) => (
                <div key={edu.id} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-bold">
                      {edu.year}
                    </span>
                  </div>

                  {edu.coursework && (
                    <div className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                      <strong className="text-slate-800 dark:text-slate-200 block mb-1">Coursework:</strong>
                      {edu.coursework}
                    </div>
                  )}

                  {edu.topicsCovered && (
                    <div className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                      <strong className="text-slate-800 dark:text-slate-200 block mb-1">Topics Covered:</strong>
                      {edu.topicsCovered}
                    </div>
                  )}

                  {edu.practicalTraining && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                      💡 Practical Training: {edu.practicalTraining}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
