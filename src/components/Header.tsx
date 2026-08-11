import React, { useState } from 'react';
import { ShieldCheck, Search, Bell, Lock, Globe } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onQuickScan: (url: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onQuickScan,
}) => {
  const [quickInput, setQuickInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickInput.trim()) {
      onQuickScan(quickInput.trim());
      setActiveTab('gateway');
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'gateway':
        return 'Universal Search & Website Gateway';
      case 'virtual_apps':
        return 'Virtual Apps Sandbox (WhatsApp Web, Gmail, Socials)';
      case 'url_scanner':
        return 'URL & Link Threat Scanner';
      case 'apk_scanner':
        return 'APK & File Malware Audit';
      case 'qr_scanner':
        return 'QR Code Security Inspector';
      case 'copilot':
        return 'AI Security Copilot';
      case 'dashboard':
        return 'Security Threat Dashboard';
      case 'history':
        return 'Scan Logs & Intercept History';
      case 'settings':
        return 'Gateway Security Policy';
      default:
        return 'VirtualMe Gateway';
    }
  };

  return (
    <header className="h-16 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Page Title & Breadcrumb */}
      <div className="flex items-center gap-3">
        <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
          {getPageTitle()}
        </h2>
        <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Isolated Environment Active</span>
        </span>
      </div>

      {/* Quick Search / Scan Bar */}
      <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center gap-2 w-80">
        <div className="relative w-full">
          <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Type website address or link..."
            value={quickInput}
            onChange={(e) => setQuickInput(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
        <button
          type="submit"
          className="p-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition-colors shrink-0"
          title="Scan & Open Safely"
        >
          <Search className="w-4 h-4" />
        </button>
      </form>

      {/* Right User & Notification Icons */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
          <Lock className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Sandbox Mode:</span>
          <span className="text-cyan-400 font-semibold">Strict</span>
        </div>

        <button
          className="relative p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
          title="Security Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
        </button>

        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-xs text-cyan-300">
            VM
          </div>
        </div>
      </div>
    </header>
  );
};
