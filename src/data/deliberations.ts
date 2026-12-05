import { DeliberationScenario } from '../types';

export const SCENARIOS: Record<string, DeliberationScenario> = {
  b2b: {
    id: 'b2b',
    title: 'Pivot to High-ACV B2B Enterprise SaaS',
    tag: 'Strategic Pivot',
    context: 'Founder Directive: Consumer acquisition CAC has spiked to ₹7,000 against a ₹1,800 LTV. Founder proposes pivoting our core orchestration engine to mid-market enterprise teams with ₹20,00,000 ARR contracts.',
    founderDirective: 'Should we pause consumer signups and pivot engineering resources to enterprise workspaces immediately?',
    dialogues: [
      {
        officerId: 'agent-alex',
        agent: 'Alex',
        role: 'CEO',
        avatar: '/avatars/alex.svg',
        colorClass: 'border-blue-500/40 text-blue-700',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
        message: 'Acknowledged. Consumer retention unit economics do not support our current 14-month runway. Ethan and Nova, evaluate technical refactoring for SAML SSO and multi-tenant workspaces. Oliver, model runway impact assuming a 90-day B2B enterprise sales cycle.',
        focusArea: 'Orchestration Directive'
      },
      {
        officerId: 'agent-atlas',
        agent: 'Atlas',
        role: 'CIO',
        avatar: '/avatars/atlas.svg',
        colorClass: 'border-sky-500/40 text-sky-700',
        badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
        message: 'Market intelligence verified: Mid-market SaaS TAM in this sector is $4.8B growing at 24% CAGR. Primary incumbents lack AI-native orchestration. Ideal customer profile: Series A-B companies with 25-100 engineers seeking autonomous operational governance.',
        focusArea: 'Market & ICP Validation'
      },
      {
        officerId: 'agent-nova',
        agent: 'Nova',
        role: 'CPO',
        avatar: '/avatars/nova.svg',
        colorClass: 'border-purple-500/40 text-purple-700',
        badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
        message: 'PRD drafted: Shifting roadmap priority to multi-tenant workspace permissions, audit logging, and team-shared institutional memory. Deprecating consumer onboarding flow by Friday to eliminate noise.',
        focusArea: 'PRD & Feature Scope'
      },
      {
        officerId: 'agent-ethan',
        agent: 'Ethan',
        role: 'CTO',
        avatar: '/avatars/ethan.svg',
        colorClass: 'border-emerald-500/40 text-emerald-700',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        message: 'Architecture audit: Our PostgreSQL + Prisma schema already supports tenant isolation via OrganizationId. We need 3 days to add RBAC middleware and SOC2-compliant AES-256 encryption at rest.',
        focusArea: 'Technical Feasibility'
      },
      {
        officerId: 'agent-oliver',
        agent: 'Oliver',
        role: 'CFO',
        avatar: '/avatars/oliver.svg',
        colorClass: 'border-amber-500/40 text-amber-700',
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
        message: 'Financial synthesis: Closing just 3 pilot enterprise accounts at ₹1,60,000/mo extends our runway from 14 to 26 months. Recommended pricing tier: ₹1,50,000/mo base + ₹8,000/seat/mo.',
        focusArea: 'Runway & Unit Economics'
      },
      {
        officerId: 'agent-james',
        agent: 'James',
        role: 'COO',
        avatar: '/avatars/james.svg',
        colorClass: 'border-slate-500/40 text-slate-700',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
        message: 'Dispatched 7 prioritized tasks to Linear & GitHub: 1) Enterprise PRD, 2) RBAC schema migration, 3) Pilot agreement template, 4) Outbound sequence to 40 warm ICP founders.',
        focusArea: 'Execution Hand-off'
      }
    ],
    consensusVerdict: 'Consensus Approved: Pivot authorized with 100% executive unanimity. Focus immediately on 3 paid pilots (₹60,00,000 pipeline) with a 2-week sprint to deliver enterprise workspace isolation.',
    actionItems: [
      'Ship RBAC database migration within 72 hours',
      'Deploy enterprise pricing calculator on workspace',
      'Initiate 40-account targeted founder outbound campaign'
    ]
  },
  fundraise: {
    id: 'fundraise',
    title: '₹12 Crore Seed Round vs Bootstrapped Profitability',
    tag: 'Capital Strategy',
    context: 'Founder Directive: Received an unsolicited ₹12 Crore term sheet at a ₹75 Crore pre-money valuation (13.8% dilution). Should we take institutional venture capital or bootstrap to cash flow positive?',
    founderDirective: 'Evaluate the 13.8% dilution against our current 18% MoM growth rate and competitive threat level.',
    dialogues: [
      {
        officerId: 'agent-oliver',
        agent: 'Oliver',
        role: 'CFO',
        avatar: '/avatars/oliver.svg',
        colorClass: 'border-amber-500/40 text-amber-700',
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
        message: 'Runway analysis: Current MRR is ₹18,00,000 with 18% MoM growth and 82% gross margin. At our current ₹25,00,000/mo burn rate, we reach cash-flow breakeven in 5 months without outside capital.',
        focusArea: 'Cash Breakeven Timeline'
      },
      {
        officerId: 'agent-atlas',
        agent: 'Atlas',
        role: 'CIO',
        avatar: '/avatars/atlas.svg',
        colorClass: 'border-sky-500/40 text-sky-700',
        badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
        message: 'Competitive landscape warning: Two venture-backed competitors raised $4M rounds last quarter. If we bootstrap, we risk losing the high-velocity developer mindshare window within 6 months.',
        focusArea: 'Competitor Velocity Risk'
      },
      {
        officerId: 'agent-maya',
        agent: 'Maya',
        role: 'CMO',
        avatar: '/avatars/maya.svg',
        colorClass: 'border-pink-500/40 text-pink-700',
        badgeClass: 'bg-pink-50 text-pink-700 border-pink-200',
        message: 'GTM opportunity: An extra ₹25,00,000 growth budget allows us to dominate high-intent category search terms and launch an aggressive developer advocacy program, reducing CAC by 42%.',
        focusArea: 'Growth Acceleration'
      },
      {
        officerId: 'agent-alex',
        agent: 'Alex',
        role: 'CEO',
        avatar: '/avatars/alex.svg',
        colorClass: 'border-blue-500/40 text-blue-700',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
        message: 'Arbitration: ₹75 Crore pre-money undervalues our 82% margins. Counter-offer with a ₹90 Crore valuation cap on a standard post-money SAFE, reserving ₹3 Crore for engineering expansion. If lead agrees, sign within 7 business days.',
        focusArea: 'Executive Counter-Offer'
      }
    ],
    consensusVerdict: 'Consensus Approved: Counter-offer with ₹90 Crore valuation SAFE. Accelerate GTM to dominate market positioning while maintaining founder equity control.',
    actionItems: [
      'Issue standardized YC SAFE counter-proposal at ₹90 Crore cap',
      'Allocate ₹3 Crore earmarked budget for engineering hires',
      'Preserve minimum 24-month operational runway reserve'
    ]
  },
  security: {
    id: 'security',
    title: 'SOC 2 Type II Compliance & Enterprise Data Sovereignty',
    tag: 'Enterprise Governance',
    context: 'Founder Directive: A Tier-1 enterprise prospect requires SOC 2 Type II compliance and zero data training retention before signing an annual contract.',
    founderDirective: 'Can we guarantee zero LLM data leakage and pass third-party security audits without pausing ongoing roadmap sprints?',
    dialogues: [
      {
        officerId: 'agent-ethan',
        agent: 'Ethan',
        role: 'CTO',
        avatar: '/avatars/ethan.svg',
        colorClass: 'border-emerald-500/40 text-emerald-700',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        message: 'Technical readiness: Our AWS/Supabase infrastructure already enforces AES-256 at rest and TLS 1.3 in transit. Zero-retention enterprise agreements are active on all LLM API gateways. Audit logs are tamper-evident.',
        focusArea: 'Cryptographic Architecture'
      },
      {
        officerId: 'agent-sophia',
        agent: 'Sophia',
        role: 'CPO Org',
        avatar: '/avatars/sophia.svg',
        colorClass: 'border-indigo-500/40 text-indigo-700',
        badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        message: 'People Ops & Compliance: Security awareness training SOPs and clean laptop policies are drafted. Background check partner integrated into our onboarding pipeline.',
        focusArea: 'Governance & SOPs'
      },
      {
        officerId: 'agent-nova',
        agent: 'Nova',
        role: 'CPO',
        avatar: '/avatars/nova.svg',
        colorClass: 'border-purple-500/40 text-purple-700',
        badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
        message: 'Product privacy controls: Added customer-managed data residency toggles (US/EU/IN) and instant GDPR/DPDP data purge buttons inside the settings module.',
        focusArea: 'User Data Sovereignty'
      },
      {
        officerId: 'agent-alex',
        agent: 'Alex',
        role: 'CEO',
        avatar: '/avatars/alex.svg',
        colorClass: 'border-blue-500/40 text-blue-700',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
        message: 'Executive sign-off: Ethan to issue our standardized Enterprise Security Whitepaper today. James to schedule SOC2 audit kickoff for next month. Authorize contract closure.',
        focusArea: 'Board Authorization'
      }
    ],
    consensusVerdict: 'Consensus Approved: Enterprise compliance verified. Zero data training policy certified. Security packet generated for client signature.',
    actionItems: [
      'Export and deliver cryptographically signed Security Whitepaper',
      'Sign enterprise MSA with zero-retention privacy addendum',
      'Schedule formal SOC 2 audit window with auditor'
    ]
  }
};
