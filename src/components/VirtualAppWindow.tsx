import React, { useState } from 'react';
import {
  Smartphone,
  Mail,
  Send,
  Lock,
  ShieldCheck,
  Search,
  MoreVertical,
  QrCode,
  Download,
  AlertTriangle,
  ExternalLink,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
  Paperclip,
  Smile,
  FileText,
  CheckCheck,
  Globe,
  Sparkles,
} from 'lucide-react';
import {
  ChatConversation,
  ChatMessage,
  EmailMessage,
  RiskAnalysisResult,
  VirtualAppType,
} from '../types';
import {
  INITIAL_WHATSAPP_CHATS,
  INITIAL_GMAIL_EMAILS,
  PRESET_RISK_PROFILES,
} from '../data/simulatedData';

interface VirtualAppWindowProps {
  appType: VirtualAppType;
  setAppType: (app: VirtualAppType) => void;
  onInspectTarget: (result: RiskAnalysisResult) => void;
  initialCustomUrl?: string;
}

export const VirtualAppWindow: React.FC<VirtualAppWindowProps> = ({
  appType,
  setAppType,
  onInspectTarget,
  initialCustomUrl = 'https://web.whatsapp.com',
}) => {
  // WhatsApp state
  const [chats, setChats] = useState<ChatConversation[]>(INITIAL_WHATSAPP_CHATS);
  const [activeChatId, setActiveChatId] = useState<string>('chat-kiran');
  const [showQrModal, setShowQrModal] = useState<boolean>(false);
  const [newMessageText, setNewMessageText] = useState<string>('');

  // Gmail state
  const [emails, setEmails] = useState<EmailMessage[]>(INITIAL_GMAIL_EMAILS);
  const [activeEmailId, setActiveEmailId] = useState<string>('email-1');

  // Custom Browser state
  const [customUrl, setCustomUrl] = useState<string>(initialCustomUrl);
  const [browserFrameUrl, setBrowserFrameUrl] = useState<string>(initialCustomUrl);
  const [isBrowserLoading, setIsBrowserLoading] = useState<boolean>(false);

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];
  const activeEmail = emails.find((e) => e.id === activeEmailId) || emails[0];

  // Trigger Risk Modal on link click
  const handleLinkClick = (url: string, sourceName: string) => {
    const existingPreset = PRESET_RISK_PROFILES[url];
    if (existingPreset) {
      onInspectTarget(existingPreset);
    } else {
      // Dynamic fallback analysis profile
      const isShort = url.includes('bit.ly') || url.includes('tinyurl');
      const isPhish = url.includes('verify') || url.includes('login') || url.includes('bank');
      const score = isPhish ? 92 : isShort ? 84 : 15;
      onInspectTarget({
        target: url,
        targetType: 'link',
        riskScore: score,
        threatCategory: score > 60 ? 'Phishing' : 'Clean',
        sslValid: score < 50,
        domainReputation: score > 60 ? 'Poor' : 'Good',
        malwareFound: false,
        phishingDetected: score > 60,
        safeRedirects: isShort ? 'Unsafe Redirect Detected' : 'Verified Safe',
        detectedIssues: score > 60 ? ['Suspicious domain keywords', 'Unverified SSL issuer'] : ['SSL Validated'],
        aiSummary: `VirtualMe security audit evaluated "${url}" with a threat score of ${score}/100.`,
        recommendation: score > 60 ? "Don't Open" : 'Safe to Open',
        sourceContext: sourceName,
      });
    }
  };

  // Trigger Risk Modal on APK / Attachment click
  const handleAttachmentClick = (fileName: string, sourceName: string) => {
    const existingPreset = PRESET_RISK_PROFILES[fileName];
    if (existingPreset) {
      onInspectTarget(existingPreset);
    } else {
      const isApk = fileName.endsWith('.apk');
      const score = isApk ? 78 : 12;
      onInspectTarget({
        target: fileName,
        targetType: isApk ? 'apk' : 'document',
        riskScore: score,
        threatCategory: isApk ? 'APK Malware' : 'Clean',
        sslValid: true,
        domainReputation: 'Suspicious',
        malwareFound: isApk,
        phishingDetected: false,
        safeRedirects: 'N/A',
        detectedIssues: isApk
          ? ['Unsigned package installer', 'Dangerous permissions requested: READ_SMS']
          : ['No embedded executable scripts'],
        aiSummary: `VirtualMe file audit analyzed "${fileName}". ${isApk ? 'Requires sandboxed execution.' : 'File appears clean.'}`,
        recommendation: isApk ? 'Block & Quarantine' : 'Safe to Open',
        sourceContext: sourceName,
      });
    }
  };

  // Send message in WhatsApp
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'You',
      time: 'Just now',
      text: newMessageText,
      isUser: true,
    };

    setChats((prev) =>
      prev.map((c) => {
        if (c.id === activeChatId) {
          return {
            ...c,
            lastMessage: `You: ${newMessageText}`,
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
    setNewMessageText('');
  };

  // Custom Browser URL Submit
  const handleBrowserNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let formatted = customUrl.trim();
    if (!formatted.startsWith('http://') && !formatted.startsWith('https://')) {
      formatted = 'https://' + formatted;
    }
    setCustomUrl(formatted);
    setBrowserFrameUrl(formatted);
    setIsBrowserLoading(true);
    setTimeout(() => setIsBrowserLoading(false), 800);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] bg-slate-950 rounded-2xl border border-slate-800/80 overflow-hidden shadow-2xl">
      {/* Top Browser & App Selector Tab Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between gap-3 shrink-0">
        {/* App Switchers */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          <button
            onClick={() => setAppType('whatsapp')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              appType === 'whatsapp'
                ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Web</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </button>

          <button
            onClick={() => setAppType('gmail')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              appType === 'gmail'
                ? 'bg-rose-600/30 text-rose-300 border border-rose-500/40 shadow-sm'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Mail className="w-4 h-4 text-rose-400" />
            <span>Gmail Sandbox</span>
          </button>

          <button
            onClick={() => setAppType('custom')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              appType === 'custom'
                ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Globe className="w-4 h-4 text-cyan-400" />
            <span>Custom Web Sandbox</span>
          </button>
        </div>

        {/* Security Sandbox Badge */}
        <div className="flex items-center gap-2 text-xs bg-slate-950 px-3 py-1 rounded-xl border border-slate-800 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-slate-300 hidden sm:inline">Virtual Container:</span>
          <span className="text-emerald-400 font-medium">Isolated & Monitored</span>
        </div>
      </div>

      {/* Address Bar Header for Simulated Web Browser */}
      <div className="bg-slate-900/80 border-b border-slate-800/80 px-4 py-2 flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-slate-400">
          <button className="p-1 rounded hover:bg-slate-800"><ArrowLeft className="w-3.5 h-3.5" /></button>
          <button className="p-1 rounded hover:bg-slate-800"><ArrowRight className="w-3.5 h-3.5" /></button>
          <button
            onClick={() => {
              setIsBrowserLoading(true);
              setTimeout(() => setIsBrowserLoading(false), 500);
            }}
            className="p-1 rounded hover:bg-slate-800"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isBrowserLoading ? 'animate-spin text-cyan-400' : ''}`} />
          </button>
        </div>

        <div className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1 flex items-center gap-2 text-xs">
          <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="font-mono text-slate-200 truncate">
            {appType === 'whatsapp'
              ? 'https://web.whatsapp.com'
              : appType === 'gmail'
              ? 'https://mail.google.com'
              : customUrl}
          </span>
          <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium shrink-0">
            SSL Valid
          </span>
        </div>

        {appType === 'whatsapp' && (
          <button
            onClick={() => setShowQrModal(!showQrModal)}
            className="px-3 py-1 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>{showQrModal ? 'Close QR' : 'QR Code Login'}</span>
          </button>
        )}
      </div>

      {/* ==================================================================== */}
      {/* WHATSAPP WEB SIMULATION VIEW */}
      {/* ==================================================================== */}
      {appType === 'whatsapp' && (
        <div className="flex flex-1 overflow-hidden relative">
          {/* QR Code Login Overlay Modal */}
          {showQrModal && (
            <div className="absolute inset-0 z-20 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
                <h3 className="text-lg font-bold text-slate-100">Log in to WhatsApp Web</h3>
                <p className="text-xs text-slate-400">Scan this QR code with your phone to sync messages safely in VirtualMe.</p>

                {/* Simulated QR Code Canvas */}
                <div className="bg-white p-4 rounded-2xl inline-block shadow-inner mx-auto">
                  <div className="w-48 h-48 bg-slate-900 rounded-lg p-2 flex flex-col items-center justify-center relative">
                    <QrCode className="w-36 h-36 text-emerald-400 animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-emerald-400 flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-emerald-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-left text-xs text-slate-300 space-y-1.5 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <p>1. Open WhatsApp on your phone</p>
                  <p>2. Tap Menu or Settings &gt; Linked Devices</p>
                  <p>3. Point your camera at this QR code</p>
                </div>

                <button
                  onClick={() => setShowQrModal(false)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl transition-colors"
                >
                  Done / Close
                </button>
              </div>
            </div>
          )}

          {/* Left Chats Sidebar */}
          <div className="w-80 border-r border-slate-800 bg-slate-900/50 flex flex-col shrink-0">
            {/* Search chats */}
            <div className="p-3 border-b border-slate-800">
              <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs">
                <Search className="w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search or start new chat"
                  className="bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none w-full"
                />
              </div>
            </div>

            {/* Chats List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/40">
              {chats.map((chat) => {
                const isActive = chat.id === activeChatId;
                return (
                  <button
                    key={chat.id}
                    onClick={() => setActiveChatId(chat.id)}
                    className={`w-full p-3 flex items-start gap-3 text-left transition-colors ${
                      isActive ? 'bg-slate-800/80 border-l-4 border-emerald-500' : 'hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img
                        src={chat.avatar}
                        alt={chat.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-700"
                      />
                      {chat.online && (
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-900" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-semibold text-slate-200 truncate">{chat.name}</span>
                        <span className="text-[10px] text-slate-400">{chat.time}</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate flex items-center gap-1">
                        {chat.hasRisk && (
                          <AlertTriangle className="w-3 h-3 text-rose-400 shrink-0" title="Contains High Risk File/Link" />
                        )}
                        <span>{chat.lastMessage}</span>
                      </p>
                    </div>

                    {chat.unreadCount ? (
                      <span className="w-4 h-4 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-bold flex items-center justify-center shrink-0">
                        {chat.unreadCount}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Active Chat View */}
          <div className="flex-1 flex flex-col bg-slate-950/90 relative">
            {/* Active Chat Header */}
            <div className="p-3 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={activeChat.avatar}
                  alt={activeChat.name}
                  className="w-9 h-9 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-100">{activeChat.name}</h4>
                  <span className="text-[10px] text-emerald-400 font-medium">
                    {activeChat.online ? 'Online' : 'Last seen today at 10:20 AM'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <button className="p-1.5 hover:text-slate-200 rounded-lg"><Search className="w-4 h-4" /></button>
                <button className="p-1.5 hover:text-slate-200 rounded-lg"><MoreVertical className="w-4 h-4" /></button>
              </div>
            </div>

            {/* Chat Messages Timeline */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]">
              {/* Security Shield Banner Notice inside chat */}
              <div className="mx-auto max-w-md p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/20 text-center text-[11px] text-indigo-300 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>VirtualMe real-time protection active. Links and APKs will be scanned before opening.</span>
              </div>

              {activeChat.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-md rounded-2xl p-3 text-xs shadow-md space-y-2 ${
                      msg.isUser
                        ? 'bg-emerald-700 text-white rounded-tr-none'
                        : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none'
                    }`}
                  >
                    {!msg.isUser && (
                      <span className="font-semibold text-[11px] text-emerald-400 block">{msg.sender}</span>
                    )}

                    <p className="leading-relaxed">{msg.text}</p>

                    {/* Render Link Card if message has link */}
                    {msg.link && (
                      <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                            <ExternalLink className="w-3 h-3 text-cyan-400" /> Web Link Detected
                          </span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                              msg.link.riskScore > 60
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            Risk: {msg.link.riskScore}/100
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-cyan-300 underline truncate">{msg.link.displayUrl}</p>
                        <button
                          onClick={() => handleLinkClick(msg.link!.url, `WhatsApp Chat: ${activeChat.name}`)}
                          className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>Analyze with VirtualMe</span>
                        </button>
                      </div>
                    )}

                    {/* Render APK / Attachment Card if message has attachment */}
                    {msg.attachment && (
                      <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1">
                            <Smartphone className="w-3.5 h-3.5" />
                            {msg.attachment.fileType === 'apk' ? 'APK Installer Package' : 'Document File'}
                          </span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                              msg.attachment.riskScore > 60
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            Risk: {msg.attachment.riskScore}/100
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-slate-300">
                          <span className="font-semibold text-xs truncate">{msg.attachment.fileName}</span>
                          <span className="text-[10px] text-slate-400">{msg.attachment.fileSize}</span>
                        </div>

                        <button
                          onClick={() => handleAttachmentClick(msg.attachment!.fileName, `WhatsApp Chat: ${activeChat.name}`)}
                          className="w-full py-1.5 rounded-lg bg-amber-600/30 hover:bg-amber-600/40 text-amber-200 border border-amber-500/40 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                          <span>Check Risk Before Opening</span>
                        </button>
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400">
                      <span>{msg.time}</span>
                      {msg.isUser && <CheckCheck className="w-3.5 h-3.5 text-cyan-400" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 bg-slate-900/90 flex items-center gap-2">
              <button type="button" className="p-2 text-slate-400 hover:text-slate-200 rounded-lg"><Smile className="w-4 h-4" /></button>
              <button type="button" className="p-2 text-slate-400 hover:text-slate-200 rounded-lg"><Paperclip className="w-4 h-4" /></button>
              <input
                type="text"
                placeholder="Type a message"
                value={newMessageText}
                onChange={(e) => setNewMessageText(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* GMAIL SANDBOX VIEW */}
      {/* ==================================================================== */}
      {appType === 'gmail' && (
        <div className="flex flex-1 overflow-hidden">
          {/* Email List Left Pane */}
          <div className="w-80 border-r border-slate-800 bg-slate-900/50 flex flex-col shrink-0">
            <div className="p-3 border-b border-slate-800 font-bold text-xs text-slate-200 flex items-center justify-between">
              <span>Inbox ({emails.length})</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-medium">Virtual Email Guard</span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
              {emails.map((email) => {
                const isActive = email.id === activeEmailId;
                return (
                  <button
                    key={email.id}
                    onClick={() => setActiveEmailId(email.id)}
                    className={`w-full p-3 text-left transition-colors ${
                      isActive ? 'bg-slate-800/80 border-l-4 border-rose-500' : 'hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-slate-200 truncate">{email.sender}</span>
                      <span className="text-[10px] text-slate-400">{email.date}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-300 truncate mb-1">{email.subject}</p>
                    <p className="text-[11px] text-slate-400 truncate">{email.snippet}</p>

                    {email.hasRisk && (
                      <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-rose-400 font-semibold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Phishing / APK Warning</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Email Body Detail Right Pane */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-950">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-start justify-between border-b border-slate-800/80 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-100">{activeEmail.subject}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    From: <span className="text-slate-200 font-semibold">{activeEmail.sender}</span> &lt;{activeEmail.email}&gt;
                  </p>
                </div>
                <span className="text-xs text-slate-400">{activeEmail.date}</span>
              </div>

              {/* Email Text Body */}
              <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line py-2">
                {activeEmail.body}
              </div>

              {/* Email Attached Links */}
              {activeEmail.links && activeEmail.links.length > 0 && (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Embedded Email Links</span>
                  {activeEmail.links.map((link) => (
                    <div key={link.id} className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800 text-xs">
                      <span className="font-mono text-cyan-300 truncate pr-2">{link.url}</span>
                      <button
                        onClick={() => handleLinkClick(link.url, `Gmail: ${activeEmail.sender}`)}
                        className="px-3 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-semibold text-[11px] shrink-0 transition-colors"
                      >
                        Scan Link Risk
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Email Attached Files */}
              {activeEmail.attachments && activeEmail.attachments.length > 0 && (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Email Attachments</span>
                  {activeEmail.attachments.map((att) => (
                    <div key={att.id} className="flex items-center justify-between p-2.5 rounded bg-slate-900 border border-slate-800 text-xs">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-amber-400" />
                        <div>
                          <span className="font-semibold text-slate-200 block">{att.fileName}</span>
                          <span className="text-[10px] text-slate-400">{att.fileSize}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleAttachmentClick(att.fileName, `Gmail Attachment: ${activeEmail.sender}`)}
                        className="px-3 py-1 rounded bg-amber-600/30 hover:bg-amber-600/40 text-amber-200 border border-amber-500/40 font-semibold text-[11px] shrink-0 transition-colors"
                      >
                        Inspect Payload
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* CUSTOM WEB BROWSER SANDBOX VIEW */}
      {/* ==================================================================== */}
      {appType === 'custom' && (
        <div className="flex-1 flex flex-col bg-slate-950">
          {/* Custom Web Search/Navigate Bar */}
          <form onSubmit={handleBrowserNavigate} className="p-4 bg-slate-900 border-b border-slate-800 flex items-center gap-3">
            <div className="relative flex-1">
              <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter any custom URL (e.g., https://instagram.com, https://telegram.org)"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-xl transition-colors shrink-0"
            >
              Open in Sandbox
            </button>
          </form>

          {/* Browser Sandbox Frame Screen */}
          <div className="flex-1 p-6 flex flex-col items-center justify-center relative">
            {isBrowserLoading ? (
              <div className="flex flex-col items-center gap-3 text-cyan-400">
                <RefreshCw className="w-8 h-8 animate-spin" />
                <span className="text-xs font-medium">VirtualMe Sandboxing Container Initializing...</span>
              </div>
            ) : (
              <div className="w-full h-full bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <ShieldCheck className="w-12 h-12" />
                </div>
                <h3 className="text-base font-bold text-slate-100">Sandboxed Browser Session Active</h3>
                <p className="text-xs text-slate-400 max-w-md">
                  Currently rendering: <span className="text-cyan-300 font-mono">{browserFrameUrl}</span>.
                  Cookies, local storage, and scripts are isolated within VirtualMe's secure container.
                </p>

                <div className="grid grid-cols-2 gap-3 max-w-sm w-full text-left text-xs bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Security Headers</span>
                    <span className="text-emerald-400 font-semibold">Strict CSP Applied</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Malware Blocker</span>
                    <span className="text-emerald-400 font-semibold">Active</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Pop-up Protection</span>
                    <span className="text-emerald-400 font-semibold">Enabled</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Session Lifetime</span>
                    <span className="text-cyan-400 font-semibold">Disposable</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => handleLinkClick(browserFrameUrl, 'Custom Browser Session')}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-2"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Run Deep Security Scan</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
