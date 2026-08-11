import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Globe,
  Lock,
  Activity,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  FileCode,
  Zap,
} from 'lucide-react';
import { ActiveTab, RiskAnalysisResult } from '../types';
import { INITIAL_SCAN_HISTORY } from '../data/simulatedData';

interface SecurityDashboardProps {
  setActiveTab: (tab: ActiveTab) => void;
  onInspectTarget: (result: RiskAnalysisResult) => void;
}

export const SecurityDashboard: React.FC<SecurityDashboardProps> = ({
  setActiveTab,
  onInspectTarget,
}) => {
  const stats = [
    { label: 'Total Links & Files Scanned', value: '1,284', icon: Globe, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { label: 'High Risks Intercepted', value: '42', icon: ShieldAlert, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    { label: 'Clean Links Verified', value: '1,146', icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Malware APKs Blocked', value: '96', icon: Smartphone, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-slate-900 border border-slate-800 rounded-2xl relative overflow-hidden">
        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Gateway Active</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">VirtualMe Security Command Center</h2>
          <p className="text-xs text-slate-400">Monitoring real-time link threats, messaging sandboxes, and APK payload execution.</p>
        </div>

        <button
          onClick={() => setActiveTab('gateway')}
          className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-950/50 transition-all shrink-0 relative z-10"
        >
          Open Universal Gateway
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-2xl font-extrabold text-slate-100 block">{stat.value}</span>
                <span className="text-xs text-slate-400 block mt-0.5">{stat.label}</span>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Threat Timeline & Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Threat Intercepts */}
        <div className="lg:col-span-2 p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              Recent Intercepted Threats
            </h3>
            <button
              onClick={() => setActiveTab('history')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
            >
              View Full History
            </button>
          </div>

          <div className="space-y-2.5">
            {INITIAL_SCAN_HISTORY.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3 truncate pr-2">
                  <div className={`p-2 rounded-lg shrink-0 ${item.riskScore > 50 ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                    {item.riskScore > 50 ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                  </div>
                  <div className="truncate">
                    <span className="font-mono text-slate-200 block truncate">{item.target}</span>
                    <span className="text-[10px] text-slate-500">{item.source} • {item.timestamp}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${item.riskScore > 50 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    {item.riskScore}/100
                  </span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {item.actionTaken}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Quick Launch Security Modules */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
            <Zap className="w-4 h-4 text-cyan-400" />
            Security Gateway Modules
          </h3>

          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('virtual_apps')}
              className="w-full p-3 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-xl text-left transition-all flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-semibold text-slate-200 block">WhatsApp Web Sandbox</span>
                <span className="text-[10px] text-slate-400">Scan chat links & APKs live</span>
              </div>
              <Smartphone className="w-4 h-4 text-emerald-400" />
            </button>

            <button
              onClick={() => setActiveTab('url_scanner')}
              className="w-full p-3 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-xl text-left transition-all flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-semibold text-slate-200 block">URL Threat Scanner</span>
                <span className="text-[10px] text-slate-400">Check short links & bit.ly</span>
              </div>
              <Globe className="w-4 h-4 text-cyan-400" />
            </button>

            <button
              onClick={() => setActiveTab('apk_scanner')}
              className="w-full p-3 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-xl text-left transition-all flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-semibold text-slate-200 block">APK Malware Audit</span>
                <span className="text-[10px] text-slate-400">Decompile & verify APK permissions</span>
              </div>
              <FileCode className="w-4 h-4 text-amber-400" />
            </button>

            <button
              onClick={() => setActiveTab('copilot')}
              className="w-full p-3 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-xl text-left transition-all flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-semibold text-slate-200 block">AI Security Copilot</span>
                <span className="text-[10px] text-slate-400">Ask Gemini threat questions</span>
              </div>
              <Zap className="w-4 h-4 text-indigo-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
