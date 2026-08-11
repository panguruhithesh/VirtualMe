import React, { useState } from 'react';
import {
  Search,
  Globe,
  ShieldCheck,
  ShieldAlert,
  Lock,
  ExternalLink,
  ArrowRight,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileCode,
  Smartphone,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { RiskAnalysisResult, VirtualAppType } from '../types';

interface SearchGatewayProps {
  onOpenApp: (app: VirtualAppType, customUrl?: string) => void;
  onInspectTarget: (result: RiskAnalysisResult) => void;
  initialQuery?: string;
}

export const SearchGateway: React.FC<SearchGatewayProps> = ({
  onOpenApp,
  onInspectTarget,
  initialQuery = '',
}) => {
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastCheckResult, setLastCheckResult] = useState<RiskAnalysisResult | null>(null);

  const popularSearches = [
    { name: 'WhatsApp Web', url: 'https://web.whatsapp.com', icon: Smartphone, app: 'whatsapp' as VirtualAppType },
    { name: 'Gmail', url: 'https://mail.google.com', icon: Mail, app: 'gmail' as VirtualAppType },
    { name: 'Instagram', url: 'https://instagram.com', icon: Globe, app: 'custom' as VirtualAppType },
    { name: 'Facebook', url: 'https://facebook.com', icon: Globe, app: 'custom' as VirtualAppType },
    { name: 'Telegram Web', url: 'https://web.telegram.org', icon: Globe, app: 'custom' as VirtualAppType },
    { name: 'Suspicious Bank Link', url: 'http://verify-bank-account-login.com/login', icon: AlertTriangle, app: 'custom' as VirtualAppType },
  ];

  const handleRunSafetyCheck = async (targetUrl: string) => {
    setIsAnalyzing(true);
    setLastCheckResult(null);

    try {
      const response = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl }),
      });
      const data = await response.json();

      if (data.success) {
        const result: RiskAnalysisResult = {
          target: targetUrl,
          targetType: 'website',
          riskScore: data.riskScore,
          threatCategory: data.threatCategory,
          sslValid: data.sslValid,
          domainReputation: data.domainReputation,
          malwareFound: data.malwareFound,
          phishingDetected: data.phishingDetected,
          safeRedirects: data.safeRedirects,
          detectedIssues: data.detectedIssues,
          aiSummary: data.aiSummary,
          recommendation: data.recommendation,
        };
        setLastCheckResult(result);
      }
    } catch (err) {
      console.error('Safety check failed:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    let target = searchInput.trim();
    if (target.toLowerCase() === 'whatsapp web' || target.toLowerCase() === 'whatsapp') {
      target = 'https://web.whatsapp.com';
    } else if (target.toLowerCase() === 'gmail') {
      target = 'https://mail.google.com';
    } else if (!target.startsWith('http://') && !target.startsWith('https://')) {
      target = 'https://' + target;
    }

    handleRunSafetyCheck(target);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Banner Title Section */}
      <div className="text-center space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>Universal AI Safety Gateway</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Search & Open Any Web Application Safely
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          VirtualMe inspects websites, phishing triggers, and APK payloads before opening them in an isolated, sandboxed environment.
        </p>
      </div>

      {/* Main Search Input Form */}
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
        <div className="relative flex items-center bg-slate-900 border-2 border-slate-800 focus-within:border-cyan-500 rounded-2xl p-2 shadow-2xl transition-all">
          <Globe className="w-5 h-5 text-slate-400 ml-3" />
          <input
            type="text"
            placeholder="Search or paste website URL (e.g., whatsapp web, gmail.com, suspicious links)..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full bg-transparent px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isAnalyzing}
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-all disabled:opacity-50 shrink-0"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Scanning...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Verify & Search</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Quick Launch Popular Websites */}
      <div className="max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Popular Web Apps</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {popularSearches.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  setSearchInput(item.url);
                  handleRunSafetyCheck(item.url);
                }}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:bg-slate-800/80 hover:border-slate-700 text-left transition-all group"
              >
                <div className="p-2 rounded-lg bg-slate-950 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-xs font-semibold text-slate-200 block truncate">{item.name}</span>
                  <span className="text-[10px] text-slate-500 truncate block">Click to verify</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Website Safety Check Screen Result Card */}
      {lastCheckResult && (
        <div className="max-w-2xl mx-auto p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl border ${lastCheckResult.riskScore > 50 ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'}`}>
                {lastCheckResult.riskScore > 50 ? <ShieldAlert className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">Website Safety Check</h3>
                <p className="text-xs font-mono text-cyan-400 truncate max-w-sm">{lastCheckResult.target}</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 block">Risk Score</span>
              <span className={`text-xl font-black ${lastCheckResult.riskScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {lastCheckResult.riskScore}/100
              </span>
            </div>
          </div>

          {/* Safety Checklist Metrics */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">SSL Certificate</span>
              <span className={`font-semibold ${lastCheckResult.sslValid ? 'text-emerald-400' : 'text-rose-400'}`}>
                {lastCheckResult.sslValid ? 'Valid' : 'Invalid / Missing'}
              </span>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Domain Reputation</span>
              <span className="font-semibold text-slate-200">{lastCheckResult.domainReputation}</span>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">No Malware Found</span>
              <span className={`font-semibold ${lastCheckResult.malwareFound ? 'text-rose-400' : 'text-emerald-400'}`}>
                {lastCheckResult.malwareFound ? 'Malware Detected' : 'Clean'}
              </span>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">No Phishing Detected</span>
              <span className={`font-semibold ${lastCheckResult.phishingDetected ? 'text-rose-400' : 'text-emerald-400'}`}>
                {lastCheckResult.phishingDetected ? 'Phishing Trap' : 'Clean'}
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
            <span className="font-bold text-cyan-400 block mb-1">AI Safety Assessment:</span>
            {lastCheckResult.aiSummary}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => {
                if (lastCheckResult.target.includes('whatsapp')) {
                  onOpenApp('whatsapp');
                } else if (lastCheckResult.target.includes('mail.google')) {
                  onOpenApp('gmail');
                } else {
                  onOpenApp('custom', lastCheckResult.target);
                }
              }}
              className="w-full sm:flex-1 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <Lock className="w-4 h-4" />
              <span>Open Website in Secure Virtual Sandbox</span>
            </button>

            <button
              onClick={() => onInspectTarget(lastCheckResult)}
              className="w-full sm:w-auto px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl transition-all"
            >
              View Full Security Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
