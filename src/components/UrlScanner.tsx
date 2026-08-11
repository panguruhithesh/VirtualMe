import React, { useState } from 'react';
import { SearchCheck, ShieldAlert, ShieldCheck, Lock, ExternalLink, RefreshCw, Zap, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { RiskAnalysisResult } from '../types';

interface UrlScannerProps {
  onInspectTarget: (result: RiskAnalysisResult) => void;
}

export const UrlScanner: React.FC<UrlScannerProps> = ({ onInspectTarget }) => {
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastScan, setLastScan] = useState<RiskAnalysisResult | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setLoading(true);
    setLastScan(null);

    try {
      const response = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlInput.trim() }),
      });
      const data = await response.json();

      if (data.success) {
        const result: RiskAnalysisResult = {
          target: urlInput.trim(),
          targetType: 'link',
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
        setLastScan(result);
      }
    } catch (err) {
      console.error('URL Scan error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
          <SearchCheck className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">URL & Short Link Scanner</h2>
          <p className="text-xs text-slate-400">Scan suspicious web addresses, bit.ly redirects, and phishing links with AI.</p>
        </div>
      </div>

      <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Paste URL or short link (e.g., https://bit.ly/offer-2024, http://login-verify.org)"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 shrink-0"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <SearchCheck className="w-4 h-4" />}
          <span>{loading ? 'Analyzing...' : 'Scan URL'}</span>
        </button>
      </form>

      {lastScan && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="font-mono text-xs text-cyan-300 truncate">{lastScan.target}</span>
            <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${lastScan.riskScore > 50 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
              Risk: {lastScan.riskScore}/100 ({lastScan.threatCategory})
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            {lastScan.aiSummary}
          </p>

          <button
            onClick={() => onInspectTarget(lastScan)}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Open Interactive VirtualMe Risk Warning Modal</span>
          </button>
        </div>
      )}
    </div>
  );
};
