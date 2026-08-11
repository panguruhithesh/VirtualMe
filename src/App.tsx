import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { RiskAnalysisModal } from './components/RiskAnalysisModal';
import { SearchGateway } from './components/SearchGateway';
import { VirtualAppWindow } from './components/VirtualAppWindow';
import { UrlScanner } from './components/UrlScanner';
import { ApkScanner } from './components/ApkScanner';
import { QrScanner } from './components/QrScanner';
import { AiCopilot } from './components/AiCopilot';
import { SecurityDashboard } from './components/SecurityDashboard';
import { ScanHistory } from './components/ScanHistory';
import { Settings } from './components/Settings';
import { ActiveTab, RiskAnalysisResult, VirtualAppType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('gateway');
  const [activeVirtualApp, setActiveVirtualApp] = useState<VirtualAppType>('whatsapp');
  const [protectionActive, setProtectionActive] = useState<boolean>(true);

  const [modalResult, setModalResult] = useState<RiskAnalysisResult | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [customBrowserUrl, setCustomBrowserUrl] = useState<string>('https://web.whatsapp.com');

  const handleInspectTarget = (result: RiskAnalysisResult) => {
    setModalResult(result);
    setIsModalOpen(true);
  };

  const handleOpenSandbox = (target: string) => {
    setCustomBrowserUrl(target);
    if (target.includes('whatsapp')) {
      setActiveVirtualApp('whatsapp');
    } else if (target.includes('mail.google') || target.includes('gmail')) {
      setActiveVirtualApp('gmail');
    } else {
      setActiveVirtualApp('custom');
    }
    setActiveTab('virtual_apps');
  };

  const handleBlockTarget = (target: string) => {
    console.log('Blocked target:', target);
  };

  const handleOpenAnyway = (target: string) => {
    setCustomBrowserUrl(target);
    setActiveVirtualApp('custom');
    setActiveTab('virtual_apps');
  };

  const handleQuickScan = (query: string) => {
    setCustomBrowserUrl(query);
    setActiveTab('gateway');
  };

  const handleOpenAppDirectly = (app: VirtualAppType, url?: string) => {
    setActiveVirtualApp(app);
    if (url) setCustomBrowserUrl(url);
    setActiveTab('virtual_apps');
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        protectionActive={protectionActive}
        setProtectionActive={setProtectionActive}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onQuickScan={handleQuickScan}
        />

        <main className="flex-1">
          {activeTab === 'gateway' && (
            <SearchGateway
              onOpenApp={handleOpenAppDirectly}
              onInspectTarget={handleInspectTarget}
            />
          )}

          {activeTab === 'virtual_apps' && (
            <div className="p-4 sm:p-6 h-full">
              <VirtualAppWindow
                appType={activeVirtualApp}
                setAppType={setActiveVirtualApp}
                onInspectTarget={handleInspectTarget}
                initialCustomUrl={customBrowserUrl}
              />
            </div>
          )}

          {activeTab === 'url_scanner' && (
            <UrlScanner onInspectTarget={handleInspectTarget} />
          )}

          {activeTab === 'apk_scanner' && (
            <ApkScanner onInspectTarget={handleInspectTarget} />
          )}

          {activeTab === 'qr_scanner' && (
            <QrScanner onInspectTarget={handleInspectTarget} />
          )}

          {activeTab === 'copilot' && <AiCopilot />}

          {activeTab === 'dashboard' && (
            <SecurityDashboard
              setActiveTab={setActiveTab}
              onInspectTarget={handleInspectTarget}
            />
          )}

          {activeTab === 'history' && <ScanHistory />}

          {activeTab === 'settings' && <Settings />}
        </main>
      </div>

      {/* VirtualMe Risk Analysis & Threat Protection Popup Modal */}
      <RiskAnalysisModal
        result={modalResult}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onOpenSandbox={handleOpenSandbox}
        onBlock={handleBlockTarget}
        onOpenAnyway={handleOpenAnyway}
      />
    </div>
  );
}
