import React from 'react';
import { ShieldCheck, Award, Github, Linkedin, Mail, MapPin, ArrowRight, Server, Cpu, Database, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface HeroProps {
  language: Language;
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ language, onOpenResumeModal }) => {
  const t = TRANSLATIONS[language];

  return (
    <section id="about" className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden">
      
      {/* Background Cloud Graphic Accent */}
      <div className="absolute inset-0 pointer-events-none opacity-10 dark:opacity-20 -z-10">
        <img
          src={PERSONAL_INFO.heroBgImage}
          alt="AWS Cloud Architecture Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/80 dark:via-slate-900/80 to-white dark:to-slate-900"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* AWS Credly Certified Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold shadow-sm">
              <Award className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>{t.certBadge}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <a
                href={PERSONAL_INFO.credlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-900 dark:hover:text-blue-100 transition-colors"
              >
                Verify Badge ↗
              </a>
            </div>

            {/* Title & Name */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="text-lg sm:text-2xl font-medium text-slate-700 dark:text-slate-200">
                {t.heroRole}
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>{PERSONAL_INFO.location}</span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                  Open to Cloud & Backend Roles
                </span>
              </div>
            </div>

            {/* Summary Text */}
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {PERSONAL_INFO.summary}
            </p>

            {/* Core Capability Chips */}
            <div className="pt-2 flex flex-wrap gap-2.5">
              {[
                'Python & Django',
                'AWS EC2 / S3 / RDS',
                'IAM Security Policies',
                'CloudWatch Telemetry',
                'High Availability',
                'RESTful APIs'
              ].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                  {chip}
                </span>
              ))}
            </div>

            {/* Action Buttons & Socials */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <span>{t.viewProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-200 dark:border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <span>{t.contactMe}</span>
              </a>

              {/* Social Links */}
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="Send Email"
                  aria-label="Send Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Avatar & Visual Highlights Card Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group w-full max-w-sm">
              
              {/* Outer Glowing Border Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 rounded-3xl blur-lg opacity-40 group-hover:opacity-60 transition duration-500"></div>

              {/* Main Card Container */}
              <div className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-6">
                
                {/* AWS Certification Emblem Header (No photo) */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800/80 text-center space-y-2.5 shadow-inner">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30 shadow-sm">
                    <Award className="w-6.5 h-6.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white tracking-wide">AWS Certified Cloud Practitioner</h3>
                    <p className="text-[11px] text-slate-300 mt-0.5">Amazon Web Services Credentials</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Validated Credentials</span>
                  </div>
                </div>

                {/* Quick Cloud Infrastructure Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex flex-col">
                    <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 mb-1">
                      <Server className="w-4 h-4" />
                      <span className="text-xs font-semibold">AWS Services</span>
                    </div>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">EC2, S3, RDS</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Cloud Infrastructure</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex flex-col">
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 mb-1">
                      <Cpu className="w-4 h-4" />
                      <span className="text-xs font-semibold">Backend Tech</span>
                    </div>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">Python / Django</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">REST API & MySQL</span>
                  </div>
                </div>

                {/* Bottom Credly Verification Button */}
                <a
                  href={PERSONAL_INFO.credlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800 transition-colors"
                >
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Verify AWS Credly Badge</span>
                </a>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
