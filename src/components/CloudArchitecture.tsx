import React, { useState } from 'react';
import { Server, Database, Shield, Activity, HardDrive, Cpu, Radio, CheckCircle, Info, RefreshCw } from 'lucide-react';
import { ARCHITECTURE_NODES } from '../data/portfolioData';
import { CloudNode, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface CloudArchitectureProps {
  language: Language;
}

export const CloudArchitecture: React.FC<CloudArchitectureProps> = ({ language }) => {
  const [selectedNode, setSelectedNode] = useState<CloudNode>(ARCHITECTURE_NODES[1]); // Default EC2
  const [activeTraffic, setActiveTraffic] = useState(true);
  const t = TRANSLATIONS[language];

  const getIcon = (type: CloudNode['type']) => {
    switch (type) {
      case 'compute': return <Cpu className="w-5 h-5 text-blue-500" />;
      case 'database': return <Database className="w-5 h-5 text-indigo-500" />;
      case 'storage': return <HardDrive className="w-5 h-5 text-emerald-500" />;
      case 'security': return <Shield className="w-5 h-5 text-amber-500" />;
      case 'monitoring': return <Activity className="w-5 h-5 text-rose-500" />;
      case 'networking': return <Radio className="w-5 h-5 text-cyan-500" />;
    }
  };

  return (
    <section id="architecture" className="py-16 bg-slate-50/50 dark:bg-slate-900/50 border-y border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-semibold">
            <Server className="w-3.5 h-3.5" />
            <span>AWS Infrastructure Visualization</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.archTitle}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            {t.archSubtitle}
          </p>
        </div>

        {/* Interactive Architecture Console Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Visual Diagram Board (8 Cols) */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-6 relative overflow-hidden">
            
            {/* Top Toolbar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-xs text-slate-500">
              <div className="flex items-center gap-2 font-mono">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>AWS VPC: 10.0.0.0/16 (us-east-1)</span>
              </div>

              <button
                onClick={() => setActiveTraffic(!activeTraffic)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${activeTraffic ? 'animate-spin' : ''}`} />
                <span>{activeTraffic ? 'Traffic Stream Active' : 'Simulation Paused'}</span>
              </button>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
              
              {ARCHITECTURE_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`group text-left p-4 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isSelected
                        ? 'bg-blue-50/90 dark:bg-blue-950/70 border-blue-500 shadow-md ring-1 ring-blue-500'
                        : 'bg-slate-50/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-200/60 dark:border-slate-700/60">
                        {getIcon(node.type)}
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800">
                        {node.latencyMs}ms
                      </span>
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {node.name}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      {node.awsService}
                    </p>
                  </button>
                );
              })}

            </div>

            {/* Realtime Flow Status Line */}
            <div className="p-3 rounded-xl bg-slate-900 text-slate-300 text-xs font-mono flex items-center justify-between border border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
                <span>Active Backend Connection: Django REST API &lt;-&gt; Amazon RDS (MySQL)</span>
              </div>
              <span className="text-emerald-400 font-bold">100% Uptime</span>
            </div>

          </div>

          {/* Node Inspector Panel (4 Cols) */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
                {getIcon(selectedNode.type)}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {selectedNode.name}
                </h3>
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  {selectedNode.awsService}
                </span>
              </div>
            </div>

            {/* Node Specifications */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Configuration & Details
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                {selectedNode.details}
              </p>
            </div>

            {/* Live Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block">Health Status</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Healthy & Synced</span>
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block">Network Latency</span>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono mt-1 block">
                  {selectedNode.latencyMs} ms
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/40 text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              <span>Brian configures IAM policies, Amazon S3 static storage, and CloudWatch performance alarms directly for this architecture pattern.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
