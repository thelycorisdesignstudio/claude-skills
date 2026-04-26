export const SKILL_VERSIONS = {
  'senior-code-review': [
    {
      version: '1.0',
      date: '2024-11-01',
      summary: 'Initial release',
      changes: ['Initial skill with 8 review categories', 'Added security, performance, and style sections'],
    },
    {
      version: '1.1',
      date: '2025-01-15',
      summary: 'Added security focus areas',
      changes: [
        '+ Added SQL injection detection rules',
        '+ Added XSS prevention checklist',
        '~ Expanded security section from 3 to 8 rules',
        '- Removed redundant "check for bugs" instruction',
      ],
    },
    {
      version: '1.2',
      date: '2025-03-10',
      summary: 'Performance review overhaul',
      changes: [
        '+ Added N+1 query detection',
        '+ Added memory leak pattern recognition',
        '+ Added bundle size impact assessment',
        '~ Restructured performance section with severity levels',
      ],
    },
    {
      version: '1.3',
      date: '2025-04-20',
      summary: 'Edge case coverage & anti-patterns',
      changes: [
        '+ Added 12 common anti-patterns with fix suggestions',
        '+ Added edge case review section',
        '~ Improved output format to use severity levels (Critical/Warning/Info)',
        '~ Updated examples to use modern JavaScript/TypeScript patterns',
      ],
    },
  ],
  'blog-post-writer': [
    {
      version: '1.0',
      date: '2024-12-01',
      summary: 'Initial release',
      changes: ['Initial skill with tone, structure, and hook rules'],
    },
    {
      version: '1.1',
      date: '2025-02-20',
      summary: 'Anti-cliché rules added',
      changes: [
        '+ Added banned phrase list (37 AI clichés)',
        '+ Added "hook first" opener rule',
        '~ Tightened word count guidance per section',
        '- Removed generic "write well" instructions',
      ],
    },
    {
      version: '1.2',
      date: '2025-04-05',
      summary: 'SEO integration',
      changes: [
        '+ Added SEO-aware heading structure rules',
        '+ Added meta description generation',
        '+ Added internal linking suggestions',
        '~ Updated examples with real before/after comparisons',
      ],
    },
  ],
  'pitch-deck-builder': [
    {
      version: '1.0',
      date: '2024-11-15',
      summary: 'Initial release',
      changes: ['12-slide framework based on Sequoia format'],
    },
    {
      version: '1.1',
      date: '2025-01-30',
      summary: 'Added financial slide guidance',
      changes: [
        '+ Added revenue model slide template',
        '+ Added TAM/SAM/SOM calculation guide',
        '~ Improved problem slide framework with data-first approach',
      ],
    },
    {
      version: '1.2',
      date: '2025-03-25',
      summary: 'YC & a16z format variants',
      changes: [
        '+ Added YC application format section',
        '+ Added a16z crypto-specific variant',
        '+ Added competition slide matrix template',
        '~ Expanded to 15 optional slides with "must-have" flags',
      ],
    },
  ],
  'sql-optimizer': [
    {
      version: '1.0',
      date: '2024-12-10',
      summary: 'Initial release',
      changes: ['Index recommendations, JOIN optimization, subquery elimination'],
    },
    {
      version: '1.1',
      date: '2025-02-05',
      summary: 'PostgreSQL-specific optimizations',
      changes: [
        '+ Added EXPLAIN ANALYZE output interpretation',
        '+ Added PostgreSQL-specific index types (GIN, GiST, BRIN)',
        '+ Added CTE materialization control',
        '~ Improved cost estimation explanations',
      ],
    },
  ],
};
