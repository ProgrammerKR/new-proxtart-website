export interface Officer {
  id: string;
  name: string;
  role: string;
  title: string;
  designation: string;
  department: string;
  avatar: string;
  badge: string;
  age: number;
  education: string;
  motto: string;
  background: string;
  focusArea: string;
  badgeColor: string;
  borderColor: string;
  textColor: string;
  accentBg: string;
  summary: string;
  mandate: string;
  fiduciaryLens: string;
  outputArtifacts: string[];
  keyCapabilities: string[];
  tools: string[];
  level: string;
  category: 'core' | 'tech' | 'growth';
}

export interface DialogueItem {
  officerId: string;
  agent: string;
  role: string;
  avatar: string;
  colorClass: string;
  badgeClass: string;
  message: string;
  focusArea: string;
}

export interface DeliberationScenario {
  id: string;
  title: string;
  tag: string;
  context: string;
  founderDirective: string;
  dialogues: DialogueItem[];
  consensusVerdict: string;
  actionItems: string[];
}

export interface HealthVector {
  id: string;
  name: string;
  score: number;
  status: 'Optimal' | 'Strong' | 'Accelerating' | 'Audit-Ready' | 'Caution';
  category: 'Strategic' | 'Financial' | 'Operational';
  detail: string;
  impactMetric: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  monthlyPrice: number; // in INR
  yearlyMonthlyPrice: number; // in INR per month when billed yearly
  popular?: boolean;
  valueAnchor?: {
    highlight: string;
    subtext: string;
  };
  sessionCap: number | 'Unlimited';
  chatCap: number | 'Unlimited';
  workspaces: number | 'Unlimited';
  teamSeats: number | 'Unlimited';
  features: string[];
  notIncluded?: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
