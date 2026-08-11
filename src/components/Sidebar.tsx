import React from 'react';
import {
  Shield,
  Globe,
  AppWindow,
  SearchCheck,
  Smartphone,
  QrCode,
  Bot,
  LayoutDashboard,
  History,
  Settings,
  Lock,
  Zap,
} from 'lucide-react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  protectionActive: boolean;
  setProtectionActive: (active: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  protectionActive,
  setProtectionActive,
}) => {
  const navItems = [
    { id: 'gateway' as ActiveTab, label: 'Search & Open', icon: Globe },
    { id: 'virtual_apps' as ActiveTab, label: 'Virtual Apps Sandbox', icon: AppWindow, badge: 'Live' },
    { id: 'url_scanner' as ActiveTab, label: 'URL Scanner', icon: SearchCheck },
    { id: 'apk_scanner' as ActiveTab, label: 'APK & File Scanner', icon: Smartphone },
    { id: 'qr_scanner' as ActiveTab, label: 'QR Code Scanner', icon: QrCode },
    { id: 'copilot' as ActiveTab, label: 'AI Security Copilot', icon: Bot, badge: 'AI' },
    { id: 'dashboard' as ActiveTab, label: 'Security Dashboard', icon: LayoutDashboard },
    { id: 'history' as ActiveTab, label: 'Scan History', icon: History },
    { id: 'settings' as ActiveTab, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900/90 border-r border-slate-800/80 flex flex-col justify-between shrink-0 h-screen sticky top-0 z-30 select-none">
      {/* Brand Header */}
      <div>
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-100 flex items-center gap-1">
                Virtual<span className="text-cyan-400">Me</span>
              </h1>
              <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase block">
                Security Gateway
              </span>
            </div>
          </div>
        </div>

        {/* Protection Toggle Status Card */}
        <div className="p-4 mx-3 my-3 bg-slate-950/80 border border-slate-800/80 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`p-1.5 rounded-lg ${protectionActive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-200 block">AI Sandbox Guard</span>
              <span className={`text-[10px] font-medium ${protectionActive ? 'text-emerald-400' : 'text-slate-400'}`}>
                {protectionActive ? 'Protection Active' : 'Paused'}
              </span>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={protectionActive}
              onChange={(e) => setProtectionActive(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500"></div>
          </label>
        </div>

        {/* Navigation Items */}
        <nav className="px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/30 to-cyan-600/20 text-cyan-300 border border-indigo-500/30 shadow-md shadow-indigo-950/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                    item.badge === 'AI' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <Zap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>VirtualMe v2.4 (Gemini 3.6 Security Engine)</span>
        </div>
      </div>
    </aside>
  );
};
