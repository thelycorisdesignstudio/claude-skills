export const STACKS = [
  {
    id: 'dubai-saas-founder',
    name: 'The Dubai SaaS Founder Stack',
    description: 'Everything you need to launch a SaaS company in Dubai — from trade license to first investor update.',
    author: 'Lycoris Labs',
    downloads: 4820,
    skills: ['trade-license-advisor', 'mohre-offer-letter', 'uae-tenancy-contract', 'vat-registration', 'investor-update', 'pitch-deck-builder'],
    tags: ['UAE', 'SaaS', 'startup', 'Dubai'],
    color: '#febc77',
    icon: '🚀',
    featured: true,
  },
  {
    id: 'freelance-developer',
    name: 'The Freelance Developer Stack',
    description: 'Client proposals, code review, project scoping, invoicing, and contract drafting — the full freelance workflow.',
    author: 'Community',
    downloads: 6340,
    skills: ['senior-code-review', 'project-scoping', 'freelance-proposal', 'technical-writing', 'client-contract', 'invoice-generator'],
    tags: ['freelance', 'developer', 'business'],
    color: '#8db7d7',
    icon: '💻',
    featured: true,
  },
  {
    id: 'content-machine',
    name: 'The Content Machine Stack',
    description: 'Blog posts, social media, newsletters, SEO optimization, and content calendars — a full content pipeline.',
    author: 'Community',
    downloads: 5120,
    skills: ['blog-post-writer', 'seo-optimizer', 'social-media-strategy', 'newsletter-writer', 'content-calendar', 'headline-generator'],
    tags: ['content', 'marketing', 'writing', 'SEO'],
    color: '#edbb8b',
    icon: '✍️',
    featured: true,
  },
  {
    id: 'data-analyst',
    name: 'The Data Analyst Stack',
    description: 'SQL optimization, dashboard design, data modeling, ETL pipelines, and executive reporting in one bundle.',
    author: 'Community',
    downloads: 3980,
    skills: ['sql-optimizer', 'dashboard-designer', 'data-modeling', 'etl-pipeline', 'executive-report', 'data-cleaning'],
    tags: ['data', 'SQL', 'analytics', 'dashboards'],
    color: '#daba9f',
    icon: '📊',
    featured: false,
  },
  {
    id: 'startup-fundraise',
    name: 'The Fundraising Stack',
    description: 'Pitch deck, financial model, investor memo, term sheet review, and due diligence prep — raise your round.',
    author: 'Lycoris Labs',
    downloads: 3450,
    skills: ['pitch-deck-builder', 'financial-model', 'investor-update', 'term-sheet-review', 'due-diligence', 'cap-table-manager'],
    tags: ['fundraising', 'startup', 'investors', 'pitch'],
    color: '#c4b9b2',
    icon: '💰',
    featured: true,
  },
  {
    id: 'devops-pro',
    name: 'The DevOps Pro Stack',
    description: 'CI/CD pipelines, Docker configs, Kubernetes manifests, monitoring setup, and incident response playbooks.',
    author: 'Community',
    downloads: 4200,
    skills: ['cicd-pipeline', 'docker-config', 'kubernetes-manifest', 'monitoring-setup', 'incident-response', 'terraform-modules'],
    tags: ['DevOps', 'CI/CD', 'Docker', 'Kubernetes'],
    color: '#acb8c4',
    icon: '⚙️',
    featured: false,
  },
  {
    id: 'freelance-lawyer',
    name: 'The Freelance Lawyer Stack',
    description: 'Contract review, NDA drafting, privacy policy, terms of service, and compliance checklists for solo practitioners.',
    author: 'Lycoris Labs',
    downloads: 2890,
    skills: ['contract-review', 'nda-drafter', 'privacy-policy', 'terms-of-service', 'compliance-checklist', 'legal-memo'],
    tags: ['legal', 'contracts', 'compliance', 'freelance'],
    color: '#febc77',
    icon: '⚖️',
    featured: false,
  },
  {
    id: 'day-trader',
    name: 'The Day-Trader Stack',
    description: 'Market analysis, risk assessment, trade journaling, portfolio review, and sentiment analysis for active traders.',
    author: 'Community',
    downloads: 2340,
    skills: ['market-analysis', 'risk-assessment', 'trade-journal', 'portfolio-review', 'sentiment-analysis', 'financial-news-digest'],
    tags: ['trading', 'finance', 'markets', 'analysis'],
    color: '#8db7d7',
    icon: '📈',
    featured: false,
  },
];

export function getUserStacks() {
  try {
    return JSON.parse(localStorage.getItem('sfc_user_stacks') || '[]');
  } catch { return []; }
}

export function saveUserStack(stack) {
  const stacks = getUserStacks();
  const idx = stacks.findIndex(s => s.id === stack.id);
  if (idx >= 0) stacks[idx] = stack;
  else stacks.push(stack);
  localStorage.setItem('sfc_user_stacks', JSON.stringify(stacks));
}

export function deleteUserStack(id) {
  const stacks = getUserStacks().filter(s => s.id !== id);
  localStorage.setItem('sfc_user_stacks', JSON.stringify(stacks));
}
