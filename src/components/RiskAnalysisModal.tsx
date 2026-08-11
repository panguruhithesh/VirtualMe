import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  X,
  ExternalLink,
  Lock,
  FileText,
  Smartphone,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Zap,
  Info,
} from 'lucide-react';
import { RiskAnalysisResult } from '../types';

interface RiskAnalysisModalProps {
  result: RiskAnalysisResult | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenSandbox: (target: string) => void;
  onBlock: (target: string) => void;
  onOpenAnyway: (target: string) => void;
}

export const RiskAnalysisModal: React.FC<RiskAnalysisModalProps> = ({
  result,
  isOpen,
  onClose,
  onOpenSandbox,
  onBlock,
  onOpenAnyway,
}) => {
  const [showFullReport, setShowFullReport] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmOpenAnyway, setConfirmOpenAnyway] = useState(false);

  if (!isOpen || !result) return null;

  const isHighRisk = result.riskScore >= 60;
  const isMediumRisk = result.riskScore >= 30 && result.riskScore < 60;

  const getRiskColor = () => {
    if (isHighRisk) return { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40', bar: 'bg-gradient-to-r from-amber-500 to-rose-600' };
    if (isMediumRisk) return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40', bar: 'bg-gradient-to-r from-yellow-500 to-amber-500' };
    return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40', bar: 'bg-gradient-to-r from-emerald-500 to-teal-400' };
  };

  const colors = getRiskColor();

  const copyLink = () => {
    navigator.clipboard.writeText(result.target);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-slate-950/60 border-b border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                  VirtualMe Protection
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${colors.badge}`}>
                    {result.threatCategory}
                  </span>
                </h3>
                {result.sourceContext && (
                  <p className="text-xs text-slate-400">Detected in: {result.sourceContext}</p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Content Body */}
          <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
            {/* Main Risk Alert Banner */}
            <div className={`p-4 rounded-xl border ${colors.bg} ${colors.border} flex items-start gap-4`}>
              <div className={`p-3 rounded-xl bg-slate-900/80 border ${colors.border} ${colors.text} shrink-0`}>
                {isHighRisk ? (
                  <ShieldAlert className="w-8 h-8 animate-pulse" />
                ) : isMediumRisk ? (
                  <AlertTriangle className="w-8 h-8" />
                ) : (
                  <ShieldCheck className="w-8 h-8 text-emerald-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className={`text-lg font-bold ${colors.text}`}>
                    {isHighRisk
                      ? 'High Risk Detected!'
                      : isMediumRisk
                      ? 'Suspicious Item Warning'
                      : 'Website / File Looks Safe'}
                  </h4>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Risk Score</span>
                    <span className={`text-xl font-extrabold ${colors.text}`}>
                      {result.riskScore}/100
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {isHighRisk
                    ? 'VirtualMe intercepted an unverified or potentially malicious link/file before execution.'
                    : 'VirtualMe completed static verification and behavioral threat checks.'}
                </p>

                {/* Score Progress Bar */}
                <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full ${colors.bar} transition-all duration-500`}
                    style={{ width: `${result.riskScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Target Item Display */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 truncate">
                {result.targetType === 'apk' ? (
                  <Smartphone className="w-4 h-4 text-amber-400 shrink-0" />
                ) : result.targetType === 'document' ? (
                  <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-indigo-400 shrink-0" />
                )}
                <span className="font-mono text-slate-200 truncate">{result.target}</span>
              </div>
              <button
                onClick={copyLink}
                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 shrink-0 transition-colors"
                title="Copy Target String"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Threat Checklist Breakdown */}
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-indigo-400" />
                Security Signals & Detected Issues
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {result.detectedIssues.map((issue, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/60"
                  >
                    <span className="text-slate-300 truncate pr-2">{issue}</span>
                    {isHighRisk ? (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* AI Summary / Threat Intelligence */}
            <div className="p-3.5 bg-indigo-950/20 rounded-xl border border-indigo-500/20 text-xs">
              <div className="flex items-center gap-2 mb-1 text-indigo-300 font-medium">
                <Zap className="w-3.5 h-3.5 text-indigo-400" />
                AI Security Copilot Analysis
              </div>
              <p className="text-slate-300 leading-relaxed">{result.aiSummary}</p>
            </div>

            {/* Expandable Technical Details Report */}
            {result.details && (
              <div>
                <button
                  onClick={() => setShowFullReport(!showFullReport)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 transition-colors"
                >
                  <span>{showFullReport ? 'Hide Technical Report' : 'View Full Technical Report'}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${showFullReport ? 'rotate-90' : ''}`}
                  />
                </button>

                {showFullReport && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-2.5 p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-2"
                  >
                    {result.details.packageName && (
                      <div>
                        <span className="text-slate-500">Package Name: </span>
                        <span className="text-amber-300">{result.details.packageName}</span>
                      </div>
                    )}
                    {result.details.fileSize && (
                      <div>
                        <span className="text-slate-500">Payload Size: </span>
                        <span>{result.details.fileSize}</span>
                      </div>
                    )}
                    {result.details.permissions && (
                      <div>
                        <span className="text-slate-500 block mb-1">Requested Permissions:</span>
                        <ul className="list-disc pl-4 space-y-0.5 text-rose-300">
                          {result.details.permissions.map((p, i) => (
                            <li key={i}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {result.details.redirectChain && (
                      <div>
                        <span className="text-slate-500 block mb-1">Redirection Hop Chain:</span>
                        <ol className="list-decimal pl-4 space-y-0.5 text-indigo-300 text-[11px]">
                          {result.details.redirectChain.map((chain, i) => (
                            <li key={i} className="truncate">{chain}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            )}
          </div>

          {/* Action Footer Buttons */}
          <div className="p-4 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() => {
                onBlock(result.target);
                onClose();
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-lg shadow-rose-900/30 flex items-center justify-center gap-2 transition-all"
            >
              <XCircle className="w-4 h-4" />
              <span>Don't Open (Safe Block)</span>
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                onClick={() => {
                  onOpenSandbox(result.target);
                  onClose();
                }}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-900/30 flex items-center justify-center gap-2 transition-all"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Open in Secure Sandbox</span>
              </button>

              {confirmOpenAnyway ? (
                <button
                  onClick={() => {
                    onOpenAnyway(result.target);
                    onClose();
                  }}
                  className="px-3 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-medium flex items-center gap-1 transition-all"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Confirm Unsafe Open</span>
                </button>
              ) : (
                <button
                  onClick={() => setConfirmOpenAnyway(true)}
                  className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 text-xs font-medium transition-all"
                >
                  <span>Open Anyway</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
