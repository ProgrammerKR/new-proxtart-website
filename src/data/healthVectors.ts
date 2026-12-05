import { HealthVector } from '../types';

export const HEALTH_VECTORS: HealthVector[] = [
  {
    id: 'pmf',
    name: 'Product-Market Fit',
    score: 88,
    status: 'Strong',
    category: 'Strategic',
    detail: 'Cohort retention curves flattening at 42% D30. High organic referral volume across engineering teams.',
    impactMetric: '42% D30 Retention'
  },
  {
    id: 'runway',
    name: 'Capital Runway',
    score: 94,
    status: 'Optimal',
    category: 'Financial',
    detail: '19.4 months of runway at current net burn. CFO models zero cash crunch risk under 3 growth scenarios.',
    impactMetric: '19.4 Mos Runway'
  },
  {
    id: 'tech',
    name: 'Technical Scalability',
    score: 96,
    status: 'Optimal',
    category: 'Operational',
    detail: 'Next.js App Router + Prisma multi-tenant architecture with sub-45ms average P95 response times.',
    impactMetric: '45ms P95 Latency'
  },
  {
    id: 'gtm',
    name: 'GTM & Sales Velocity',
    score: 81,
    status: 'Accelerating',
    category: 'Strategic',
    detail: 'Qualified outbound lead response up 38% MoM. Inbound organic technical content compounding steadily.',
    impactMetric: '+38% MoM Pipeline'
  },
  {
    id: 'economics',
    name: 'Unit Economics',
    score: 89,
    status: 'Strong',
    category: 'Financial',
    detail: 'LTV/CAC ratio sustained at 5.2x. Gross margin maintained at 84% after all AI inference compute costs.',
    impactMetric: '5.2x LTV/CAC'
  },
  {
    id: 'governance',
    name: 'Team Governance',
    score: 95,
    status: 'Optimal',
    category: 'Operational',
    detail: 'All 8 executive AI officers operating with zero context loss and strict RACI validation matrices.',
    impactMetric: '100% RACI Adherence'
  },
  {
    id: 'security',
    name: 'Compliance & Security',
    score: 97,
    status: 'Audit-Ready',
    category: 'Operational',
    detail: 'Zero-retention LLM privacy contracts, AES-256 encrypted institutional memory, SOC-2 readiness.',
    impactMetric: 'SOC-2 Ready'
  },
  {
    id: 'churn',
    name: 'Customer Churn Risk',
    score: 86,
    status: 'Strong',
    category: 'Strategic',
    detail: 'Monthly logo churn under 1.6%. Net Promoter Score currently resting high at +71.',
    impactMetric: '1.6% Monthly Churn'
  },
  {
    id: 'moat',
    name: 'Competitive Defensibility',
    score: 91,
    status: 'Optimal',
    category: 'Strategic',
    detail: 'Proprietary 12-category enterprise memory graph cannot be duplicated by generic single-prompt chatbots.',
    impactMetric: '12-Sphere Graph'
  },
  {
    id: 'momentum',
    name: 'Execution Momentum',
    score: 94,
    status: 'Optimal',
    category: 'Operational',
    detail: '18 PRDs executed into production code and deployed with zero founder bottleneck in last 30 days.',
    impactMetric: '18 PRDs Deployed'
  }
];
