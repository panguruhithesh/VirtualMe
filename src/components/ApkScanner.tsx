import React, { useState } from 'react';
import { Smartphone, Upload, FileCode, ShieldAlert, ShieldCheck, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { RiskAnalysisResult } from '../types';

interface ApkScannerProps {
  onInspectTarget: (result: RiskAnalysisResult) => void;
}

export const ApkScanner: React.FC<ApkScannerProps> = ({ onInspectTarget }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastScan, setLastScan] = useState<RiskAnalysisResult | null>(null);

  const sampleFiles = [
    { name: 'Budget_Tracker.apk', size: '6.8 MB', threat: 'SMS Stealer Trojan', risk: 78 },
    { name: 'VirtualAssistant_v2.4.apk', size: '14.2 MB', threat: 'Suspicious Overlay Request', risk: 72 },
    { name: 'Project_Plan.pdf', size: '2.4 MB', threat: 'Clean Document', risk: 12 },
  ];

  const handleScanFile = async (fileName: string, fileSize: string) => {
    setSelectedFile(fileName);
    setLoading(true);
    setLastScan(null);

    try {
      const response = await fetch('/api/analyze-apk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName, fileSize }),
      });
      const data = await response.json();

      if (data.success) {
        const result: RiskAnalysisResult = {
          target: fileName,
          targetType: fileName.endsWith('.apk') ? 'apk' : 'document',
          riskScore: data.riskScore,
          threatCategory: data.threatCategory,
          sslValid: true,
          domainReputation: 'Suspicious',
          malwareFound: data.riskScore > 50,
          phishingDetected: false,
          safeRedirects: 'N/A',
          detectedIssues: data.detectedVulnerabilities || [],
          aiSummary: data.aiSummary,
          recommendation: data.recommendation,
          details: {
            fileSize,
            permissions: data.dangerousPermissions || [],
          },
        };
        setLastScan(result);
      }
    } catch (err) {
      console.error('APK Scan error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
          <Smartphone className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">APK & File Malware Scanner</h2>
          <p className="text-xs text-slate-400">Audit Android APK packages, inspect permissions, and detect malware payloads.</p>
        </div>
      </div>

      {/* Drag & Drop Box */}
      <div className="p-8 border-2 border-dashed border-slate-800 hover:border-amber-500/50 rounded-2xl bg-slate-900/50 text-center space-y-3 transition-colors cursor-pointer">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
          <Upload className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-200">Drag & drop APK file here</h3>
          <p className="text-xs text-slate-500 mt-1">Supports .apk, .pdf, .zip, .exe (Max 50MB)</p>
        </div>
      </div>

      {/* Preset Sample APKs */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Test Sample APKs</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sampleFiles.map((f, idx) => (
            <button
              key={idx}
              onClick={() => handleScanFile(f.name, f.size)}
              className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl text-left transition-all flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-slate-200 block truncate">{f.name}</span>
                <span className="text-[10px] text-slate-400">{f.size} • {f.threat}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${f.risk > 50 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                {f.risk}/100
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Result Card */}
      {loading && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-2 text-cyan-400">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto" />
          <span className="text-xs font-medium block">Decompiling APK Manifest & Checking Permissions...</span>
        </div>
      )}

      {lastScan && !loading && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="font-bold text-xs text-amber-300">{lastScan.target}</span>
            <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${lastScan.riskScore > 50 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
              Risk: {lastScan.riskScore}/100 ({lastScan.threatCategory})
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            {lastScan.aiSummary}
          </p>

          <button
            onClick={() => onInspectTarget(lastScan)}
            className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Launch VirtualMe Risk Breakdown Modal</span>
          </button>
        </div>
      )}
    </div>
  );
};
