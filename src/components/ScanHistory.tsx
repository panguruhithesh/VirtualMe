import React, { useState } from 'react';
import { History, ShieldAlert, ShieldCheck, Search, Trash2 } from 'lucide-react';
import { ScanHistoryItem } from '../types';
import { INITIAL_SCAN_HISTORY } from '../data/simulatedData';

export const ScanHistory: React.FC = () => {
  const [history, setHistory] = useState<ScanHistoryItem[]>(INITIAL_SCAN_HISTORY);
  const [search, setSearch] = useState('');

  const filteredHistory = history.filter(
    (item) =>
      item.target.toLowerCase().includes(search.toLowerCase()) ||
      item.threatCategory.toLowerCase().includes(search.toLowerCase()) ||
      item.source?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Scan Logs & Intercept History</h2>
            <p className="text-xs text-slate-400">Audit trail of intercepted chat links, APK payloads, and gateway queries.</p>
          </div>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => setHistory([])}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-rose-400 text-xs font-semibold rounded-xl border border-slate-800 flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="mb-4 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search scan logs by URL, filename, or source..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {filteredHistory.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            No scan log records found matching search query.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {filteredHistory.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between text-xs gap-3">
                <div className="flex items-center gap-3 truncate">
                  <div className={`p-2 rounded-lg shrink-0 ${item.riskScore > 50 ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                    {item.riskScore > 50 ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                  </div>
                  <div className="truncate">
                    <span className="font-mono text-slate-200 font-semibold block truncate">{item.target}</span>
                    <span className="text-[10px] text-slate-400">{item.source || 'Gateway'} • {item.timestamp}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${item.riskScore > 50 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    Risk: {item.riskScore}/100
                  </span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    {item.actionTaken}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
