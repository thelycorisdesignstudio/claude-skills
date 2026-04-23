// Auto-generated index — aggregates all category skill files + legacy skills
import { SKILLS as LEGACY_SKILLS } from '../skills-legacy.js';

import { CODING_SKILLS } from './coding.js';
import { FRONTEND_SKILLS } from './frontend.js';
import { BACKEND_SKILLS } from './backend.js';
import { DEVOPS_SKILLS } from './devops.js';
import { WRITING_SKILLS } from './writing.js';
import { MARKETING_SKILLS } from './marketing.js';
import { COMMUNICATION_SKILLS } from './communication.js';
import { BUSINESS_SKILLS } from './business.js';
import { RESEARCH_SKILLS } from './research.js';

export const CATEGORIES = [
  { id: 'coding',         name: 'Code & Engineering',        icon: '{ }', color: '#2563eb', bg: 'rgba(37,99,235,0.08)' },
  { id: 'frontend',       name: 'Frontend Development',      icon: '</>', color: '#7c3aed', bg: 'rgba(124,58,237,0.08)' },
  { id: 'backend',        name: 'Backend & APIs',            icon: '[ ]', color: '#0891b2', bg: 'rgba(8,145,178,0.08)' },
  { id: 'devops',         name: 'DevOps & Infrastructure',   icon: '>_',  color: '#059669', bg: 'rgba(5,150,105,0.08)' },
  { id: 'data',           name: 'Data & Analytics',          icon: '#',   color: '#d97706', bg: 'rgba(217,119,6,0.08)' },
  { id: 'design',         name: 'Design & UX',               icon: '~',   color: '#db2777', bg: 'rgba(219,39,119,0.08)' },
  { id: 'writing',        name: 'Writing & Content',         icon: 'Aa',  color: '#9333ea', bg: 'rgba(147,51,234,0.08)' },
  { id: 'marketing',      name: 'Marketing & Growth',        icon: '@',   color: '#e11d48', bg: 'rgba(225,29,72,0.08)' },
  { id: 'communication',  name: 'Communication',             icon: '>>',  color: '#0d9488', bg: 'rgba(13,148,136,0.08)' },
  { id: 'business',       name: 'Business & Strategy',       icon: '+',   color: '#1d4ed8', bg: 'rgba(29,78,216,0.08)' },
  { id: 'productivity',   name: 'Productivity & Ops',        icon: '=',   color: '#ca8a04', bg: 'rgba(202,138,4,0.08)' },
  { id: 'legal',          name: 'Legal & Compliance',        icon: '&',   color: '#4f46e5', bg: 'rgba(79,70,229,0.08)' },
  { id: 'research',       name: 'Research & Analysis',       icon: '?',   color: '#0284c7', bg: 'rgba(2,132,199,0.08)' },
];

// Merge all new category skills
const NEW_SKILLS = [
  ...CODING_SKILLS,
  ...FRONTEND_SKILLS,
  ...BACKEND_SKILLS,
  ...DEVOPS_SKILLS,
  ...WRITING_SKILLS,
  ...MARKETING_SKILLS,
  ...COMMUNICATION_SKILLS,
  ...BUSINESS_SKILLS,
  ...RESEARCH_SKILLS,
];

// Combine legacy (original 40 detailed skills) + new 1000+ skills
// De-duplicate by id — new skills with same id as legacy will be skipped
const seenIds = new Set();
const combined = [];

for (const skill of LEGACY_SKILLS) {
  if (!seenIds.has(skill.id)) {
    seenIds.add(skill.id);
    combined.push(skill);
  }
}
for (const skill of NEW_SKILLS) {
  if (!seenIds.has(skill.id)) {
    seenIds.add(skill.id);
    combined.push(skill);
  }
}

export const SKILLS = combined;

// Attach counts to categories
CATEGORIES.forEach((cat) => {
  cat.count = combined.filter((s) => s.category === cat.id).length;
});
