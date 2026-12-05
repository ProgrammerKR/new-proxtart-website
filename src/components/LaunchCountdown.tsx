import React from 'react';
import { Activity } from 'lucide-react';

interface LaunchCountdownProps {
  onNotifySuccess?: (email: string, alreadyRegistered?: boolean) => void;
}

export const LaunchCountdown: React.FC<LaunchCountdownProps> = () => {
  const officers = [
    { name: 'Alex', role: 'CEO', dot: 'bg-blue-500' },
    { name: 'Oliver', role: 'CFO', dot: 'bg-emerald-500' },
    { name: 'Ethan', role: 'CTO', dot: 'bg-indigo-500' },
    { name: 'Nova', role: 'CPO', dot: 'bg-violet-500' },
    { name: 'Maya', role: 'CMO', dot: 'bg-pink-500' },
    { name: 'Atlas', role: 'CIO', dot: 'bg-amber-500' },
    { name: 'Sophia', role: 'People', dot: 'bg-rose-500' },
    { name: 'James', role: 'COO', dot: 'bg-sky-500' },
  ];

  return (
    <div className="w-full max-w-4xl xl:max-w-5xl mx-auto my-10 p-6 sm:p-9 rounded-xl bg-white border border-slate-200 shadow-xs relative text-center overflow-hidden">
      {/* Live System Operational Header */}
      <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-mono mb-4">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        <span>System operational</span>
        <span className="text-slate-300">·</span>
        <span>Quorum 8/8 online</span>
      </div>

      <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
        Autonomous executive governance
      </h3>
      <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
        Deliberate opposing fiduciary strategies, safeguard runway, and auto-dispatch PRDs in real time across your startup lifecycle.
      </p>

      {/* Live Executive Quorum Status Strip */}
      <div className="mt-7 pt-6 border-t border-slate-100">
        <div className="text-xs sm:text-sm font-mono text-slate-500 font-medium mb-3.5 flex items-center justify-center space-x-2">
          <Activity className="w-4 h-4 text-slate-500" />
          <span>Active executive quorum (ready for directives)</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5 max-w-3xl xl:max-w-4xl mx-auto">
          {officers.map((officer) => (
            <div
              key={officer.name}
              className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200/70 text-center flex flex-col items-center justify-center transition-colors hover:border-slate-300 hover:bg-white"
            >
              <div className="flex items-center space-x-1.5">
                <span className={`w-2 h-2 rounded-full ${officer.dot}`} />
                <span className="text-xs sm:text-sm font-semibold text-slate-900">{officer.name}</span>
              </div>
              <span className="text-xs font-mono text-slate-500 font-normal">{officer.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
