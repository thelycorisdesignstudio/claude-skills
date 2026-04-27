<div align="center">

# SkillsforClaude

### The Ultimate Open-Source Skill Catalog for Claude AI

**500+ expert SKILL.md files that turn Claude into a domain specialist.**

Code review. Blog writing. Legal drafts. Data pipelines. DevOps. Marketing. Business strategy. And much more.

Browse. Copy. Done.

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/Skills-500%2B-2563eb)]()
[![Categories](https://img.shields.io/badge/Categories-13-2563eb)]()
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)]()

[Live Site](https://skillsforclaude.thelycoris.com) | [Browse Skills](https://skillsforclaude.thelycoris.com/browse) | [Guides](https://skillsforclaude.thelycoris.com/guides)

---

*A [Lycoris Labs](https://github.com/thelycorisdesignstudio) product.*

</div>

---

## What is SkillsforClaude?

SkillsforClaude is an open-source catalog of expertly crafted **SKILL.md** files for [Claude AI](https://claude.ai) by Anthropic. Each skill is a structured markdown document packed with domain-specific rules, best practices, edge cases, output formats, and real-world examples — designed to transform Claude from a general-purpose assistant into a focused domain specialist.

No fine-tuning. No prompting gymnastics. No re-explaining the same standards every session. Install a skill once, and Claude applies that expertise automatically — every time.

### Why Skills Beat Prompts

| | Regular Prompts | SKILL.md Files |
|---|---|---|
| **Persistence** | One-time, forgotten next session | Permanent, always active |
| **Structure** | Ad-hoc, inconsistent | Tested format with rules, examples, anti-patterns |
| **Quality** | Variable output each time | Consistent, high-standard results |
| **Reusability** | Copy-paste every time | Install once, use forever |
| **Composability** | One prompt at a time | Stack multiple skills without conflicts |

---

## The Catalog

**511 skills** across **13 categories**, covering every major discipline:

| Category | Skills | Description |
|----------|--------|-------------|
| **Code & Engineering** | 62 | Algorithm design, design patterns, clean code, debugging, testing, language-specific patterns (Python, Rust, Go, TypeScript, Java, C#, C++, Ruby, PHP, Kotlin, Swift, Elixir, Scala) |
| **Frontend Development** | 44 | React components, CSS architecture, accessibility, performance, animations, responsive design, state management, component libraries |
| **Backend & APIs** | 53 | REST API design, GraphQL, authentication, database optimization, caching strategies, microservices, message queues, serverless |
| **DevOps & Infrastructure** | 52 | Docker, Kubernetes, Terraform, CI/CD pipelines, monitoring, logging, incident response, cloud architecture (AWS/GCP/Azure) |
| **Writing & Content** | 52 | Blog posts, technical documentation, copywriting, email campaigns, social media, whitepapers, case studies, press releases |
| **Marketing & Growth** | 52 | SEO strategy, content marketing, paid ads, conversion optimization, analytics, growth experiments, brand positioning |
| **Communication** | 52 | Meeting facilitation, stakeholder updates, difficult conversations, negotiation, presentation design, feedback delivery |
| **Business & Strategy** | 52 | Pitch decks, OKRs, competitive analysis, market sizing, financial modeling, product strategy, go-to-market planning |
| **Research & Analysis** | 52 | User research, competitive studies, data synthesis, survey design, insight frameworks, literature reviews |
| **Data & Analytics** | 3 | SQL optimization, data pipeline design, dashboard creation |
| **Design & UX** | 3 | UI audit, design system creation, UX research synthesis |
| **Productivity & Ops** | 3 | Workflow automation, project planning, process documentation |
| **Legal & Compliance** | 3 | NDA review, contract drafting, compliance checklists |

Plus **8 in-depth guides** and **43 keyboard shortcuts** for Claude Code power users.

---

## Quick Start

### Option 1: Browse and Copy (Fastest)

1. Visit [skillsforclaude.thelycoris.com](https://skillsforclaude.thelycoris.com)
2. Find a skill you need
3. Click **Copy** or **Download**
4. Place it in `~/.claude/skills/your-skill-name/SKILL.md`

### Option 2: Clone the Repository

```bash
git clone https://github.com/thelycorisdesignstudio/claude-skills.git
cd claude-skills
```

### Option 3: Direct Install via CLI

```bash
# Create the skills directory
mkdir -p ~/.claude/skills/code-review

# Copy a skill file
cp path/to/code-review.SKILL.md ~/.claude/skills/code-review/SKILL.md

# That's it. Claude now reviews code like a principal engineer.
claude "review this PR for security issues"
```

---

## How Skills Work

A SKILL.md file follows a structured format:

```markdown
---
name: Senior Code Review
trigger: When asked to review code or a pull request
---

# Senior Code Review

Review in this priority order:

1. **Correctness** — trace logic for happy path + edge cases
2. **Security** — injection, auth, secrets, CSRF, XSS
3. **Performance** — N+1, unnecessary work, memory leaks
4. **Readability** — naming, function size, abstraction level
5. **Testing** — what's NOT tested? Behavior vs implementation?

## Output format
Summary -> Critical -> Important -> Minor
Each issue: line ref + why + fix

## Anti-patterns
- Don't rubber-stamp with "LGTM" without real analysis
- Don't nitpick formatting when there are logic bugs
- Don't suggest rewrites when a small fix works
```

When Claude reads this skill, it doesn't just follow instructions — it absorbs the mental model of a specialist. Every skill includes:

- **Trigger conditions** — when the skill should activate
- **Core rules** — prioritized domain expertise
- **Output format** — consistent, structured responses
- **Examples** — real-world scenarios with expected output
- **Anti-patterns** — common mistakes to avoid

---

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ 
- npm or yarn

### Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The app runs at `http://localhost:5173`.

### Production Build

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

The built files are in the `dist/` directory, ready for deployment to any static hosting provider.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18 |
| **Build Tool** | Vite 8 |
| **Routing** | React Router v6 |
| **Styling** | Vanilla CSS with custom properties |
| **Fonts** | SF Pro (system) / Inter (fallback) + JetBrains Mono |
| **Deployment** | Static SPA — works on Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3 |

### Design System

- **Colors**: Blue (`#2563eb`) for CTAs and interactive elements. Black/white text only.
- **Typography**: Apple SF Pro system font stack with Inter as cross-platform fallback.
- **Layout**: Clean, flat design. No gradients. No glassmorphism. Generous whitespace.
- **Components**: Cards, modals, accordion FAQ, terminal-style code previews, responsive grid layouts.

---

## Project Structure

```
client/
├── public/
│   ├── favicon.svg          # App favicon
│   ├── logo.svg             # Full logo with wordmark
│   ├── robots.txt           # SEO crawl rules
│   ├── sitemap.xml          # Sitemap for search engines
│   └── _redirects           # Netlify SPA redirect rules
├── src/
│   ├── components/
│   │   ├── SkillCard.jsx    # Individual skill card component
│   │   ├── SkillModal.jsx   # Skill detail/preview modal
│   │   └── Toast.jsx        # Notification toast component
│   ├── data/
│   │   ├── skills/
│   │   │   ├── index.js     # Aggregates all skill files + categories
│   │   │   ├── coding.js    # 62 Code & Engineering skills
│   │   │   ├── frontend.js  # 44 Frontend Development skills
│   │   │   ├── backend.js   # 53 Backend & APIs skills
│   │   │   ├── devops.js    # 52 DevOps & Infrastructure skills
│   │   │   ├── writing.js   # 52 Writing & Content skills
│   │   │   ├── marketing.js # 52 Marketing & Growth skills
│   │   │   ├── communication.js # 52 Communication skills
│   │   │   ├── business.js  # 52 Business & Strategy skills
│   │   │   └── research.js  # 52 Research & Analysis skills
│   │   ├── skills-legacy.js # 40 original detailed skills
│   │   ├── guides.js        # 8 in-depth tutorial guides
│   │   ├── shortcuts.js     # 43 Claude Code keyboard shortcuts
│   │   └── helpers.js       # Utility functions (copy, download, format)
│   ├── hooks/
│   │   └── useSEO.js        # Dynamic meta tag management
│   ├── pages/
│   │   ├── Landing.jsx      # Homepage with hero, preview, categories, FAQ
│   │   ├── Marketplace.jsx  # Browse/filter/search all skills
│   │   ├── Guides.jsx       # Guides listing page
│   │   ├── GuideDetail.jsx  # Individual guide reader
│   │   ├── Shortcuts.jsx    # Keyboard shortcuts reference
│   │   └── NotFound.jsx     # 404 page
│   ├── App.jsx              # Root component with routing
│   ├── main.jsx             # App entry point
│   └── index.css            # Complete stylesheet (~1800 lines)
├── index.html               # HTML shell with SEO structured data
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies and scripts
└── .gitignore               # Git ignore rules
```

---

## Deployment

SkillsforClaude is a static SPA that can be deployed anywhere. Here are the most common options:

### Netlify

The repo includes a `public/_redirects` file for Netlify SPA routing.

```bash
npm run build
# Deploy the dist/ folder to Netlify
```

Or connect this GitHub repo directly to Netlify for automatic deploys on every push.

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Cloudflare Pages

Connect the GitHub repo in the Cloudflare dashboard. Set build command to `npm run build` and output directory to `dist`.

### GitHub Pages

```bash
npm run build
# Deploy dist/ to gh-pages branch
```

---

## SEO & Structured Data

The app is fully optimized for search engines and AI answer engines:

- **Meta tags**: Dynamic title, description, Open Graph, Twitter Card per page
- **Structured data (JSON-LD)**: Organization, WebSite, SoftwareApplication, FAQPage, BreadcrumbList, ItemList
- **Sitemap**: `public/sitemap.xml` with all routes
- **Robots.txt**: Configured for full indexing
- **Noscript fallback**: Full content accessible without JavaScript
- **Canonical URLs**: Prevents duplicate content issues
- **Semantic HTML**: Proper heading hierarchy, landmarks, ARIA labels

---

## Using Skills with Claude

### Claude Code CLI

```bash
# Place skill in the skills directory
mkdir -p ~/.claude/skills/code-review
cp code-review.SKILL.md ~/.claude/skills/code-review/SKILL.md

# Claude automatically detects and uses it
claude "review this pull request"
```

### Claude.ai Projects

1. Open a project in Claude.ai
2. Go to Project Settings > Custom Instructions
3. Paste the skill content into the system prompt

### Anthropic API

```python
import anthropic

client = anthropic.Anthropic()

# Include skill content in the system prompt
skill_content = open("code-review.SKILL.md").read()

message = client.messages.create(
    model="claude-sonnet-4-20250514",
    max_tokens=4096,
    system=skill_content,
    messages=[
        {"role": "user", "content": "Review this code: ..."}
    ]
)
```

### Stacking Multiple Skills

Skills are composable. Install as many as you need — they don't conflict:

```
~/.claude/skills/
├── code-review/SKILL.md
├── api-design/SKILL.md
├── sql-optimization/SKILL.md
└── testing-strategy/SKILL.md
```

Claude reads all active skills and applies the relevant expertise based on context.

---

## Contributing

We welcome contributions. Here's how you can help:

### Adding a New Skill

1. Fork this repository
2. Create a new skill following the SKILL.md format
3. Add the skill to the appropriate category file in `src/data/skills/`
4. Test locally with `npm run dev`
5. Submit a pull request

### Skill Quality Standards

Every skill should:
- Focus on **one specific job** — not a broad topic
- Include **actionable rules**, not vague advice
- Provide **real examples** with expected output
- List **anti-patterns** — what NOT to do
- Be **tested** — verify Claude produces better output with the skill than without

### Improving Existing Skills

- Fix inaccuracies or outdated information
- Add missing edge cases or examples
- Improve clarity and structure
- Add language/framework-specific patterns

### Reporting Issues

Found a bug? Have a suggestion? [Open an issue](https://github.com/thelycorisdesignstudio/claude-skills/issues).

---

## License

MIT License. Use these skills commercially, modify them, redistribute them, build on them. No attribution required (though appreciated).

See [LICENSE](LICENSE) for full details.

---

## Acknowledgments

- Built with [React](https://react.dev/) and [Vite](https://vite.dev/)
- Designed for [Claude](https://claude.ai/) by [Anthropic](https://anthropic.com/)
- Fonts: [Inter](https://rsms.me/inter/) by Rasmus Andersson, [JetBrains Mono](https://www.jetbrains.com/lp/mono/) by JetBrains

---

<div align="center">

**SkillsforClaude** — Give Claude real expertise.

MIT Licensed | 500+ Skills | 13 Categories | Free Forever

Built with precision by **[Lycoris Labs](https://github.com/thelycorisdesignstudio)**

</div>
