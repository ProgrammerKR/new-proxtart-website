import React, { useState } from 'react';
import {
  Cpu,
  Database,
  Lock,
  GitBranch,
  CheckCircle2,
  Workflow
} from 'lucide-react';

export const ArchitectureFeatures: React.FC = () => {
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      title: 'Autonomous Consensus Engine',
      subtitle: 'Multi-Agent Adversarial Arbitration',
      icon: <Cpu className="w-5 h-5 text-blue-600" />,
      description:
        'Officers do not just echo prompts. When a strategic dilemma arises, officers with divergent mandates debate in a multi-round deliberation cycle until mathematical consensus is reached.',
      details: [
        'Adversarial debate across financial, technical, and product vectors',
        'Formal RACI framework embedded into every decision token',
        'Prevents premature optimization and catastrophic single-agent bias'
      ],
      codeSnippet: `// Multi-Agent Deliberation Chamber Protocol
const session = await consensusEngine.deliberate({
  directive: "Pivot to Mid-Market Enterprise SaaS",
  fiduciaries: ["CEO", "CFO", "CTO", "CPO", "CIO"],
  consensusThreshold: 0.85,
  maxRounds: 3
});
// Outcome: Unanimous Alignment (Score: 0.94)`
    },
    {
      title: '12-Sphere Memory Graph',
      subtitle: 'Zero Context Loss Institutional Store',
      icon: <Database className="w-5 h-5 text-cyan-600" />,
      description:
        'Unlike generic chats where past decisions evaporate, ProXtart stores cap tables, architecture decisions, PRDs, customer profiles, and team velocity in an interconnected knowledge graph.',
      details: [
        'Continuous entity graph across cap table, codebase, and OKRs',
        'Cross-officer context inheritance with zero semantic drift',
        'Instant recall of previous board agreements and pivot rationale'
      ],
      codeSnippet: `// 12-Sphere Institutional Context Query
const ventureContext = await memoryGraph.resolve({
  spheres: ["CAP_TABLE", "ARCHITECTURE_RFC", "GTM_METRICS"],
  timeframe: "CURRENT_RUNWAY",
  accessLevel: "EXECUTIVE_BOARD"
});
// Total institutional tokens: 148,200 entities`
    },
    {
      title: 'Founder Sovereign Veto',
      subtitle: 'Air-Gapped Approval Gateways',
      icon: <Lock className="w-5 h-5 text-emerald-600" />,
      description:
        'You remain the final authority. No code deploys, no contracts are executed, and no financial models are locked without explicit cryptographic founder approval.',
      details: [
        'Strict human-in-the-loop guardrails for all production actions',
        'Audit-logged executive sign-offs before GitHub or Linear dispatch',
        'Zero-retention model agreements with frontier LLM providers'
      ],
      codeSnippet: `// Sovereign Founder Veto Guard
if (!directive.hasFounderSignature(founderKey)) {
  await dispatchPipeline.holdInStaging({
    reason: "Awaiting Founder Sovereign Authorization",
    timeoutHours: 48
  });
}`
    },
    {
      title: 'Ecosystem Connectors',
      subtitle: 'Native Linear, GitHub, Slack & Notion Sync',
      icon: <GitBranch className="w-5 h-5 text-purple-600" />,
      description:
        'ProXtart does not trap value inside a dashboard. Strategic PRDs flow straight into Linear backlogs, architectural RFCs push to GitHub markdown, and status briefs land in Slack.',
      details: [
        'Bi-directional synchronization with Linear, Jira, and GitHub',
        'Automatic task breakdown into epics, stories, and acceptance tests',
        'Slack & Discord daily standup summaries with consensus telemetry'
      ],
      codeSnippet: `// Automated Linear & GitHub Issue Dispatch
await jamesCOO.syncBacklog({
  prds: [novaCPO.currentPRD],
  destination: "LINEAR_WORKSPACE",
  labels: ["P0-Critical", "Enterprise-SAML"],
  assigneeRules: "AUTO_ENGINEERING_ROSTER"
});`
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50/50 border-y border-slate-200 relative">
      <div className="w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
            Engine architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
            Built for venture scale
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Infrastructure designed for autonomous decision governance, enterprise security compliance, and persistent institutional memory.
          </p>
        </div>

        {/* 4 Pillars Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Left: Pillar Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {pillars.map((pillar, idx) => {
              const isSelected = activePillar === idx;
              return (
                <div
                  key={pillar.title}
                  onClick={() => setActivePillar(idx)}
                  className={`p-4 sm:p-5 rounded-xl cursor-pointer transition-colors border ${isSelected
                      ? 'bg-white border-slate-400 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div
                      className={`p-2 rounded-lg ${isSelected ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                    >
                      {pillar.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base text-slate-900">{pillar.title}</h3>
                      <div className="text-xs sm:text-sm text-slate-500 font-mono">{pillar.subtitle}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Active Pillar Deep Dive Card */}
          <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
                <Workflow className="w-4 h-4" />
                <span>Pillar • {pillars[activePillar].title}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
                {pillars[activePillar].subtitle}
              </h3>
              <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {pillars[activePillar].description}
              </p>

              {/* Bullet Points */}
              <div className="mt-6 space-y-2.5">
                {pillars[activePillar].details.map((detail, i) => (
                  <div key={i} className="flex items-center space-x-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code / Architecture Snippet in Clean Light Developer Terminal */}
            <div className="mt-7 pt-5 border-t border-slate-100">
              <div className="text-xs sm:text-sm font-mono text-slate-500 mb-2.5 flex items-center justify-between font-normal">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                  </div>
                  <span className="text-slate-500 ml-1">Kernel logic</span>
                </div>
                <span className="text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200 text-xs font-mono font-medium">
                  TypeScript
                </span>
              </div>
              <pre className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm font-mono text-slate-800 overflow-x-auto leading-relaxed shadow-2xs">
                <code>{pillars[activePillar].codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
