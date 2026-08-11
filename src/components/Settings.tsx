import React, { useState } from 'react';
import { Settings as SettingsIcon, Shield, Lock, Eye, Trash2, Check, RefreshCw } from 'lucide-react';

export const Settings: React.FC = () => {
  const [sandboxLevel, setSandboxLevel] = useState<'strict' | 'balanced' | 'permissive'>('strict');
  const [autoBlockApk, setAutoBlockApk] = useState(true);
  const [scriptIsolation, setScriptIsolation] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
          <SettingsIcon className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">VirtualMe Gateway Security Policy</h2>
          <p className="text-xs text-slate-400">Configure sandbox isolation parameters, threat alert thresholds, and data privacy.</p>
        </div>
      </div>

      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6 text-xs text-slate-200">
        {/* Sandbox Strictness */}
        <div className="space-y-2">
          <label className="font-bold text-slate-100 block">Sandbox Isolation Level</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'strict', label: 'Strict Sandbox (Recommended)', desc: 'Interceptors scan all links & block untrusted APKs automatically' },
              { id: 'balanced', label: 'Balanced Guard', desc: 'Warns on high risk scores, allows single-click sandbox overrides' },
              { id: 'permissive', label: 'Permissive Monitoring', desc: 'Logs threats silently without blocking execution' },
            ].map((level) => (
              <button
                key={level.id}
                onClick={() => setSandboxLevel(level.id as any)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  sandboxLevel === level.id
                    ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="font-bold block text-slate-100 mb-1">{level.label}</span>
                <span className="text-[11px] leading-relaxed block">{level.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-3 border-t border-slate-800 pt-4">
          <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div>
              <span className="font-semibold text-slate-100 block">Auto-Block Unverified APK Downloads</span>
              <span className="text-[11px] text-slate-400">Automatically isolate .apk payloads sent in WhatsApp or Gmail messages</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoBlockApk}
                onChange={(e) => setAutoBlockApk(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div>
              <span className="font-semibold text-slate-100 block">Isolate Third-Party Browser Scripts</span>
              <span className="text-[11px] text-slate-400">Prevent web scripts from accessing host storage or browser cookies</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={scriptIsolation}
                onChange={(e) => setScriptIsolation(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500" />
            </label>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
          >
            {saved ? <Check className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
            <span>{saved ? 'Policy Saved' : 'Save Security Policy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
