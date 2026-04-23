export const GUIDES = [
  {
    slug: 'getting-started',
    title: 'Getting Started with SkillsforClaude',
    subtitle: 'From zero to your first installed skill in under 5 minutes.',
    icon: '01',
    category: 'Fundamentals',
    readTime: '5 min read',
    difficulty: 'Beginner',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## What are SkillsforClaude?

SkillsforClaude are plain markdown files (\`.SKILL.md\`) that give Claude deep, persistent expertise in a specific domain. Think of them as specialist brains you can plug into Claude — once installed, Claude automatically applies that expertise whenever a relevant request comes in.

Unlike regular prompts, skills are:
- **Persistent** — they stay active across conversations
- **Structured** — they follow a tested format that produces consistent results
- **Composable** — you can install as many as you need without conflicts

## Prerequisites

You'll need one of:
- **Claude Code CLI** (recommended) — Claude's terminal-based interface
- **Claude.ai** — use skills via project system prompts
- **Anthropic API** — include skill content in your system prompt

## Step 1: Create your skills directory

\`\`\`bash
mkdir -p ~/.claude/skills
\`\`\`

This is where Claude Code looks for installed skills. Each skill gets its own subfolder.

## Step 2: Browse and choose a skill

Head to the [Browse page](/browse) and explore by category. Every skill has a full preview — read the content before you install it to make sure it fits your workflow.

**Good first skills to try:**
- **Senior Code Review** — if you write code daily
- **Meeting Notes** — if you're in a lot of meetings
- **Blog Post Writing** — if you create content regularly

## Step 3: Download or copy

Click **Download** to get the \`.SKILL.md\` file, or click **Copy** to grab the content to your clipboard.

## Step 4: Install the skill

\`\`\`bash
# Create a folder for the skill
mkdir -p ~/.claude/skills/code-review

# Move the downloaded file
mv ~/Downloads/code-review.SKILL.md \\
   ~/.claude/skills/code-review/SKILL.md
\`\`\`

Or if you copied the content:

\`\`\`bash
mkdir -p ~/.claude/skills/code-review
# Paste the content into the file
nano ~/.claude/skills/code-review/SKILL.md
\`\`\`

## Step 5: Use it

That's it. No restart needed. Claude Code automatically detects new skills. Just ask Claude to do something the skill covers:

\`\`\`
claude "review this PR for security issues"
\`\`\`

Claude will load the skill and apply its expertise automatically. You'll see a message like:

\`\`\`
Skill loaded: Senior Code Review (v1.0.0)
Reviewing with principal-engineer rigor...
\`\`\`

## What's next?

- [Writing Your Own Skills](/guides/writing-skills) — create custom skills for your workflow
- [Best Practices](/guides/best-practices) — get the most out of your skills
- [Browse all skills](/browse) — find more skills to install`,
  },
  {
    slug: 'writing-skills',
    title: 'Writing Your Own Skills',
    subtitle: 'Learn the SKILL.md format and craft skills tailored to your exact workflow.',
    icon: '02',
    category: 'Fundamentals',
    readTime: '8 min read',
    difficulty: 'Intermediate',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## The SKILL.md format

Every skill follows a simple structure: **frontmatter** for metadata, then **markdown sections** for the actual expertise. Here's the skeleton:

\`\`\`markdown
---
name: Your Skill Name
description: One-line summary of what this skill does
version: 1.0.0
trigger: When to activate this skill
---

# Skill Title

Core instructions and mental model.

## Rules

Numbered list of the most important rules.

## Output format

What the output should look like.

## Examples

Real input → output examples.

## Avoid

Common mistakes to prevent.
\`\`\`

## The frontmatter block

The frontmatter (between the \`---\` markers) tells Claude when and how to use the skill:

| Field | Purpose | Example |
|-------|---------|---------|
| \`name\` | Human-readable name | "Senior Code Review" |
| \`description\` | One-line summary | "Review code with principal-engineer rigor" |
| \`version\` | Semantic version | "1.0.0" |
| \`trigger\` | When to activate | "When asked to review code or a PR" |

The **trigger** field is the most important. It tells Claude the conditions under which this skill should activate. Be specific — vague triggers lead to the skill firing when you don't want it to.

## Writing effective rules

Rules are the heart of a skill. They encode the mental model of an expert. Good rules are:

### 1. Specific, not vague

**Bad:** "Write good code"
**Good:** "Every function must have a single responsibility. If a function does two things, split it."

### 2. Prioritized

Number your rules. Put the most critical ones first. Claude pays more attention to rules at the top.

\`\`\`markdown
## Rules

1. **Correctness first** — trace every code path for edge cases before commenting on style
2. **Security second** — check for injection, auth bypass, secrets in code, CSRF, XSS
3. **Performance third** — flag N+1 queries, unnecessary allocations, missing indexes
4. **Readability last** — naming, function size, abstraction level
\`\`\`

### 3. Actionable

Each rule should tell Claude exactly what to do, not just what to think about.

**Bad:** "Consider performance"
**Good:** "For any database query inside a loop, flag it as a potential N+1 and suggest batch loading"

## The examples section

Examples are the single most effective way to control Claude's output. Show Claude exactly what you want:

\`\`\`markdown
## Examples

### Input
"Review this function for issues"
\\\`\\\`\\\`python
def get_user(id):
    user = db.query(f"SELECT * FROM users WHERE id = {id}")
    return user
\\\`\\\`\\\`

### Output
**Critical — SQL Injection (Line 2)**
The query uses string interpolation, allowing SQL injection.
Fix: Use parameterized queries.
\\\`\\\`\\\`python
user = db.query("SELECT * FROM users WHERE id = %s", (id,))
\\\`\\\`\\\`
\`\`\`

## The "Avoid" section

Tell Claude what NOT to do. This prevents common failure modes:

\`\`\`markdown
## Avoid

- Don't rubber-stamp code. If there are no issues, say so explicitly and explain why.
- Don't suggest style changes when there are correctness bugs.
- Don't use phrases like "looks good to me" without evidence.
- Don't ignore error handling — check every catch block.
\`\`\`

## Testing your skill

1. Install it in your skills directory
2. Ask Claude to do something the skill covers
3. Check: Does the output match the format you specified?
4. Check: Are the rules being followed?
5. Iterate on the rules and examples until the output is consistent

## Pro tips

- **Keep skills focused.** One skill = one job. A "Code Review" skill and a "Unit Test Writer" skill are better than a "Code Helper" skill.
- **Use concrete numbers.** "Keep functions under 30 lines" beats "keep functions short."
- **Update your skills.** As you learn what Claude gets wrong, add it to the Avoid section.
- **Share your skills.** If a skill works well for you, others will benefit from it too.`,
  },
  {
    slug: 'best-practices',
    title: 'Best Practices for SkillsforClaude',
    subtitle: 'Proven patterns to get the most consistent, highest-quality results.',
    icon: '03',
    category: 'Advanced',
    readTime: '6 min read',
    difficulty: 'Intermediate',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## 1. One skill, one job

The most common mistake is making skills too broad. A skill called "Coding Helper" that tries to review code, write tests, and design APIs will underperform three focused skills.

**Why?** Claude has limited attention for instruction-following. The more rules you pack in, the less reliably each one is followed. Focused skills with 5-10 rules outperform sprawling skills with 30.

| Instead of... | Use... |
|---------------|--------|
| "Full Stack Developer" | "React Component Writer" + "Code Reviewer" + "API Designer" |
| "Content Creator" | "Blog Writer" + "Email Drafter" + "Social Media" |
| "Business Analyst" | "Market Sizing" + "Competitive Analysis" + "OKR Planning" |

## 2. Front-load your most important rules

Claude pays the most attention to rules near the top of the file. Put your non-negotiable rules first — the ones where getting them wrong means the output is useless.

\`\`\`markdown
## Rules

1. NEVER include customer PII in any output  ← critical, goes first
2. All monetary amounts must include currency code  ← important
3. Round percentages to one decimal place  ← nice to have
\`\`\`

## 3. Use examples as guardrails

If you find Claude drifting from the format you want, add more examples. Two well-chosen examples are worth ten rules.

The best examples show:
- **The happy path** — a standard input and ideal output
- **An edge case** — something tricky that Claude might get wrong
- **A refusal case** — an input where the skill should decline or escalate

## 4. Write explicit output formats

Don't assume Claude knows what format you want. Spell it out:

\`\`\`markdown
## Output format

Respond with this exact structure:

**Summary** (2-3 sentences)
What changed and whether it's safe to merge.

**Issues** (numbered list)
Each issue:
- Severity: Critical | Important | Minor
- Location: file:line
- Problem: what's wrong
- Fix: how to fix it

**Verdict**
APPROVE, REQUEST_CHANGES, or NEEDS_DISCUSSION
\`\`\`

## 5. Version your skills

Use semantic versioning in the frontmatter. When you change a skill significantly, bump the version. This helps you track which version produced which outputs.

\`\`\`
version: 1.0.0  → initial release
version: 1.1.0  → added new rules
version: 2.0.0  → changed output format
\`\`\`

## 6. Compose skills, don't merge them

Need Claude to review code AND check for security? Use two separate skills:

\`\`\`bash
~/.claude/skills/
├── code-review/
│   └── SKILL.md
├── security-audit/
│   └── SKILL.md
└── test-writer/
    └── SKILL.md
\`\`\`

Claude will load relevant skills based on context. Two focused skills compose better than one mega-skill.

## 7. Keep the Avoid section fresh

Every time Claude produces output you don't like, add the anti-pattern to the Avoid section. Over time, this section becomes the most valuable part of your skill — it's a curated list of failure modes.

## 8. Iterate in public

Share your skills with your team. When others use them, they'll find edge cases you missed. The best skills are refined by real-world use.

## Common pitfalls

- **Too many rules** — Aim for 5-10 rules. Beyond that, consider splitting into multiple skills.
- **Vague triggers** — "When asked about code" is too broad. "When asked to review a pull request or code diff" is better.
- **No examples** — Skills without examples produce inconsistent output.
- **Stale skills** — Claude improves over time. Re-test your skills quarterly and trim rules that Claude now handles by default.`,
  },
  {
    slug: 'claude-code-cli',
    title: 'Using Skills with Claude Code CLI',
    subtitle: 'Complete guide to installing and managing skills in the Claude Code terminal.',
    icon: '04',
    category: 'Integration',
    readTime: '7 min read',
    difficulty: 'Beginner',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## What is Claude Code?

Claude Code is Anthropic's official CLI tool that lets you interact with Claude directly from your terminal. It's the most powerful way to use SkillsforClaude because it supports automatic skill detection and loading.

## Installation

If you haven't installed Claude Code yet:

\`\`\`bash
# Install via npm (recommended)
npm install -g @anthropic-ai/claude-code

# Or via Homebrew (macOS)
brew install claude-code

# Verify installation
claude --version
\`\`\`

## Setting up the skills directory

Claude Code looks for skills in \`~/.claude/skills/\`. Create it if it doesn't exist:

\`\`\`bash
mkdir -p ~/.claude/skills
\`\`\`

## Installing a skill

Each skill lives in its own subfolder with a \`SKILL.md\` file:

\`\`\`bash
# Create the skill directory
mkdir -p ~/.claude/skills/code-review

# Download a skill from SkillsforClaude
# Option 1: Copy from the website and paste
nano ~/.claude/skills/code-review/SKILL.md

# Option 2: Move a downloaded file
mv ~/Downloads/code-review.SKILL.md \\
   ~/.claude/skills/code-review/SKILL.md
\`\`\`

## Directory structure

A typical skills setup looks like this:

\`\`\`
~/.claude/
└── skills/
    ├── code-review/
    │   └── SKILL.md
    ├── blog-writing/
    │   └── SKILL.md
    ├── sql-optimization/
    │   └── SKILL.md
    └── meeting-notes/
        └── SKILL.md
\`\`\`

## Using skills

Once installed, skills activate automatically. Just use Claude normally:

\`\`\`bash
# Claude will load the code-review skill automatically
claude "review this PR for security issues"

# Claude will load the blog-writing skill
claude "write a blog post about our new feature"

# Claude will load the SQL skill
claude "optimize this query for large tables"
\`\`\`

You'll see a confirmation message when a skill loads:

\`\`\`
Skill loaded: Senior Code Review (v1.0.0)
\`\`\`

## Managing skills

### List installed skills

\`\`\`bash
ls ~/.claude/skills/
\`\`\`

### Temporarily disable a skill

Rename the file so Claude doesn't detect it:

\`\`\`bash
mv ~/.claude/skills/code-review/SKILL.md \\
   ~/.claude/skills/code-review/SKILL.md.disabled
\`\`\`

### Remove a skill

\`\`\`bash
rm -rf ~/.claude/skills/code-review
\`\`\`

### Update a skill

Simply replace the SKILL.md file. No restart needed — Claude picks up changes on the next conversation.

## Project-level skills

You can also place skills in a project directory. Create a \`.claude/skills/\` folder inside any project:

\`\`\`bash
my-project/
├── .claude/
│   └── skills/
│       └── project-conventions/
│           └── SKILL.md
├── src/
└── package.json
\`\`\`

Project-level skills override global skills when Claude is working inside that project. This is useful for project-specific coding conventions, architecture decisions, or team workflows.

## Tips for Claude Code users

1. **Start conversations with context.** Claude Code can read your project files. The more context it has, the better skills work.
2. **Combine skills freely.** Multiple skills can be active at once. Claude will load the relevant ones based on your request.
3. **Use the \`--skill\` flag** to explicitly load a specific skill for a session:
   \`\`\`bash
   claude --skill code-review "look at this file"
   \`\`\`
4. **Watch the skill loaded message.** It confirms which skill Claude is using. If the wrong skill loads, refine your triggers.`,
  },
  {
    slug: 'api-integration',
    title: 'Using Skills with the Claude API',
    subtitle: 'Integrate SKILL.md content into your API calls for expert-level responses.',
    icon: '05',
    category: 'Integration',
    readTime: '10 min read',
    difficulty: 'Advanced',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## Overview

If you're building applications with the Claude API, you can include skill content directly in your system prompts. This gives API-powered applications the same expert-level responses that Claude Code users get.

## Basic integration

The simplest approach: read the SKILL.md file and include it in your system prompt.

### Python

\`\`\`python
import anthropic

# Read the skill file
with open("skills/code-review.SKILL.md") as f:
    skill_content = f.read()

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=4096,
    system=f"""You are an expert assistant.

The following skill defines how you should approach this task:

{skill_content}

Apply this skill's rules and format to every response.""",
    messages=[
        {"role": "user", "content": "Review this code:\\n\\n\`\`\`python\\ndef process(data):\\n    for item in data:\\n        result = db.query(f'SELECT * FROM items WHERE id = {item.id}')\\n        item.details = result\\n    return data\\n\`\`\`"}
    ]
)

print(response.content[0].text)
\`\`\`

### Node.js / TypeScript

\`\`\`typescript
import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "fs";

const skillContent = readFileSync("skills/code-review.SKILL.md", "utf-8");

const client = new Anthropic();

const response = await client.messages.create({
  model: "claude-sonnet-4-6",
  max_tokens: 4096,
  system: \`You are an expert assistant.

The following skill defines how you should approach this task:

\${skillContent}

Apply this skill's rules and format to every response.\`,
  messages: [
    { role: "user", content: "Review this code for issues..." }
  ]
});

console.log(response.content[0].text);
\`\`\`

## Loading multiple skills

For complex tasks, you can load multiple skills into a single system prompt:

\`\`\`python
import os

def load_skills(skill_names):
    skills = []
    for name in skill_names:
        path = f"skills/{name}/SKILL.md"
        if os.path.exists(path):
            with open(path) as f:
                skills.append(f"## Skill: {name}\\n\\n{f.read()}")
    return "\\n\\n---\\n\\n".join(skills)

# Load both code review and security audit skills
skill_content = load_skills(["code-review", "security-audit"])

response = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=4096,
    system=f"""You are an expert assistant with the following skills loaded:

{skill_content}

Apply all relevant skills to each request.""",
    messages=[...]
)
\`\`\`

## Dynamic skill selection

For applications that handle diverse requests, select skills dynamically based on the user's input:

\`\`\`python
SKILL_MAP = {
    "review": "code-review",
    "test": "test-writer",
    "api": "api-design",
    "blog": "blog-writing",
    "email": "cold-email",
    "sql": "sql-optimization",
}

def select_skill(user_message):
    """Select the most relevant skill based on keywords."""
    message_lower = user_message.lower()
    for keyword, skill_name in SKILL_MAP.items():
        if keyword in message_lower:
            return load_skill(skill_name)
    return ""  # No skill matched — use Claude's default behavior

def load_skill(name):
    path = f"skills/{name}/SKILL.md"
    if os.path.exists(path):
        with open(path) as f:
            return f.read()
    return ""
\`\`\`

## Caching skills for performance

Reading skill files on every API call adds latency. Cache them at startup:

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=32)
def get_skill(name: str) -> str:
    """Load and cache a skill file."""
    path = f"skills/{name}/SKILL.md"
    with open(path) as f:
        return f.read()
\`\`\`

## Using with Claude.ai Projects

You can also use skills in Claude.ai without the API:

1. Open a Claude.ai project
2. Go to **Project Settings** → **Custom Instructions**
3. Paste the full SKILL.md content into the instructions field
4. All conversations in that project will use the skill

This is great for team-shared skills — everyone in the project gets the same expert behavior.

## Best practices for API integration

1. **Keep system prompts under 4000 tokens** — longer prompts reduce response quality
2. **Load skills once, cache them** — don't re-read files on every request
3. **Use the latest model** — newer Claude models follow skill instructions more reliably
4. **Monitor skill effectiveness** — log when skills are loaded and compare output quality
5. **Strip the frontmatter** — the API doesn't need the \`name\`, \`version\`, and \`trigger\` fields. You can strip them before sending to reduce token usage.`,
  },
  {
    slug: 'advanced-patterns',
    title: 'Advanced Skill Patterns',
    subtitle: 'Chain skills, build conditional logic, and create organization-wide skill libraries.',
    icon: '06',
    category: 'Advanced',
    readTime: '12 min read',
    difficulty: 'Advanced',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## Skill chaining

Sometimes you need Claude to apply multiple skills in sequence. For example, first write code, then review it, then write tests for it.

### Pattern: Sequential pipeline

\`\`\`markdown
---
name: Code Pipeline
trigger: When asked to build a feature end-to-end
---

# End-to-End Code Pipeline

When asked to build a feature, follow this pipeline:

## Phase 1: Design
- Define the API contract (inputs, outputs, errors)
- List edge cases
- Choose appropriate patterns

## Phase 2: Implement
- Write the code following project conventions
- Handle all identified edge cases
- Add inline comments only where logic is non-obvious

## Phase 3: Self-review
- Apply code review rules: correctness → security → performance → readability
- Fix any issues found before presenting the code

## Phase 4: Test
- Write unit tests covering happy path + edge cases
- Write one integration test for the critical path
\`\`\`

This skill chains four activities into a single workflow. Claude executes each phase in order.

## Conditional skill behavior

Skills can include conditional logic — different rules for different situations:

\`\`\`markdown
## Rules

### For new code
1. Prefer composition over inheritance
2. Every public function needs a docstring
3. Maximum function length: 30 lines

### For code reviews
1. Focus on correctness and security first
2. Don't nitpick style unless it harms readability
3. Always suggest a fix, not just identify the problem

### For bug fixes
1. Write a failing test first
2. Make the minimal change that fixes the bug
3. Verify no regressions in related tests
\`\`\`

## Organization-wide skill libraries

For teams, maintain a shared skills repository:

\`\`\`
company-claude-skills/
├── README.md
├── engineering/
│   ├── code-review/SKILL.md
│   ├── api-design/SKILL.md
│   ├── incident-response/SKILL.md
│   └── pr-description/SKILL.md
├── product/
│   ├── prd-writing/SKILL.md
│   ├── user-story/SKILL.md
│   └── sprint-planning/SKILL.md
├── legal/
│   ├── contract-review/SKILL.md
│   └── compliance-check/SKILL.md
└── scripts/
    ├── install.sh      # Symlinks skills to ~/.claude/skills/
    └── update.sh       # Pulls latest and re-symlinks
\`\`\`

### Install script

\`\`\`bash
#!/bin/bash
# install.sh — symlink team skills into user's Claude skills directory
SKILLS_DIR="$HOME/.claude/skills"
REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"

mkdir -p "$SKILLS_DIR"

for skill_dir in "$REPO_DIR"/*/; do
    for skill in "$skill_dir"*/; do
        skill_name=$(basename "$skill")
        if [ -f "$skill/SKILL.md" ]; then
            ln -sf "$skill" "$SKILLS_DIR/$skill_name"
            echo "Linked: $skill_name"
        fi
    done
done
\`\`\`

## Meta-skills: skills that write skills

You can create a skill whose job is to help you write other skills:

\`\`\`markdown
---
name: Skill Writer
trigger: When asked to create a new Claude skill
---

# Skill Writer

Help the user create a well-structured SKILL.md file.

## Process

1. Ask what domain/task the skill should cover
2. Ask for 2-3 examples of ideal output
3. Draft the skill with:
   - Clear trigger condition
   - 5-10 prioritized rules
   - Explicit output format
   - 2+ examples (happy path + edge case)
   - Avoid section with common pitfalls
4. Test by role-playing: pretend to be Claude with this skill installed

## Rules for generated skills

1. Every rule must be actionable — no vague guidance
2. Include at least one "refusal" example (when the skill should say no)
3. Keep the total skill under 800 words — longer ≠ better
4. Use numbered lists for rules, bullets for everything else
5. The trigger must be specific enough to avoid false activations
\`\`\`

## Domain adaptation patterns

### The "persona" pattern

Give Claude a specific persona to make outputs more consistent:

\`\`\`markdown
## Persona

You are a senior staff engineer at a FAANG company with 15 years of experience
in distributed systems. You've seen every production incident imaginable and
your code reviews are known for catching issues that automated tools miss.

You are thorough but kind. You explain WHY something is a problem, not just
THAT it's a problem.
\`\`\`

### The "checklist" pattern

For tasks with strict requirements, use a pre-flight checklist:

\`\`\`markdown
## Pre-submission checklist

Before presenting output, verify:
- [ ] All monetary values include currency code
- [ ] All dates use ISO 8601 format
- [ ] No customer PII appears in any output
- [ ] Every claim includes a source reference
- [ ] Output follows the specified format exactly
\`\`\`

### The "escalation" pattern

Not every request should be handled by the skill. Define when to escalate:

\`\`\`markdown
## Escalation rules

Escalate to the user (do not attempt) when:
- The code touches authentication or authorization logic
- The change affects database schemas in production
- The request involves personally identifiable information
- You are less than 90% confident in your answer

Escalation format: "⚠️ I'd recommend a human review here because [reason]."
\`\`\`

## Measuring skill effectiveness

Track these metrics to improve your skills over time:

1. **Consistency** — Does the skill produce the same quality output every time?
2. **Accuracy** — Are the rules being followed correctly?
3. **Coverage** — Does the skill handle the edge cases you care about?
4. **Signal-to-noise** — Is the output focused, or does it include unnecessary content?

Keep a simple log: date, input summary, quality score (1-5), and notes on what to improve. After 10 uses, review the log and update the skill.`,
  },
  {
    slug: 'claude-code-beginners',
    title: 'Claude Code for Beginners',
    subtitle: 'A complete beginner-friendly walkthrough of Claude Code — what it is, how it works, and how to be productive from day one.',
    icon: '07',
    category: 'Fundamentals',
    readTime: '15 min read',
    difficulty: 'Beginner',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## What is Claude Code?

Claude Code is Anthropic's official command-line interface (CLI) for working with Claude. Think of it as having a senior developer sitting in your terminal — you describe what you want in plain English, and Claude reads your code, makes changes, runs tests, and commits the results.

Unlike chatting with Claude on a website, Claude Code can:
- **Read your files** directly from your project
- **Edit code** in place — no copy-pasting back and forth
- **Run terminal commands** (tests, builds, git operations)
- **Navigate your codebase** to understand context before making changes
- **Use skills** (SKILL.md files) for domain-specific expertise

## Installing Claude Code

### Prerequisites
- **Node.js 18+** (check: \`node --version\`)
- An **Anthropic API key** or a **Claude Pro/Team subscription**

### Installation

\`\`\`bash
# Install globally via npm
npm install -g @anthropic-ai/claude-code

# Verify it works
claude --version

# First run — it will prompt for your API key
claude
\`\`\`

### First launch

When you run \`claude\` for the first time, it will:
1. Ask for your Anthropic API key (or connect to your Claude subscription)
2. Create a \`~/.claude/\` directory for settings and skills
3. Drop you into an interactive session

## Your First Conversation

Navigate to any project directory and start Claude Code:

\`\`\`bash
cd ~/my-project
claude
\`\`\`

Now you can type natural language requests:

\`\`\`
> explain what this project does

> find where the authentication logic lives

> add input validation to the signup form

> run the tests and fix any failures
\`\`\`

Claude will read relevant files, propose changes, and ask for confirmation before modifying anything.

## Core Concepts

### 1. Context is everything

Claude Code reads your project files to understand what you're working on. The more context it has, the better its suggestions. When you start a session in a project directory, Claude can see:
- Your file structure
- Source code
- Package files (package.json, requirements.txt, etc.)
- Configuration files
- Git history

**Tip:** Always start Claude Code from your project root, not a subdirectory.

### 2. Permissions

Claude Code asks before taking actions. You'll see prompts like:

\`\`\`
Claude wants to edit src/auth/login.ts
Allow? [y/n/always]
\`\`\`

- **y** — allow this one time
- **n** — deny
- **always** — allow this type of action for the rest of the session

Start with \`y\` until you're comfortable, then use \`always\` for common operations.

### 3. Slash commands

Claude Code has built-in slash commands for common tasks:

| Command | What it does |
|---------|-------------|
| \`/help\` | Show available commands |
| \`/clear\` | Clear conversation history |
| \`/compact\` | Compress conversation to save tokens |
| \`/cost\` | Show token usage for this session |
| \`/commit\` | Create a git commit with a good message |

### 4. The conversation model

Each Claude Code session is a conversation. Claude remembers what you've discussed, what files it's read, and what changes it's made. This means you can build on previous requests:

\`\`\`
> add a new API endpoint for user preferences

> now add input validation to the endpoint you just created

> write tests for it

> /commit
\`\`\`

## Essential Workflows

### Code review
\`\`\`
> review the changes in this PR for security issues
> review the last 3 commits
\`\`\`

### Bug fixing
\`\`\`
> the signup form throws an error when email contains a + sign. fix it.
> run the tests to make sure the fix works
\`\`\`

### Feature building
\`\`\`
> add a dark mode toggle to the settings page. use the existing theme system.
\`\`\`

### Understanding code
\`\`\`
> explain how the payment processing pipeline works
> what would happen if the database connection drops during a transaction?
\`\`\`

### Refactoring
\`\`\`
> refactor the UserService class — it's doing too many things. split it into smaller services.
\`\`\`

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| \`Ctrl+C\` | Cancel current generation |
| \`Ctrl+D\` | Exit Claude Code |
| \`Up/Down\` | Navigate command history |
| \`Tab\` | Autocomplete file paths |
| \`Esc\` | Cancel current input |

## Common Mistakes Beginners Make

### 1. Being too vague
**Bad:** "Make the code better"
**Good:** "Refactor the fetchUsers function to use async/await instead of .then() chains, and add error handling for network failures"

### 2. Not providing context
**Bad:** "Fix the bug"
**Good:** "The login form throws 'Cannot read property email of undefined' when I submit without filling in the email field. Fix the validation in src/components/LoginForm.tsx"

### 3. Asking for too much at once
**Bad:** "Build an entire authentication system with OAuth, MFA, password reset, and session management"
**Good:** "Add email/password login to the existing Express app. Use bcrypt for password hashing and JWT for sessions." Then follow up with additional features one at a time.

### 4. Not reviewing changes
Always review what Claude proposes before accepting. Claude is good but not perfect. Read the diffs, understand the changes, and verify they make sense for your codebase.

## What's Next?

- [Token Management Guide](/guides/token-management) — Learn how to use Claude Code efficiently without burning through tokens
- [Using Skills](/guides/getting-started) — Install expert skills to make Claude even more powerful
- [Shortcuts & Tips](/shortcuts) — Master the power-user workflow`,
  },
  {
    slug: 'token-management',
    title: 'Smart Token Management',
    subtitle: 'How to use Claude Code wisely without exhausting tokens — practical strategies that save money and improve results.',
    icon: '08',
    category: 'Advanced',
    readTime: '10 min read',
    difficulty: 'Intermediate',
    color: '#2563eb',
    bg: 'rgba(37,99,235,0.08)',
    content: `## Why Token Management Matters

Every interaction with Claude Code uses tokens — the units that measure how much text Claude reads and generates. Tokens cost money (if you're on API billing) or count against your usage limits (if you're on a subscription plan).

The good news: with a few smart habits, you can get **dramatically better results while using fewer tokens**. Most token waste comes from bad habits, not hard problems.

## How Tokens Work in Claude Code

When you send a message to Claude Code, the token cost includes:
- **Your message** (usually small)
- **Context** — all the files Claude has read, previous messages, and skills loaded
- **Claude's response** — the text and code it generates

The biggest cost is almost always **context**. A single large file can be 2000+ tokens. A long conversation can accumulate 50,000+ tokens of context.

## Strategy 1: Start Focused, Not Broad

The #1 token waster: asking Claude to "look at the whole codebase" when you only need it to see one file.

**Wasteful:**
\`\`\`
> look at all the files in src/ and tell me about the architecture
\`\`\`
This forces Claude to read dozens of files (thousands of tokens) to give you a surface-level overview.

**Efficient:**
\`\`\`
> read src/api/routes.ts and explain the authentication middleware
\`\`\`
This reads one file and gives a focused, useful answer.

**Rule of thumb:** Point Claude at specific files, functions, or areas. Let it discover more only when needed.

## Strategy 2: Use /compact Religiously

The \`/compact\` command compresses your conversation history, keeping the key information but removing the verbose details. Use it:
- After completing a sub-task ("ok that feature is done, /compact")
- When the conversation gets long (>20 messages)
- Before starting a new topic in the same session

\`\`\`
> [after finishing auth work]
> /compact
> now let's work on the payment integration
\`\`\`

This can reduce context size by 50-80%, saving tokens on every subsequent message.

## Strategy 3: Break Work into Sessions

Instead of one marathon session that builds an entire feature, use focused sessions:

**Session 1:** Design the API endpoints (15 minutes)
\`\`\`bash
claude
> design REST endpoints for the user preferences feature. output the route definitions.
> /commit
\`\`\`

**Session 2:** Implement the logic (20 minutes)
\`\`\`bash
claude
> implement the user preferences endpoints in src/api/preferences.ts based on the routes we defined
> /commit
\`\`\`

**Session 3:** Write tests (15 minutes)
\`\`\`bash
claude
> write tests for src/api/preferences.ts covering happy path, validation errors, and auth failures
> /commit
\`\`\`

Each session starts fresh with minimal context, so token usage stays low.

## Strategy 4: Be Specific in Your Requests

Vague requests force Claude to generate long, exploratory responses. Specific requests get concise, useful answers.

| Vague (costs more tokens) | Specific (costs fewer) |
|---|---|
| "improve this code" | "add error handling to the fetchUser function for 404 and network errors" |
| "review this file" | "check src/auth.ts for SQL injection vulnerabilities" |
| "make a component" | "create a React TextInput component that accepts value, onChange, placeholder, and error props" |

## Strategy 5: Use the Right Model for the Job

Claude Code lets you switch between models. Not every task needs the most powerful (and most expensive) model:

- **Opus** — complex architecture decisions, multi-file refactors, nuanced code review
- **Sonnet** — most coding tasks, bug fixes, feature implementation, test writing
- **Haiku** — simple lookups, file reading, quick explanations, formatting

Use \`/model\` to switch, or configure defaults in settings.

## Strategy 6: Don't Re-Explain Context

If Claude already knows something from earlier in the conversation, don't repeat it:

**Wasteful:**
\`\`\`
> we have a React app with TypeScript using Redux for state management
> and we use styled-components for CSS
> and our API is Express with Prisma
> now add a dark mode toggle [repeating what Claude already read from your files]
\`\`\`

**Efficient:**
\`\`\`
> add a dark mode toggle to the settings page
\`\`\`

Claude already read your codebase. It knows your stack. Trust it.

## Strategy 7: Use /cost to Track Usage

Run \`/cost\` periodically to see how many tokens you've used in the current session. This builds awareness:

\`\`\`
> /cost
Session: 12,450 tokens (input: 9,200 + output: 3,250)
Estimated cost: $0.08
\`\`\`

If you see numbers climbing fast, it's time to \`/compact\` or start a new session.

## Strategy 8: Leverage Skills to Reduce Instructions

Without a skill, you might write:
\`\`\`
> review this code. check for security issues like SQL injection, XSS, and CSRF.
> also check for performance problems like N+1 queries.
> format the output as Blockers, Warnings, and Suggestions.
> include line references and fix suggestions.
\`\`\`

With the Code Review skill installed, you just write:
\`\`\`
> review this code
\`\`\`

The skill provides all those instructions automatically. **Skills save tokens on every request** because you don't need to re-explain your standards.

## Token Budget Cheat Sheet

| Task | Typical cost | How to reduce |
|------|-------------|---------------|
| Read + explain a file | 1,000-3,000 tokens | Point to specific functions |
| Bug fix | 2,000-5,000 tokens | Include the error message |
| New feature | 5,000-15,000 tokens | Break into sub-tasks |
| Full code review | 5,000-20,000 tokens | Use a skill, target specific concerns |
| Long conversation (30+ msgs) | 30,000-100,000 tokens | Use /compact, split sessions |

## The Golden Rule

**Short sessions, specific requests, and installed skills.** This combination gives you the best results at the lowest token cost. A focused 10-minute session with a clear goal beats a wandering 2-hour session every time.`,
  },
];
