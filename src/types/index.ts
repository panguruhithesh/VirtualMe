export type ActiveTab =
  | 'dashboard'
  | 'gateway'
  | 'virtual_apps'
  | 'url_scanner'
  | 'apk_scanner'
  | 'qr_scanner'
  | 'copilot'
  | 'history'
  | 'bookmarks'
  | 'settings';

export type VirtualAppType =
  | 'whatsapp'
  | 'gmail'
  | 'telegram'
  | 'instagram'
  | 'twitter'
  | 'custom';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export type ThreatCategory =
  | 'Phishing'
  | 'APK Malware'
  | 'Trojan / Spyware'
  | 'Short URL Redirect'
  | 'Data Theft'
  | 'Unsafe SSL / Domain'
  | 'Clean';

export interface RiskAnalysisResult {
  target: string;
  targetType: 'link' | 'apk' | 'document' | 'qr' | 'website';
  riskScore: number;
  threatCategory: ThreatCategory | string;
  sslValid?: boolean;
  domainReputation?: string;
  malwareFound?: boolean;
  phishingDetected?: boolean;
  safeRedirects?: string;
  detectedIssues: string[];
  aiSummary: string;
  recommendation: 'Don\'t Open' | 'Open in Secure Browser Sandbox' | 'Safe to Open' | 'Block & Quarantine' | string;
  sourceContext?: string;
  details?: {
    packageName?: string;
    fileSize?: string;
    permissions?: string[];
    sha256?: string;
    redirectChain?: string[];
  };
}

export interface AttachmentItem {
  id: string;
  fileName: string;
  fileType: 'apk' | 'doc' | 'image' | 'zip';
  fileSize: string;
  riskScore: number;
  packageName?: string;
  permissions?: string[];
}

export interface LinkItem {
  id: string;
  url: string;
  displayUrl: string;
  riskScore: number;
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatar?: string;
  time: string;
  text: string;
  isUser?: boolean;
  attachment?: AttachmentItem;
  link?: LinkItem;
}

export interface ChatConversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  online?: boolean;
  hasRisk: boolean;
  messages: ChatMessage[];
}

export interface EmailMessage {
  id: string;
  sender: string;
  email: string;
  subject: string;
  snippet: string;
  date: string;
  unread: boolean;
  body: string;
  hasRisk: boolean;
  links?: LinkItem[];
  attachments?: AttachmentItem[];
}

export interface ScanHistoryItem {
  id: string;
  timestamp: string;
  type: 'url' | 'apk' | 'qr' | 'chat_intercept';
  target: string;
  riskScore: number;
  threatCategory: string;
  actionTaken: 'blocked' | 'opened_sandbox' | 'scanned' | 'bypassed';
  source?: string;
}

export interface SecurityStats {
  totalScans: number;
  highRisksBlocked: number;
  cleanLinksVerified: number;
  malwareApksIntercepted: number;
  sandboxedSessionsCount: number;
}
