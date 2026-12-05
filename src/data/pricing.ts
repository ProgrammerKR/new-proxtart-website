import { PricingPlan, FaqItem } from '../types';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Free',
    tagline: 'Essential AI Boardroom for early exploration & micro-ventures',
    monthlyPrice: 0,
    yearlyMonthlyPrice: 0,
    badge: 'Starter',
    sessionCap: 3,
    chatCap: 25,
    workspaces: 1,
    teamSeats: 1,
    features: [
      '8-Officer AI Boardroom (Alex, Atlas, Nova, Ethan, Maya, Oliver, Sophia, James)',
      'Dual Free-Tier Engines: GPT-6 Luna & OpenRouter Gateway',
      '3 Boardroom Sessions / Month',
      '25 Chat Messages / Month',
      '1 Dedicated Workspace Hub',
      '10-Vector Startup Health Scorecard',
      'Standard Model Routing',
      'Community Discussions & Public Docs'
    ],
    notIncluded: [
      'Persistent Venture Memory',
      'PDF & Markdown Formal Minutes Export',
      'High-Reasoning Frontier Engines',
      'Multi-User Team Collaboration'
    ],
    ctaLabel: 'Start for Free'
  },
  {
    id: 'standard',
    name: 'Standard',
    tagline: 'Persistent memory & document context for active early-stage founders',
    monthlyPrice: 999,
    yearlyMonthlyPrice: 799,
    badge: 'Growth Tier',
    sessionCap: 10,
    chatCap: 100,
    workspaces: 1,
    teamSeats: 1,
    features: [
      'Everything in Free Plan',
      '10 Boardroom Sessions / Month',
      '100 Chat Messages / Month',
      'Persistent Company Memory (Store Pitch, TAM & Competitors)',
      'PDF & Markdown Boardroom Minutes Export',
      'Multimodal Document & Screenshot Ingestion',
      'Code Generation & PRD Drafting (Gemini 3.8 Flash)',
      'Automated Task Allocation & Kanban Integration',
      'Priority Email Support (24h SLA)'
    ],
    notIncluded: [
      'Pro Reasoning (Gemini 3.1 Pro / GPT-6.1 Sol)',
      'Multi-User Team Seats',
      'Zero-Cost Failover Protection'
    ],
    ctaLabel: 'Upgrade to Standard'
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Deep C-suite reasoning, financial models & zero-cost failover protection',
    monthlyPrice: 2499,
    yearlyMonthlyPrice: 1999,
    popular: true,
    valueAnchor: {
      highlight: '3.5x Usage at only 2.5x Price',
      subtext: 'Delivers ₹71.40/session vs ₹99.90 in Standard (28.5% lower unit cost)'
    },
    badge: 'Recommended',
    sessionCap: 35,
    chatCap: 350,
    workspaces: 3,
    teamSeats: 2,
    features: [
      'Everything in Standard Plan',
      '35 Boardroom Sessions / Month (3.5x Standard)',
      '350 Chat Messages / Month',
      '3 Dedicated Workspaces for Multiple Ventures',
      '2 Co-Founder Team Seats',
      'Pro Strategic Reasoning (Gemini 3.1 Pro & GPT-6.1 Sol)',
      'Zero-Cost-Delta Failover Circuit Breaker',
      'Cap Table Simulator & SAFE Vesting Visualizer',
      'Financial Runway Engine & Unit Margin Audit',
      'Priority AI Gateway Fast-Lane Queue',
      'Real-Time Telemetry & Token Cost Transparency'
    ],
    notIncluded: [
      'GPT-6 Astra Heavy Mode',
      'Unlimited Team Seats',
      'Dedicated VPC Deployment'
    ],
    ctaLabel: 'Get Pro (Recommended)'
  },
  {
    id: 'advance',
    name: 'Advance',
    tagline: 'High-concurrency deliberation with flagship Astra Heavy Mode for scale-ups',
    monthlyPrice: 4999,
    yearlyMonthlyPrice: 3999,
    badge: 'Scale & Teams',
    sessionCap: 60,
    chatCap: 600,
    workspaces: 10,
    teamSeats: 5,
    features: [
      'Everything in Pro Plan',
      '60 Boardroom Sessions / Month',
      '600 Chat Messages / Month',
      '10 Collaborative Workspaces',
      '5 Multi-User Team Member Seats',
      'Flagship GPT-6 Astra "Heavy Mode" Access',
      'Deterministic Python Financial Sandbox Runtime',
      'Custom Webhooks & External Event Dispatching',
      'Audit Trail Logs with Cryptographic Signatures',
      'Dedicated Slack Connect Channel & Fast SLA (1h)'
    ],
    notIncluded: [
      'Sovereign Indic Voice Stack',
      'Dedicated VPC Infrastructure'
    ],
    ctaLabel: 'Upgrade to Advance'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Custom cluster isolation, sovereign Indic voice pipelines & custom SLAs',
    monthlyPrice: 19999,
    yearlyMonthlyPrice: 15999,
    badge: 'Institutional',
    sessionCap: 'Unlimited',
    chatCap: 'Unlimited',
    workspaces: 'Unlimited',
    teamSeats: 'Unlimited',
    features: [
      'Everything in Advance Plan',
      'Unlimited Boardroom Sessions & Chat Messages',
      'Unlimited Ventures, Workspaces & Team Seats',
      'Custom AI Agent Personas with Domain Model Fine-Tuning',
      'Dedicated Private VPC or On-Premise Air-Gapped Deployment',
      'Full Sarvam Indic Multi-Language Voice Deliberation Pipeline',
      'Custom SLA Guarantees with 99.99% Availability & 15m Response',
      'Dedicated Enterprise Solutions Architect & Cap Table Specialist'
    ],
    ctaLabel: 'Contact Enterprise'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Platform & Intelligence',
    question: 'How is ProXtart different from asking ChatGPT or Claude?',
    answer: 'Generic chatbots are stateless, isolated, and offer generic one-size-fits-all advice. ProXtart operates as an integrated 8-officer executive council that retains persistent 12-sphere institutional memory of your company (cap table, tech stack, customer segments, runway). The officers actively deliberate with opposing fiduciary perspectives, spot hidden blind spots, and auto-dispatch concrete tasks to tools like Linear and GitHub.'
  },
  {
    id: 'faq-2',
    category: 'Security & Governance',
    question: 'Is my startup\'s confidential IP, code, and financial cap table secure?',
    answer: 'Yes, absolutely. ProXtart enforces zero-training agreements with all underlying frontier foundation model providers. Your proprietary directives, cap table metrics, and architectural decisions are encrypted with AES-256 at rest and TLS 1.3 in transit. You retain 100% intellectual property ownership, and can export or cryptographically purge your venture memory at any time.'
  },
  {
    id: 'faq-3',
    category: 'Founder Control',
    question: 'Can the AI executives make unilateral decisions or spend my money?',
    answer: 'No. ProXtart is architected around a strict Founder Sovereign Veto. The AI officers deliberate, surface recommendations, draft production-grade PRDs, model runway scenarios, and stage tasks—but zero code is deployed to production, zero contracts are finalized, and zero financial outlays occur without explicit founder authorization.'
  },
  {
    id: 'faq-4',
    category: 'Ecosystem & Tools',
    question: 'Can I connect ProXtart to my existing GitHub, Linear, or Slack workspace?',
    answer: 'Yes. ProXtart connects directly to Linear, GitHub Issues, Jira, Slack, Notion, and Google Workspace. Once the executive council achieves consensus on a strategic directive, James (COO) and Ethan (CTO) structure and dispatch actionable tickets with acceptance criteria into your backlog.'
  },
  {
    id: 'faq-5',
    category: 'Access & Checkout',
    question: 'How does billing work and can I upgrade or cancel anytime?',
    answer: 'All payments are handled securely via Razorpay with support for UPI, Credit/Debit cards, NetBanking, and international cards. Upgrade, downgrade, or cancel your subscription at any time directly from your workspace billing dashboard with zero lock-in.'
  },
  {
    id: 'faq-6',
    category: 'Economics & ROI',
    question: 'How does the ROI compare to hiring fractional executives or agencies?',
    answer: 'Hiring a single fractional CTO or CFO typically costs ₹3,00,000 to ₹8,00,000 per month with asynchronous latency. ProXtart provides 8 specialized officers working 24/7 in real-time synergy starting at ₹0 for free exploration, and just ₹2,499/month for full Pro strategic reasoning, saving founders over 60+ hours per month.'
  }
];
