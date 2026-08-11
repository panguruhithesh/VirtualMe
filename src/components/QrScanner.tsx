import React, { useState } from 'react';
import { QrCode, Upload, ShieldCheck, ShieldAlert, RefreshCw } from 'lucide-react';
import { RiskAnalysisResult } from '../types';

interface QrScannerProps {
  onInspectTarget: (result: RiskAnalysisResult) => void;
}

export const QrScanner: React.FC<QrScannerProps> = ({ onInspectTarget }) => {
  const [selectedQr, setSelectedQr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastScan, setLastScan] = useState<RiskAnalysisResult | null>(null);

  const sampleQrs = [
    { label: 'Phishing QR Code (Fake Bank Login)', url: 'http://verify-bank-account-login.com/login', risk: 94 },
    { label: 'Short URL Promo QR Code', url: 'https://bit.ly/offer-2024', risk: 87 },
    { label: 'WhatsApp Web Official QR', url: 'https://web.whatsapp.com', risk: 4 },
  ];

  const handleScanQr = async (url: string) => {
    setLoading(true);
    setSelectedQr(url);
    setLastScan(null);

    try {
      const response = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await response.json();

      if (data.success) {
        setLastScan({
          target: url,
          targetType: 'qr',
          riskScore: data.riskScore,
          threatCategory: data.threatCategory,
          sslValid: data.sslValid,
          domainReputation: data.domainReputation,
          malwareFound: data.malwareFound,
          phishingDetected: data.phishingDetected,
          safeRedirects: data.safeRedirects,
          detectedIssues: data.detectedIssues,
          aiSummary: `QR Code payload decoded: "${url}". ${data.aiSummary}`,
          recommendation: data.recommendation,
        });
      }
    } catch (err) {
      console.error('QR Scan error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
          <QrCode className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">QR Code Security Inspector</h2>
          <p className="text-xs text-slate-400">Scan QR code images to extract and evaluate hidden phishing links before opening.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload QR Box */}
        <div className="p-8 border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-2xl bg-slate-900/50 text-center space-y-3 transition-colors flex flex-col items-center justify-center">
          <QrCode className="w-12 h-12 text-indigo-400 animate-pulse" />
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Upload or drop QR Code image</h3>
            <p className="text-xs text-slate-500 mt-1">Extracts embedded web link and runs security audit</p>
          </div>
        </div>

        {/* Sample QRs list */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Test Sample QR Codes</span>
          <div className="space-y-2">
            {sampleQrs.map((qr, idx) => (
              <button
                key={idx}
                onClick={() => handleScanQr(qr.url)}
                className="w-full p-3 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-xl text-left transition-all flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-semibold text-slate-200 block">{qr.label}</span>
                  <span className="font-mono text-[10px] text-cyan-400 truncate block">{qr.url}</span>
                </div>
                <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${qr.risk > 50 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                  {qr.risk}/100
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-center text-xs text-cyan-400 flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin" />
          <span>Decoding QR Matrix & Analyzing Threat Pattern...</span>
        </div>
      )}

      {lastScan && !loading && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="font-mono text-xs text-cyan-300">{lastScan.target}</span>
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
            <span>Open VirtualMe QR Protection Modal</span>
          </button>
        </div>
      )}
    </div>
  );
};
