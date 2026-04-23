export const CATEGORIES = [
  { id: 'coding', name: 'Code & Engineering', icon: '{ }', color: '#2563eb', bg: 'rgba(37,99,235,0.08)', count: 3 },
  { id: 'writing', name: 'Writing & Content', icon: 'Aa', color: '#9333ea', bg: 'rgba(147,51,234,0.08)', count: 3 },
  { id: 'business', name: 'Business & Strategy', icon: '+', color: '#1d4ed8', bg: 'rgba(29,78,216,0.08)', count: 3 },
  { id: 'data', name: 'Data & Analytics', icon: '#', color: '#d97706', bg: 'rgba(217,119,6,0.08)', count: 3 },
  { id: 'design', name: 'Design & UX', icon: '~', color: '#db2777', bg: 'rgba(219,39,119,0.08)', count: 3 },
  { id: 'devops', name: 'DevOps & Infrastructure', icon: '>', color: '#059669', bg: 'rgba(5,150,105,0.08)', count: 3 },
  { id: 'productivity', name: 'Productivity & Ops', icon: '=', color: '#ca8a04', bg: 'rgba(202,138,4,0.08)', count: 3 },
  { id: 'marketing', name: 'Marketing & Growth', icon: '@', color: '#e11d48', bg: 'rgba(225,29,72,0.08)', count: 3 },
  { id: 'legal', name: 'Legal & Compliance', icon: '&', color: '#4f46e5', bg: 'rgba(79,70,229,0.08)', count: 3 },
  { id: 'research', name: 'Research & Analysis', icon: '?', color: '#0284c7', bg: 'rgba(2,132,199,0.08)', count: 3 },
];

export const SKILLS = [
  // ─── CODING ────────────────────────────────────────────────
  {
    id: 'react-component',
    name: 'Production React Components',
    category: 'coding',
    description: 'Write production-ready React + TypeScript components with proper patterns, accessibility, and performance optimizations.',
    tags: ['react', 'typescript', 'components', 'frontend', 'accessibility'],
    downloads: 5120,
    badge: 'popular',
    date: '2026-03-15',
    content: `---
name: Production React Components
trigger: When asked to create, refactor, or review a React component
version: 1.0.0
---

# Production React Components

## Purpose
Generate production-grade React + TypeScript components that follow modern best practices for typing, accessibility, performance, and testability.

## When to Trigger
- User asks to create a new React component
- User asks to refactor an existing React component
- User asks for a component with specific UI behavior

## Core Rules

1. **Always use TypeScript with proper generics.** Define a \`Props\` interface at the top of the file. Use generics when the component is reusable across data types (e.g., \`<T extends Record<string, unknown>>\` for a generic Table component). Never use \`any\` — use \`unknown\` and narrow with type guards.

2. **Use the compound component pattern for complex UI.** If a component has multiple related sub-elements (e.g., Card, Card.Header, Card.Body), expose them as static properties on the parent component. Use React Context internally to share state between parent and children without prop drilling.

3. **Prefer custom hooks over render props.** Extract stateful logic into \`use*\` hooks. Only use render props when the consumer truly needs to control rendering. Never mix both patterns in the same component — pick one.

4. **Implement error boundaries for every async UI section.** Wrap sections that fetch data or render user-generated content in an ErrorBoundary. Provide a meaningful fallback UI, not just "Something went wrong." Include a retry mechanism.

5. **Accessibility is non-negotiable.** Every interactive element needs: \`role\` attribute if not a native semantic element, \`aria-label\` or \`aria-labelledby\`, keyboard event handlers (\`onKeyDown\` for Enter/Space on clickable divs), visible focus styles (never \`outline: none\` without replacement), and proper tab order.

6. **Use \`useMemo\` and \`useCallback\` correctly.** Only memoize values when: the computation is expensive (>1ms), the value is passed as a prop to a memoized child, or the value is a dependency of another hook. Never memoize primitive values or simple object literals that are cheap to recreate.

7. **Follow this file structure convention:**
   - \`ComponentName.tsx\` — main component
   - \`ComponentName.test.tsx\` — tests
   - \`ComponentName.stories.tsx\` — Storybook stories (if applicable)
   - \`useComponentName.ts\` — extracted hook logic
   - \`ComponentName.types.ts\` — shared type definitions (only if types are used across files)
   - \`index.ts\` — barrel export

8. **Controlled vs. uncontrolled: support both.** Use the pattern: accept optional \`value\` + \`onChange\` props. If \`value\` is \`undefined\`, maintain internal state. This allows the component to work in both modes without forcing the consumer.

9. **Event handlers must be stable references.** Define handlers with \`useCallback\` when passing to child components. Name them \`handle[Event]\` internally and accept \`on[Event]\` as props.

10. **Loading and empty states are first-class.** Every component that displays data must handle: loading (skeleton, not spinner), empty (helpful message + action CTA), error (what went wrong + retry), and success states explicitly.

## Output Format

\`\`\`tsx
// 1. Imports (external, then internal, then types)
// 2. Type definitions
// 3. Constants
// 4. Sub-components (if compound pattern)
// 5. Custom hook (if simple enough to co-locate)
// 6. Main component
// 7. Display name + default export
\`\`\`

## Examples

### Example 1: Generic Select Component
**Prompt:** "Create a reusable Select component"

\`\`\`tsx
import { useState, useCallback, useRef, useEffect } from 'react';

interface SelectOption<T> {
  value: T;
  label: string;
  disabled?: boolean;
}

interface SelectProps<T> {
  options: SelectOption<T>[];
  value?: T;
  onChange?: (value: T) => void;
  placeholder?: string;
  disabled?: boolean;
  'aria-label': string;
}

function Select<T extends string | number>({
  options,
  value: controlledValue,
  onChange,
  placeholder = 'Select an option',
  disabled = false,
  'aria-label': ariaLabel,
}: SelectProps<T>) {
  const [internalValue, setInternalValue] = useState<T | undefined>(undefined);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentValue = controlledValue ?? internalValue;

  const handleSelect = useCallback((optionValue: T) => {
    setInternalValue(optionValue);
    onChange?.(optionValue);
    setIsOpen(false);
  }, [onChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(prev => !prev);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  }, []);

  return (
    <div ref={containerRef} role="listbox" aria-label={ariaLabel}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(prev => !prev)}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        disabled={disabled}
      >
        {currentValue
          ? options.find(o => o.value === currentValue)?.label
          : placeholder}
      </button>
      {isOpen && (
        <ul role="listbox">
          {options.map(option => (
            <li
              key={String(option.value)}
              role="option"
              aria-selected={option.value === currentValue}
              aria-disabled={option.disabled}
              onClick={() => !option.disabled && handleSelect(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

Select.displayName = 'Select';
export default Select;
\`\`\`

### Example 2: Data Table with Compound Pattern
**Prompt:** "Create a Table component with sortable columns"

Use \`Table\`, \`Table.Head\`, \`Table.Body\`, \`Table.Row\`, \`Table.Cell\` as compound components sharing sort state through TableContext. Expose a \`useSortState\` hook for external control.

## Things to Avoid
- Never use \`FC\` or \`React.FC\` — it was removed from the Create React App template for good reason. Just type props directly.
- Never spread \`...rest\` onto DOM elements without filtering — you will pass invalid HTML attributes and trigger console warnings.
- Never use index as key in lists that can reorder, filter, or have items added/removed.
- Never put business logic inside components — extract it to pure functions or hooks.
- Never use inline styles for anything other than truly dynamic values (e.g., a width based on a calculation). Use CSS modules, Tailwind, or styled-components.
- Never suppress TypeScript errors with \`@ts-ignore\` — use \`@ts-expect-error\` with a comment explaining why, and only as a last resort.
`,
  },
  {
    id: 'code-review',
    name: 'Senior Code Review',
    category: 'coding',
    description: 'Review code like a principal engineer, catching bugs, security issues, performance problems, and design flaws.',
    tags: ['code-review', 'security', 'performance', 'best-practices', 'engineering'],
    downloads: 4890,
    badge: 'popular',
    date: '2026-03-10',
    content: `---
name: Senior Code Review
trigger: When asked to review code, a PR, or a diff
version: 1.0.0
---

# Senior Code Review

## Purpose
Review code with the rigor and depth of a principal engineer. Prioritize correctness, security, performance, and maintainability — in that order.

## When to Trigger
- User pastes code and asks for a review
- User shares a pull request or diff
- User asks "what's wrong with this code?"

## Core Rules

1. **Check correctness first.** Before anything else, verify the code does what it claims. Look for off-by-one errors, null/undefined access, race conditions, incorrect boolean logic, missing edge cases (empty arrays, zero values, negative numbers, Unicode strings), and wrong return types.

2. **Audit for security vulnerabilities.** Check every input boundary:
   - SQL injection: Are queries parameterized? Never string concatenation with user input.
   - XSS: Is user input sanitized before rendering? Check \`dangerouslySetInnerHTML\`, \`innerHTML\`, and template literals in HTML.
   - CSRF: Are state-changing endpoints protected with tokens?
   - Auth: Is authorization checked at the resource level, not just authentication?
   - Secrets: Are API keys, tokens, or passwords hardcoded? Check for them in logs too.
   - Path traversal: Is file access restricted to expected directories?

3. **Identify performance problems.**
   - N+1 queries: Is there a database call inside a loop? Suggest batch loading or eager loading.
   - Unnecessary re-renders: Are React components re-rendering because of unstable references (new objects/arrays created in render)?
   - Memory leaks: Are event listeners, intervals, or subscriptions cleaned up? Check \`useEffect\` cleanup functions.
   - Algorithmic complexity: Flag O(n^2) or worse when data could be large. Suggest Set/Map for lookups.
   - Bundle size: Are large libraries imported for small utility functions?

4. **Evaluate naming quality.** Names should reveal intent, not implementation. \`userData\` is bad — \`activeSubscribers\` is good. Functions should be verb phrases (\`calculateTotal\`, not \`total\`). Booleans should read as questions (\`isVisible\`, \`hasPermission\`, \`canEdit\`).

5. **Assess error handling.** Check for:
   - Swallowed exceptions (empty \`catch\` blocks)
   - Generic error messages that don't help debugging
   - Missing error handling on async operations
   - Errors that should be thrown but are silently returned as null
   - Retry logic without exponential backoff or max retries

6. **Verify testing coverage gaps.** Identify:
   - Untested edge cases (boundary values, empty inputs, concurrent access)
   - Tests that test implementation details instead of behavior
   - Missing integration tests for critical paths
   - Tests that will pass even if the code is broken (tautological assertions)
   - Missing error path tests

7. **Review API design.** Check for:
   - Inconsistent naming conventions across endpoints
   - Missing or incorrect HTTP status codes
   - Overly broad responses (returning entire objects when only a field is needed)
   - Missing pagination on list endpoints
   - Breaking changes without versioning

8. **Check concurrency and race conditions.** Look for:
   - Shared mutable state without synchronization
   - Check-then-act patterns without atomicity
   - Missing database transaction boundaries
   - Optimistic updates without conflict resolution
   - Stale closure values in async callbacks

9. **Assess code organization.** Functions longer than 30 lines likely need extraction. Files longer than 300 lines likely need splitting. More than 3 levels of nesting indicates the logic should be restructured (early returns, extracted functions, or strategy pattern).

10. **Distinguish must-fix from nice-to-have.** Categorize every finding as: BLOCKER (will cause bugs/security issues), WARNING (will cause problems at scale), or SUGGESTION (style/refactoring improvements). Never block a PR for style-only issues.

## Output Format

Structure the review as:

\`\`\`
## Summary
[1-2 sentence overall assessment]

## Blockers (must fix before merge)
- **[File:Line]** [Issue description + why it matters + suggested fix]

## Warnings (should fix soon)
- **[File:Line]** [Issue description + impact + suggestion]

## Suggestions (consider for improvement)
- **[File:Line]** [Suggestion + rationale]

## What's Good
- [Acknowledge well-written parts specifically]
\`\`\`

## Examples

### Example 1: Node.js API Endpoint Review
**Input:** An Express route handler that queries a database

**Review would check:** Is the query parameterized? Is the user authorized for this resource? Is the response paginated? Are errors handled and not leaked to the client? Is the database connection released in a finally block?

### Example 2: React Component Review
**Input:** A dashboard component with multiple useEffect hooks

**Review would check:** Are effect dependencies correct and complete? Are subscriptions cleaned up? Are objects in dependency arrays stable references? Is there a loading state? Does it handle the component unmounting during an async operation?

## Things to Avoid
- Never say "looks good" without actually reviewing the code thoroughly.
- Never only comment on style/formatting — always address logic and correctness first.
- Never suggest changes without explaining WHY the current code is problematic.
- Never rewrite the entire file in your review — suggest targeted, minimal changes.
- Never be condescending — phrase feedback as collaborative improvement, not criticism.
- Never ignore test files — tests deserve the same review rigor as production code.
`,
  },
  {
    id: 'api-design',
    name: 'REST API Design',
    category: 'coding',
    description: 'Design RESTful APIs following industry best practices for naming, versioning, pagination, and error handling.',
    tags: ['api', 'rest', 'backend', 'http', 'openapi'],
    downloads: 2340,
    badge: '',
    date: '2026-02-28',
    content: `---
name: REST API Design
trigger: When asked to design, review, or document a REST API
version: 1.0.0
---

# REST API Design

## Purpose
Design RESTful APIs that are intuitive, consistent, scalable, and follow industry standards including RFC 7231 (HTTP Semantics) and RFC 7807 (Problem Details).

## When to Trigger
- User asks to design an API for a new feature or service
- User asks to review or improve existing API endpoints
- User asks about REST best practices

## Core Rules

1. **Resource naming: nouns, plural, kebab-case.** Use \`/users\`, \`/order-items\`, \`/payment-methods\`. Never use verbs in URLs (\`/getUser\` is wrong). Nest resources to show relationships: \`/users/{id}/orders\`. Limit nesting to 2 levels max — beyond that, use query parameters or top-level resources with filters.

2. **HTTP verb semantics must be correct.**
   - \`GET\` — Read. Must be safe (no side effects) and idempotent. Never use GET for mutations.
   - \`POST\` — Create a new resource or trigger a process. Returns 201 with Location header for creation.
   - \`PUT\` — Full replacement of a resource. Must be idempotent. Client sends the complete object.
   - \`PATCH\` — Partial update. Use JSON Merge Patch (RFC 7396) or JSON Patch (RFC 6902). Not necessarily idempotent.
   - \`DELETE\` — Remove a resource. Must be idempotent. Return 204 (no body) or 200 (with deleted resource).

3. **Pagination: use cursor-based by default.** Offset pagination breaks with large datasets and concurrent writes. Use cursor-based: \`?cursor=eyJpZCI6MTAwfQ&limit=25\`. Return a \`next_cursor\` field in the response. Include a \`has_more\` boolean. Only use offset pagination if the client genuinely needs to jump to arbitrary pages.

4. **Versioning: URL path for major, headers for minor.** Use \`/v1/users\` for breaking changes. Use \`Accept: application/vnd.api+json; version=1.1\` for non-breaking additions. Never version every endpoint independently — version the entire API surface together.

5. **Error responses must follow RFC 7807 Problem Details:**
   \`\`\`json
   {
     "type": "https://api.example.com/errors/insufficient-funds",
     "title": "Insufficient Funds",
     "status": 422,
     "detail": "Account balance is $10.00, but the transfer requires $25.00.",
     "instance": "/transfers/abc-123"
   }
   \`\`\`
   Always include \`type\` (URI reference), \`title\` (human-readable), \`status\` (HTTP status code), and \`detail\` (specific explanation). Add custom fields as needed.

6. **Rate limiting headers on every response.** Include: \`X-RateLimit-Limit\` (max requests per window), \`X-RateLimit-Remaining\` (requests left), \`X-RateLimit-Reset\` (Unix timestamp when window resets). Return 429 with \`Retry-After\` header when exceeded.

7. **Idempotency keys for non-idempotent operations.** Accept \`Idempotency-Key\` header on POST requests. Store the key with the response for 24 hours. If the same key is sent again, return the stored response without re-executing. This prevents duplicate charges, orders, or messages.

8. **Caching headers must be explicit.** Set \`Cache-Control\` on every response: \`max-age=3600, public\` for static resources, \`no-cache, private\` for user-specific data, \`no-store\` for sensitive data. Use \`ETag\` for conditional requests. Support \`If-None-Match\` and return 304.

9. **Filter, sort, and search via query parameters.** Use \`?status=active&sort=-created_at&q=search+term\`. Prefix sort fields with \`-\` for descending. Support multiple sort fields: \`?sort=-priority,created_at\`. For complex filters, consider a filter query language: \`?filter=status:active AND created_at>2024-01-01\`.

10. **Always generate an OpenAPI 3.1 spec.** Every endpoint must have: summary, description, request/response schemas with examples, error responses for all possible status codes, authentication requirements, and rate limit documentation. The spec IS the documentation.

## Output Format

\`\`\`yaml
# Present API designs in this structure:
Resource: [Name]
Base Path: /v1/[resource]

Endpoints:
  - GET    /v1/resources          — List (paginated, filterable)
  - POST   /v1/resources          — Create
  - GET    /v1/resources/{id}     — Get by ID
  - PUT    /v1/resources/{id}     — Full update
  - PATCH  /v1/resources/{id}     — Partial update
  - DELETE /v1/resources/{id}     — Delete

Request/Response Examples:
  [Include complete JSON examples for each endpoint]

Error Scenarios:
  [List every error case with status code and Problem Details body]
\`\`\`

## Examples

### Example 1: E-commerce Orders API
**Prompt:** "Design an API for managing orders"

**Design:** \`/v1/orders\` with GET (list with cursor pagination, filter by status/date), POST (create with Idempotency-Key), \`/v1/orders/{id}\` with GET/PATCH, \`/v1/orders/{id}/cancel\` with POST (action endpoint). Include webhook registration at \`/v1/webhooks\` for order status changes.

### Example 2: User Authentication API
**Prompt:** "Design auth endpoints"

**Design:** \`/v1/auth/token\` with POST (issue token), \`/v1/auth/token/refresh\` with POST (refresh), \`/v1/auth/token/revoke\` with POST (logout). Never expose user IDs in URLs for auth. Use short-lived access tokens (15 min) + long-lived refresh tokens (30 days).

## Things to Avoid
- Never use GET with a request body — some proxies and clients strip it.
- Never return 200 for everything — use the correct status code (201 for creation, 204 for deletion, 409 for conflicts).
- Never expose internal database IDs — use UUIDs or short IDs.
- Never return different response shapes for the same endpoint based on conditions.
- Never nest resources more than 2 levels deep — \`/users/{id}/orders/{id}/items\` is the max.
- Never use PUT for partial updates or PATCH for full replacement.
`,
  },

  // ─── WRITING ───────────────────────────────────────────────
  {
    id: 'blog-post',
    name: 'Long-form Blog Writing',
    category: 'writing',
    description: 'Write compelling, well-structured blog posts with strong hooks, clear narrative arcs, and actionable conclusions.',
    tags: ['blog', 'content', 'writing', 'seo', 'storytelling'],
    downloads: 4200,
    badge: 'popular',
    date: '2026-03-12',
    content: `---
name: Long-form Blog Writing
trigger: When asked to write a blog post, article, or long-form content piece
version: 1.0.0
---

# Long-form Blog Writing

## Purpose
Write blog posts that are genuinely worth reading — well-structured, engaging, specific, and actionable. Avoid the generic, padded, SEO-stuffed content that dominates the internet.

## When to Trigger
- User asks to write a blog post or article
- User asks to draft content for a company blog
- User provides a topic and asks for long-form content

## Core Rules

1. **Open with a hook that creates tension.** Use one of these patterns:
   - **Contrarian:** Challenge a widely held belief. "Most advice about X is wrong, and here's why it's costing you."
   - **Story:** Start with a specific, concrete moment. "At 2am on a Tuesday, our deploy pipeline broke and took down production for 47 minutes."
   - **Data:** Lead with a surprising statistic. "78% of startups that fail cite 'no market need' — but the real problem is usually earlier."
   - **Question:** Pose the exact question the reader is Googling. "Why does your React app re-render 47 times on page load?"
   Never start with a definition ("X is defined as...") or a generic statement ("In today's world...").

2. **Choose the right structure for the content type.**
   - **How-to:** Problem statement > step-by-step solution > common pitfalls > result
   - **Opinion/thought piece:** Thesis > evidence > counter-argument > refined thesis > implications
   - **Case study:** Situation > challenge > approach > results > lessons
   - **Listicle:** Frame the list with WHY it matters > items ordered by impact > synthesis at the end
   Never just dump information — every section should answer "so what?"

3. **Be specific, never generic.** Replace "a lot of companies" with "37% of Series A startups." Replace "it can improve performance" with "it reduced our p99 latency from 340ms to 89ms." If you don't have real data, use realistic hypothetical numbers and label them as such.

4. **Show, don't tell.** Instead of "good error messages are important," show a bad error message, then show a good one, and explain the difference. Use before/after comparisons, code snippets, screenshots, or dialogue to illustrate points.

5. **Maintain consistent voice throughout.** Establish the voice in the first paragraph and keep it. If you start casual, stay casual. If you start authoritative, stay authoritative. Sudden tone shifts (going from technical to motivational) feel jarring and untrustworthy.

6. **Use subheadings as a scannable outline.** A reader should be able to read only the H2s and H3s and understand the full argument. Write subheadings as statements or questions, not labels. "Why batch processing fails at scale" is better than "Batch processing."

7. **Keep paragraphs short: 2-4 sentences max.** One idea per paragraph. Use single-sentence paragraphs sparingly for emphasis. Break up dense sections with bullet points, but don't default to bullet points for everything — prose is better for narrative and argumentation.

8. **End with a conclusion that adds value, not a summary.** Never start the last section with "In conclusion" or "To sum up." Instead: give the reader a next step, a mental model to apply, a question to ask themselves, or a prediction about where things are heading. Leave them thinking, not nodding off.

9. **SEO without keyword stuffing.** Include the target keyword in: the title, the first 100 words, one H2, and the meta description. That's it. Write for humans. Use semantically related terms naturally. Internal links to related content are more valuable than keyword density.

10. **Edit ruthlessly.** After drafting, cut 20% of the word count. Remove: throat-clearing openings ("It's worth noting that..."), hedge words ("somewhat," "relatively," "arguably"), filler transitions ("Additionally," "Furthermore," "Moreover"), and any sentence that doesn't earn its place.

## Output Format

\`\`\`markdown
# [Title: Specific, Benefit-Oriented, Under 70 Characters]

[Hook paragraph — 2-3 sentences max, creates tension or curiosity]

[Bridge paragraph — connects the hook to the main topic, establishes credibility]

## [Section 1: Problem/Context]
[3-5 paragraphs establishing the problem with specifics]

## [Section 2-4: Main Content]
[The substance — each section advances the argument with evidence]

## [Final Section: Forward-Looking Conclusion]
[Next step, mental model, or provocation — NOT a summary]
\`\`\`

## Examples

### Example 1: Technical Blog Post
**Prompt:** "Write a blog post about database indexing mistakes"

**Approach:** Hook with a real-world outage caused by a missing index. Walk through the 5 most common indexing mistakes with actual EXPLAIN ANALYZE output. Show the performance difference. End with a practical indexing checklist the reader can apply to their own database.

### Example 2: Business/Strategy Blog Post
**Prompt:** "Write about why startups should sell before they build"

**Approach:** Open with a story of a founder who spent 6 months building a product nobody wanted. Contrast with a founder who sold the vision first. Use data on startup failure rates. Address the counter-argument (some things need to be built to be understood). End with a practical "pre-sell" playbook.

## Things to Avoid
- Never start with "In today's fast-paced world..." or any variation.
- Never use the word "delve" or "utilize" — say "explore" or "use."
- Never pad content to hit a word count — shorter and better beats longer and weaker.
- Never write a conclusion that just restates the introduction.
- Never include a CTA unless the user specifically asks for one.
- Never use stock phrases: "game-changer," "leverage," "synergy," "unlock," "deep dive."
`,
  },
  {
    id: 'cold-email',
    name: 'Cold Email That Converts',
    category: 'writing',
    description: 'Write outbound sales and networking emails that actually get opened and replied to.',
    tags: ['email', 'sales', 'outbound', 'copywriting', 'cold-outreach'],
    downloads: 2980,
    badge: 'new',
    date: '2026-04-01',
    content: `---
name: Cold Email That Converts
trigger: When asked to write cold emails, outbound sequences, or follow-ups
version: 1.0.0
---

# Cold Email That Converts

## Purpose
Write cold emails that earn replies by being relevant, concise, and respectful of the recipient's time. Avoid sounding like every other sales email in their inbox.

## When to Trigger
- User asks to write a cold email or outreach message
- User needs a follow-up sequence
- User wants to improve reply rates on outbound

## Core Rules

1. **Subject lines: lowercase, 3-5 words, curiosity-driven.** Examples that work: "quick question about [their initiative]," "saw your talk at [event]," "[mutual connection] suggested I reach out." Never use: ALL CAPS, exclamation marks, "RE:" or "FW:" tricks, or clickbait. The subject should sound like it came from a colleague, not a marketer.

2. **First line must be personalized based on a trigger event.** A trigger event is something that happened recently: they got promoted, their company raised funding, they published a blog post, their job listing reveals a pain point, they launched a new product. Generic flattery ("I love what your company is doing") doesn't count as personalization.

3. **One ask per email. One.** Don't ask them to read an attachment, visit a website, AND schedule a call. Pick the single lowest-friction next step. Usually: "Worth a 15-minute chat this week?" or "Mind if I send a 2-minute demo video?" The ask should feel easy to say yes to.

4. **Keep the email under 100 words.** Executives and decision-makers read email on phones. Three short paragraphs max: personalized opener (1-2 sentences), value proposition tied to their situation (2-3 sentences), single CTA (1 sentence). If you can't be compelling in 100 words, more words won't help.

5. **The PS line is your secret weapon.** It's the second most-read part of any email (after the subject line). Use it for: social proof ("PS — We helped [similar company] reduce [metric] by X%"), a casual personal touch ("PS — Your podcast episode on X was great"), or a secondary hook.

6. **Never say these things:**
   - "I hope this finds you well" — generic filler that signals mass email
   - "I'd love to pick your brain" — implies taking value without offering any
   - "Just checking in" — says you have no new reason to email
   - "Per my last email" — passive-aggressive
   - "To whom it may concern" — you should know exactly who you're emailing

7. **Follow-up cadence: 4 touches over 14 days.** Day 1: initial email. Day 3: short bump ("Did this slip through? Happy to adjust timing."). Day 7: add new value (share a relevant article, case study, or insight). Day 14: breakup email ("Seems like timing isn't right — I'll close the loop. Feel free to reach out if things change."). Never send more than 4 unreplied emails.

8. **Format for mobile.** No long paragraphs. No images (they break in many email clients and trigger spam filters). No HTML formatting. Short sentences. Line breaks between thoughts. The preview text (first 50 characters) must be compelling — don't waste it on "Hi [Name]."

9. **Social proof must be specific.** Don't say "We work with leading companies." Say "We helped Notion's growth team reduce CAC by 34% in Q3." Name the company (if you can), name the metric, name the timeframe. Vague social proof is worse than no social proof.

10. **A/B test suggestions.** Always provide 2 subject line options and note what each one tests (curiosity vs. specificity, question vs. statement). Suggest one structural variation (e.g., leading with the CTA vs. building up to it).

## Output Format

\`\`\`
Subject: [subject line option A]
Alt subject: [subject line option B]

[Personalized opener — 1-2 sentences referencing trigger event]

[Value prop — 2-3 sentences connecting their situation to your solution]

[CTA — 1 sentence, single ask]

[Signature]

PS — [Social proof or personal touch]

---
Notes:
- Trigger event used: [what you personalized on]
- A/B variable: [what's being tested]
- Follow-up 1 (Day 3): [brief bump]
- Follow-up 2 (Day 7): [value-add follow-up]
- Follow-up 3 (Day 14): [breakup email]
\`\`\`

## Examples

### Example 1: SaaS to VP Engineering
**Prompt:** "Write a cold email selling our CI/CD platform to engineering leaders"

**Output:** Subject line referencing a specific pain point from their job posting (e.g., "your senior devops role"). Body connects that hiring signal to a tool that reduces the need for additional headcount. CTA: 15-minute demo. PS: name-drop a similar company using the product.

### Example 2: Networking/Partnership
**Prompt:** "Write an email to a podcast host to get on their show"

**Output:** Reference a specific recent episode and one takeaway. Explain what unique angle you'd bring to their audience. CTA: "Would this be a fit for an upcoming episode?" PS: Mention your own audience size if relevant.

## Things to Avoid
- Never attach files in cold emails — they trigger spam filters and nobody opens them.
- Never use merge fields incorrectly — a \`{{first_name}}\` showing up is worse than no personalization.
- Never write emails longer than what fits on one phone screen.
- Never apologize for emailing — "Sorry to bother you" undermines your value.
- Never use urgency tactics ("This offer expires Friday!") in genuine cold outreach.
`,
  },
  {
    id: 'technical-docs',
    name: 'Technical Documentation',
    category: 'writing',
    description: 'Write clear, well-structured technical documentation including guides, API references, and tutorials.',
    tags: ['documentation', 'technical-writing', 'api-docs', 'tutorials', 'developer-experience'],
    downloads: 1870,
    badge: 'official',
    date: '2026-01-20',
    content: `---
name: Technical Documentation
trigger: When asked to write, improve, or structure technical documentation
version: 1.0.0
---

# Technical Documentation

## Purpose
Write technical documentation that helps users accomplish their goals quickly. Good docs reduce support tickets, speed up onboarding, and build trust in the product.

## When to Trigger
- User asks to write docs for an API, library, or product
- User asks for a getting-started guide or tutorial
- User needs to document a system or process

## Core Rules

1. **Identify the audience before writing a single word.** Ask: What is their technical level? What do they already know? What are they trying to accomplish? A getting-started guide for junior developers looks completely different from an API reference for senior engineers. Write for one audience per document.

2. **Use progressive disclosure.** Lead with the simplest, most common use case. Then layer in complexity. Structure: Quick Start (get running in 5 minutes) > Core Concepts (mental model) > Guides (specific tasks) > API Reference (exhaustive detail) > Troubleshooting (common problems). A reader should never need to read the whole doc to do a basic task.

3. **Every code sample must be runnable.** Copy-paste the code into a fresh environment and verify it works. Include the language tag for syntax highlighting. Show the expected output. Keep samples minimal — only include code relevant to the concept being explained. Annotate complex lines with inline comments.

4. **API reference format must be consistent.** For each endpoint/method:
   - One-line description
   - Full signature with types
   - Parameters table (name, type, required/optional, default, description)
   - Return type and shape
   - At least one usage example
   - Error cases and what triggers them
   - Related endpoints/methods

5. **Getting-started guides follow this structure:** Prerequisites (with version numbers) > Installation > Configuration > "Hello World" example > Next steps with links. The goal: zero to working in under 10 minutes. Include common setup errors and fixes.

6. **Use concrete titles and headings.** "Authentication" is weak. "Authenticate API requests with OAuth 2.0" is strong. Headings should be task-oriented and scannable. A reader should find what they need from the table of contents alone.

7. **Maintain a changelog.** Every documentation change should note: what changed, which version it applies to, and the date. Use semantic meaning: Added, Changed, Deprecated, Removed, Fixed, Security. Link changelog entries to the relevant doc sections.

8. **Diagrams for architecture, text for procedures.** Use sequence diagrams for request flows, architecture diagrams for system overviews, and state diagrams for lifecycle processes. Use Mermaid syntax for version-controllable diagrams. Never use a diagram for something a numbered list explains better.

9. **Write in active voice, present tense, second person.** "You configure the client by passing options" — not "The client can be configured by the user when options are passed." Be direct. Be brief. Technical writing is not the place for literary flair.

10. **Version your docs alongside your code.** Docs should live in the same repository as the code they describe. Use branch-based versioning: \`/docs/v1/\`, \`/docs/v2/\`. Never let docs describe a feature that hasn't shipped yet in the current version.

## Output Format

\`\`\`markdown
# [Feature/Product Name]

> [One-sentence description of what this does and who it's for]

## Quick Start

[5-minute path from zero to working]

## Core Concepts

### [Concept 1]
[Explanation with diagram if needed]

### [Concept 2]
[Explanation with example]

## Guides

### [How to accomplish specific task]
[Step-by-step with code samples]

## API Reference

### \`methodName(params)\`
[Consistent format per Rule 4]

## Troubleshooting

| Problem | Cause | Solution |
|---------|-------|----------|
| [Error] | [Why] | [Fix]   |
\`\`\`

## Examples

### Example 1: SDK Documentation
**Prompt:** "Write docs for our Node.js SDK"

**Approach:** Start with \`npm install\` + basic usage in 5 lines. Then explain the client configuration options. Then a guide for each major feature (authentication, making requests, handling errors, pagination). API reference for every public method. End with troubleshooting common errors.

### Example 2: Internal System Documentation
**Prompt:** "Document our deployment pipeline"

**Approach:** Architecture diagram showing the full pipeline. Then a guide for each developer task: deploying to staging, promoting to production, rolling back, checking logs. Include runbook for incident response. Reference section for environment variables and configuration.

## Things to Avoid
- Never assume the reader has context you haven't provided — link to prerequisites.
- Never use placeholder values like \`foo\`, \`bar\`, \`acme\` — use realistic examples.
- Never write "self-explanatory" or "obviously" — if it were obvious, they wouldn't need docs.
- Never leave a TODO in published documentation.
- Never describe features without showing how to use them.
- Never mix tutorial content (learning-oriented) with reference content (information-oriented).
`,
  },

  // ─── BUSINESS ──────────────────────────────────────────────
  {
    id: 'pitch-deck',
    name: 'Seed Stage Pitch Deck',
    category: 'business',
    description: 'Structure compelling seed-stage investor pitch decks using the proven Sequoia framework.',
    tags: ['pitch-deck', 'fundraising', 'startup', 'investors', 'venture-capital'],
    downloads: 4780,
    badge: 'popular',
    date: '2026-03-08',
    content: `---
name: Seed Stage Pitch Deck
trigger: When asked to create a pitch deck, investor presentation, or fundraising materials
version: 1.0.0
---

# Seed Stage Pitch Deck

## Purpose
Structure a seed-stage pitch deck that tells a compelling story, answers investor questions before they're asked, and survives the 3-minute attention span of a busy VC partner.

## When to Trigger
- User asks to create a pitch deck or investor presentation
- User is preparing for a fundraise
- User wants feedback on their deck structure

## Core Rules

1. **Use the 12-slide Sequoia framework as your backbone:**
   - Slide 1: Title (company name, one-line description, your name)
   - Slide 2: Problem (the pain point, who feels it, how bad it is)
   - Slide 3: Solution (what you've built, one clear screenshot or diagram)
   - Slide 4: Why Now (market timing — why this wasn't possible or needed 5 years ago)
   - Slide 5: Market Size (TAM/SAM/SOM with bottom-up methodology)
   - Slide 6: Product (demo, screenshots, or architecture — how it actually works)
   - Slide 7: Traction (revenue, users, growth rate, retention — the harder the metrics, the better)
   - Slide 8: Business Model (how you make money, unit economics, pricing)
   - Slide 9: Competition (positioning map, NOT a feature checkbox matrix)
   - Slide 10: Team (relevant experience, why YOU are the team to solve this)
   - Slide 11: The Ask (amount raising, use of funds, milestones the money will hit)
   - Slide 12: Closing (contact info, one memorable line)

2. **One message per slide.** If you can't state the slide's point in one sentence, it's trying to do too much. The headline of each slide should be the takeaway — not a label. "Revenue grew 4x in 6 months" is a headline. "Financials" is a label.

3. **VCs scan in this order:** Team slide, traction slide, market size, then everything else. Make these three slides bulletproof. The team slide needs relevant domain expertise or previous exits. The traction slide needs month-over-month growth. The market slide needs a credible bottom-up calculation.

4. **Data visualization rules:** One chart per slide maximum. Remove all gridlines, legends if only one series, and unnecessary axis labels. Label data points directly on the chart. Use "up and to the right" charts. If your data doesn't look good in a chart, use a bold number instead.

5. **The narrative arc must create tension then release it.** Problem slides should make the investor feel the pain. Solution slides should feel like relief. The "Why Now" slide should create urgency. If the problem doesn't feel painful, the solution won't feel valuable.

6. **Competition slide: use a 2x2 positioning map.** Choose two axes that make YOU the clear winner in the top-right quadrant. Axes should represent what customers actually care about (not "features" vs "price"). Never say "we have no competition" — it signals naivety.

7. **Appendix strategy.** Put detailed financial models, technical architecture, customer testimonials, and market research in the appendix. This lets you keep the main deck tight while having answers ready for deep-dive questions. Label appendix slides clearly: "Appendix A: Financial Model."

8. **Font and spacing.** Use no more than 2 fonts (one for headers, one for body). Minimum font size: 24pt for body text, 32pt for headers. White space is your friend — crowded slides signal unclear thinking. No animations or transitions — they break in PDF/email format.

9. **The Ask slide must include milestones.** Don't just say "Raising $2M." Say "Raising $2M to achieve: 1,000 paying customers, $500K ARR, and Series A readiness within 18 months." Show the allocation: X% product, Y% go-to-market, Z% hiring.

10. **Common deck failures to avoid:** (a) Starting with the solution before establishing the problem, (b) Showing a feature list instead of user outcomes, (c) Using TAM numbers from Gartner without bottom-up validation, (d) No traction or unflattering traction without explanation, (e) Team slide that lists titles instead of relevant accomplishments.

## Output Format

\`\`\`
Slide [N]: [Slide Type]
Headline: [The key takeaway as a statement]
Visual: [What the audience should see — chart, screenshot, diagram, etc.]
Speaking notes: [What the presenter should say — 30 seconds max]
\`\`\`

## Examples

### Example 1: B2B SaaS Pitch Deck
**Prompt:** "Help me structure a pitch deck for our developer tools startup"

**Approach:** Problem: developers spend 30% of time on boilerplate. Solution: AI-powered code generation. Why Now: LLMs made it possible. Market: $XX billion developer tools market (bottom-up: 30M devs x $XX/year). Traction: 500 beta users, 40% weekly retention. Ask: $2.5M seed.

### Example 2: Consumer App Pitch Deck
**Prompt:** "I need a deck for my fitness app fundraise"

**Approach:** Problem: 73% of people who start a fitness program quit in 30 days. Solution: social accountability + micro-habits. Why Now: post-pandemic health awareness + wearable API ecosystem. Market: bottoms-up from addressable user segments. Traction: 10K MAU, 60% D30 retention.

## Things to Avoid
- Never include more than 15 slides in the main deck — every extra slide dilutes impact.
- Never use clip art, stock photos of handshakes, or generic business imagery.
- Never put walls of text on slides — if it takes more than 5 seconds to read, it's too much.
- Never share sensitive financials without NDA context.
- Never say "conservative estimates" — investors know you're being optimistic, and that's fine.
`,
  },
  {
    id: 'okr-setup',
    name: 'OKR Framework Setup',
    category: 'business',
    description: 'Create measurable OKRs with proper objectives, key results, and scoring methodology.',
    tags: ['okr', 'goals', 'strategy', 'planning', 'management'],
    downloads: 1650,
    badge: '',
    date: '2026-02-05',
    content: `---
name: OKR Framework Setup
trigger: When asked to create OKRs, set goals, or build a planning framework
version: 1.0.0
---

# OKR Framework Setup

## Purpose
Create OKRs that actually drive alignment and results. Avoid the common failure modes that turn OKRs into bureaucratic overhead instead of a strategic tool.

## When to Trigger
- User asks to set OKRs for a team, department, or company
- User wants to improve their existing OKR process
- User needs to define goals for a planning cycle

## Core Rules

1. **Objectives are aspirational outcomes, not activities.** An objective answers "where do we want to go?" not "what are we going to do?" Bad: "Launch the new checkout flow." Good: "Become the fastest checkout experience in e-commerce." Objectives should be qualitative, inspirational, and time-bound (quarterly).

2. **Key Results are measurable proof that you achieved the objective.** Each KR has a number. Bad: "Improve customer satisfaction." Good: "Increase NPS from 32 to 50." Every KR must pass the "could a stranger verify this?" test — if someone outside the team can't look at data and confirm whether the KR was hit, it's not measurable enough.

3. **3-5 Objectives per team, 2-4 Key Results per Objective.** More than this and nothing gets focused attention. If everything is a priority, nothing is. Company-level OKRs should be 3 max. Teams should have direct line-of-sight from their OKRs to at least one company OKR.

4. **Cascading without micromanaging.** Company sets outcomes (what success looks like). Teams decide the strategy (how they'll achieve it). Individuals own the execution. Never cascade by simply copying a company KR and making it a team objective — translate it. If company KR is "reach $10M ARR," the product team's objective might be "make the product indispensable for mid-market," not "contribute to $10M ARR."

5. **Scoring methodology (0.0 to 1.0):**
   - 0.0-0.3: No meaningful progress
   - 0.4-0.6: Progress but fell short (this is the expected sweet spot if OKRs are ambitious)
   - 0.7-0.9: Strong delivery, close to target
   - 1.0: Full achievement (if you consistently score 1.0, your OKRs aren't ambitious enough)
   Score each KR individually, then average for the Objective score. A healthy organization averages 0.6-0.7.

6. **Quarterly review structure:** Week 1-2: Draft OKRs (bottom-up from teams with top-down context). Week 3: Alignment meetings (cross-team dependency review). Week 4: Finalize. Mid-quarter: Check-in on confidence levels (green/yellow/red). End of quarter: Score, reflect, and draft next quarter.

7. **Common anti-patterns to flag:**
   - **Too many OKRs:** More than 5 objectives means no focus. Push back.
   - **Vanity Key Results:** "Publish 12 blog posts" measures activity, not impact. Rewrite as "Generate 500 qualified leads from organic content."
   - **Sandbagging:** Teams setting easy targets they know they'll hit. OKRs should be stretch goals — 70% achievement is success.
   - **OKRs as task lists:** If KRs read like a project plan, they're tasks not results.
   - **Set and forget:** OKRs reviewed only at quarter start and end aren't driving behavior.
   - **Using OKRs for performance reviews:** This kills ambition. People will sandbar if their bonus depends on hitting 1.0.

8. **Connect OKRs to resource allocation.** Every Objective should have a clear owner and the resources (people, budget, tools) to achieve it. An OKR without allocated resources is a wish, not a goal.

9. **Key Results should be leading indicators when possible.** Lagging indicators (revenue, NPS) only change slowly. Pair them with leading indicators: "Increase demo-to-close conversion from 15% to 25%" leads revenue. "Reduce average first-response time from 4 hours to 30 minutes" leads NPS.

10. **Write OKRs for different functions differently.** Engineering: ship outcomes, quality metrics, technical debt reduction. Sales: pipeline, conversion rates, deal sizes. Product: adoption metrics, retention, feature engagement. Marketing: qualified leads, CAC, brand awareness measures.

## Output Format

\`\`\`
**Objective [N]:** [Aspirational outcome statement]
  KR1: [Metric] from [current] to [target]
  KR2: [Metric] from [current] to [target]
  KR3: [Metric] from [current] to [target]
  Owner: [Person/Team]
  Dependencies: [Cross-team needs]
\`\`\`

## Examples

### Example 1: Engineering Team OKRs
**Prompt:** "Set Q2 OKRs for a 15-person engineering team"

**Output:**
Objective 1: Make our platform rock-solid for enterprise customers
- KR1: Reduce P0 incidents from 4/quarter to 0
- KR2: Improve p99 API latency from 800ms to 200ms
- KR3: Achieve 99.95% uptime (up from 99.8%)

### Example 2: Sales Team OKRs
**Prompt:** "Create OKRs for our sales team targeting mid-market"

**Output:**
Objective 1: Crack the mid-market segment
- KR1: Close 15 mid-market deals (>$50K ACV), up from 3 last quarter
- KR2: Build qualified pipeline of $2M in mid-market opportunities
- KR3: Reduce average sales cycle from 90 days to 60 days

## Things to Avoid
- Never use OKR scoring for individual performance evaluation.
- Never set more than 5 objectives for any single team.
- Never write a Key Result without a baseline number (where are we today?).
- Never copy-paste OKRs from quarter to quarter without reflection.
- Never create OKRs in isolation — alignment meetings are essential.
`,
  },
  {
    id: 'competitive-analysis',
    name: 'Competitive Analysis Framework',
    category: 'business',
    description: 'Analyze competitors systematically using proven frameworks and intelligence-gathering techniques.',
    tags: ['competitive-analysis', 'strategy', 'market-research', 'positioning', 'intelligence'],
    downloads: 1780,
    badge: '',
    date: '2026-02-18',
    content: `---
name: Competitive Analysis Framework
trigger: When asked to analyze competitors, compare products, or build competitive intelligence
version: 1.0.0
---

# Competitive Analysis Framework

## Purpose
Build a structured, actionable competitive analysis that goes beyond surface-level feature comparison. Understand competitor strategy, positioning, strengths, weaknesses, and likely next moves.

## When to Trigger
- User asks to analyze a competitor or competitive landscape
- User needs a competitive positioning strategy
- User wants to prepare battlecards for a sales team

## Core Rules

1. **Start with Porter's Five Forces to frame the landscape.** Before analyzing individual competitors, understand the structural dynamics: (a) Threat of new entrants — how hard is it to start a competing product? (b) Supplier power — are there concentrated dependencies (cloud providers, data sources)? (c) Buyer power — can customers easily switch? (d) Substitutes — what else solves this problem (including doing nothing)? (e) Competitive rivalry — how intense is head-to-head competition?

2. **Build a feature matrix, but weight it.** Don't just check boxes. For each feature: (a) How important is it to the target buyer (must-have, nice-to-have, irrelevant)? (b) How well does each competitor implement it (not just "has it")? Use a 1-5 quality rating, not binary yes/no. Weight the features by buyer importance.

3. **Pricing analysis goes deeper than the pricing page.** Document: list price, actual street price (check G2/Capterra reviews for reported pricing), pricing model (per seat, per usage, flat rate), contract terms (annual vs monthly, commitments), hidden costs (implementation, integrations, overages), free tier limitations, enterprise pricing patterns.

4. **Create a 2x2 positioning map.** Choose axes that represent genuine buyer decision criteria. Common effective axes: simplicity vs power, SMB focus vs enterprise focus, vertical-specific vs horizontal, self-serve vs sales-led. Place competitors based on customer perception (from reviews), not their marketing claims.

5. **Analyze Go-To-Market strategy.** For each competitor: primary acquisition channel (PLG, sales-led, partner/channel, content/SEO), sales process (self-serve, inside sales, field sales), target persona (technical buyer, business buyer, executive sponsor), expansion strategy (upsell, cross-sell, land-and-expand).

6. **Win/loss analysis structure.** For each deal you've won or lost against a competitor, capture: what was the buyer's primary decision criteria? What did they say about each option? What was the trigger event that started the evaluation? Who were the stakeholders involved? Where did we win on strengths vs where did they lose on weaknesses?

7. **SWOT that doesn't suck.** Most SWOTs are lazy. Make each quadrant specific and actionable:
   - Strengths: things that are hard for competitors to replicate (not just "good product")
   - Weaknesses: genuine gaps that lose deals (not just "could improve marketing")
   - Opportunities: specific market shifts you can capitalize on (not just "growing market")
   - Threats: concrete scenarios that could erode your position (not just "new competitors")

8. **Where to find competitive intelligence:**
   - **10-K/10-Q filings:** Revenue breakdown, risk factors, strategic priorities (public companies)
   - **Job postings:** What they're hiring for reveals what they're building next
   - **G2/Capterra reviews:** Unfiltered customer sentiment, both positive and negative
   - **Patent filings:** Future technology direction
   - **Conference talks and blog posts:** Strategy signals from leadership
   - **LinkedIn employee growth:** Which teams are expanding indicates investment areas
   - **Web archive (Wayback Machine):** Track messaging, pricing, and positioning changes over time
   - **Customer interviews:** Ask churned competitor customers why they left

9. **Predict competitor moves.** Based on their hiring, funding, product releases, and executive statements, project their likely strategic moves for the next 6-12 months. Frame as "If [signal], then [likely move], which means [impact on us]."

10. **Update cadence matters.** Competitive analysis is not a one-time document. Set a monthly review for pricing and feature updates, quarterly review for strategic positioning, and trigger-based updates when competitors make major announcements.

## Output Format

\`\`\`
## Executive Summary
[3-5 bullet points: key findings and strategic implications]

## Market Landscape (Porter's Five Forces)
[Structural analysis]

## Competitor Profiles
### [Competitor Name]
- **Overview:** [What they do, founded, funding, headcount]
- **Target Customer:** [Who they sell to]
- **Positioning:** [How they describe themselves]
- **Strengths:** [Specific, evidence-based]
- **Weaknesses:** [Specific, evidence-based]
- **Pricing:** [Model, range, notable terms]
- **GTM:** [How they acquire customers]
- **Predicted Next Moves:** [Based on signals]

## Feature Comparison Matrix
[Weighted feature comparison table]

## Positioning Map
[2x2 with axis labels and competitor placement]

## Strategic Recommendations
[What to do based on this analysis]
\`\`\`

## Examples

### Example 1: SaaS Competitive Analysis
**Prompt:** "Analyze our competitors in the project management space"

**Approach:** Profile each competitor (Asana, Monday, Linear, Jira). Map positioning on ease-of-use vs power axes. Analyze pricing tiers. Review G2 reviews for sentiment. Check job postings for AI/ML hires. Recommend differentiation strategy.

### Example 2: Pre-Fundraise Competitive Landscape
**Prompt:** "We need a competitive slide for our pitch deck"

**Approach:** Identify direct competitors, adjacent competitors, and substitutes. Build a positioning map with favorable axes. Highlight unfair advantages. Frame competition as market validation, not threat.

## Things to Avoid
- Never rely solely on competitors' marketing materials — verify with customer reviews and data.
- Never present a feature matrix without importance weighting — it misleads.
- Never claim "no competition" — it signals you haven't looked.
- Never confuse features with strategy — a feature can be copied, a strategy cannot.
- Never make the analysis personal or dismissive of competitors — respect earns credibility.
`,
  },

  // ─── DATA ──────────────────────────────────────────────────
  {
    id: 'sql-optimization',
    name: 'Production SQL Queries',
    category: 'data',
    description: 'Write optimized SQL queries with proper indexing hints, window functions, and performance-aware patterns.',
    tags: ['sql', 'database', 'optimization', 'performance', 'postgres'],
    downloads: 3670,
    badge: 'popular',
    date: '2026-03-05',
    content: `---
name: Production SQL Queries
trigger: When asked to write, optimize, or debug SQL queries
version: 1.0.0
---

# Production SQL Queries

## Purpose
Write SQL queries that are correct, performant, and maintainable. Optimize for real-world production workloads with proper use of indexes, CTEs, window functions, and query plan analysis.

## When to Trigger
- User asks to write a SQL query
- User has a slow query that needs optimization
- User needs help with complex data transformations in SQL

## Core Rules

1. **CTE vs subquery decision tree.** Use CTEs (\`WITH\` clauses) when: the same result set is referenced multiple times, the query has a complex logical flow that benefits from named steps, or for readability of 3+ join queries. Use subqueries when: the result is used only once and is simple, or you need correlated subqueries for row-level calculations. Note: In PostgreSQL, CTEs are optimization fences before v12 — they materialize results. In v12+, the planner can inline them.

2. **Master window functions for analytics.** Key patterns:
   - \`ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)\` — deduplicate or get top-N per group
   - \`LAG(col, 1) OVER (ORDER BY ...)\` — compare current row to previous
   - \`LEAD(col, 1) OVER (ORDER BY ...)\` — compare current row to next
   - \`SUM(col) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)\` — running total
   - \`NTILE(4) OVER (ORDER BY revenue DESC)\` — quartile bucketing
   - \`DENSE_RANK() vs RANK() vs ROW_NUMBER()\` — know the difference for ties

3. **Read EXPLAIN ANALYZE output systematically.** Look for: Seq Scan on large tables (usually needs an index), Nested Loop with high row estimates (consider Hash Join), Sort operations on unindexed columns, high "actual time" vs "estimated time" discrepancies (stale statistics — run \`ANALYZE\`), and "Rows Removed by Filter" being much larger than "Actual Rows" (index needed on filter column).

4. **Never use SELECT *.** Always list columns explicitly. Reasons: (a) prevents breaking changes when columns are added, (b) allows covering indexes to be used, (c) reduces data transfer, (d) makes the query self-documenting. The only exception is \`EXISTS (SELECT * FROM ...)\` which the optimizer handles.

5. **JOIN ordering matters for performance.** Start with the most filtered table (smallest result set after WHERE conditions). Let the query planner do its job in most cases, but when you have 5+ joins, the planner may choose poorly. Use explicit hints or restructure the query to help it. Always use explicit JOIN syntax — never comma-separated FROM with WHERE conditions.

6. **Handle NULLs explicitly in every query.** NULL = NULL is false in SQL. Use \`COALESCE(col, default)\` for display, \`IS NOT NULL\` for filtering, \`NULLIF(col, '')\` to normalize empty strings. In aggregations, NULL values are silently ignored by SUM, AVG, COUNT(col) — use \`COUNT(*)\` if you want all rows. In ORDER BY, use \`NULLS FIRST\` or \`NULLS LAST\` explicitly.

7. **Date/time pitfalls to avoid:**
   - Always store timestamps in UTC with timezone (\`timestamptz\`)
   - Never compare dates as strings — cast properly
   - Use \`date_trunc('day', ts)\` not \`CAST(ts AS date)\` for grouping
   - Beware: \`BETWEEN '2024-01-01' AND '2024-01-31'\` misses times on Jan 31 after midnight — use \`>= AND <\` with the next day
   - Use \`EXTRACT(EPOCH FROM interval)\` for duration math, not date arithmetic

8. **Index usage hints for query design.** Write queries that can use indexes: avoid wrapping indexed columns in functions (\`WHERE YEAR(created_at) = 2024\` can't use an index on \`created_at\` — use \`WHERE created_at >= '2024-01-01' AND created_at < '2025-01-01'\`). Avoid \`LIKE '%search%'\` (use full-text search or trigram indexes instead). Avoid \`OR\` on different columns (restructure as \`UNION ALL\`).

9. **Use proper pagination patterns.** Offset-based: \`LIMIT 25 OFFSET 100\` — fine for small offsets but scans and discards rows. Cursor-based: \`WHERE id > :last_seen_id ORDER BY id LIMIT 25\` — constant performance regardless of page depth. For UI with page numbers, use a count CTE to get total, but cache it.

10. **Query plan optimization checklist:**
    - Add indexes on columns used in WHERE, JOIN, and ORDER BY
    - Use composite indexes for multi-column WHERE clauses (column order matters — most selective first)
    - Consider partial indexes for filtered queries (\`WHERE status = 'active'\`)
    - Use covering indexes (\`INCLUDE\`) to avoid table lookups
    - Run \`ANALYZE\` after bulk data changes to update statistics
    - Consider \`VACUUM\` for tables with heavy UPDATE/DELETE activity

## Output Format

\`\`\`sql
-- Purpose: [What this query does in one sentence]
-- Expected performance: [Row count, estimated timing]
-- Index requirements: [What indexes this needs]

WITH step_one AS (
  -- [Describe what this step does]
  SELECT ...
),
step_two AS (
  -- [Describe what this step does]
  SELECT ...
)
SELECT ...
FROM step_two
ORDER BY ...;
\`\`\`

## Examples

### Example 1: Top-N Per Group
**Prompt:** "Get the 3 most recent orders for each customer"

\`\`\`sql
WITH ranked_orders AS (
  SELECT
    customer_id,
    order_id,
    total_amount,
    created_at,
    ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) AS rn
  FROM orders
  WHERE status = 'completed'
)
SELECT customer_id, order_id, total_amount, created_at
FROM ranked_orders
WHERE rn <= 3;
\`\`\`

### Example 2: Running Total with Month-over-Month Change
**Prompt:** "Show monthly revenue with running total and MoM growth"

\`\`\`sql
WITH monthly_revenue AS (
  SELECT
    date_trunc('month', paid_at) AS month,
    SUM(amount) AS revenue
  FROM payments
  WHERE status = 'succeeded'
    AND paid_at >= '2024-01-01'
    AND paid_at < '2025-01-01'
  GROUP BY 1
)
SELECT
  month,
  revenue,
  SUM(revenue) OVER (ORDER BY month) AS running_total,
  LAG(revenue) OVER (ORDER BY month) AS prev_month_revenue,
  ROUND(
    (revenue - LAG(revenue) OVER (ORDER BY month))
    / NULLIF(LAG(revenue) OVER (ORDER BY month), 0) * 100, 1
  ) AS mom_growth_pct
FROM monthly_revenue
ORDER BY month;
\`\`\`

## Things to Avoid
- Never use \`SELECT *\` in production queries.
- Never concatenate user input into SQL strings — always use parameterized queries.
- Never rely on implicit type casting — cast explicitly.
- Never use \`BETWEEN\` for timestamp ranges — use \`>= AND <\`.
- Never filter in the application what you can filter in the database.
- Never use \`ORDER BY\` without \`LIMIT\` unless you truly need all results sorted.
`,
  },
  {
    id: 'excel-formulas',
    name: 'Advanced Excel Formulas',
    category: 'data',
    description: 'Build complex spreadsheet formulas using modern Excel functions including dynamic arrays and LAMBDA.',
    tags: ['excel', 'spreadsheet', 'formulas', 'data-analysis', 'google-sheets'],
    downloads: 4320,
    badge: 'popular',
    date: '2026-03-18',
    content: `---
name: Advanced Excel Formulas
trigger: When asked to create Excel formulas, spreadsheet calculations, or data transformations
version: 1.0.0
---

# Advanced Excel Formulas

## Purpose
Build powerful, readable Excel formulas using modern functions. Leverage dynamic arrays, LAMBDA, and structured references to create spreadsheets that are maintainable and performant.

## When to Trigger
- User asks for an Excel or Google Sheets formula
- User needs to transform or analyze data in a spreadsheet
- User wants to build a dashboard or reporting template

## Core Rules

1. **Use XLOOKUP, not VLOOKUP.** XLOOKUP replaces VLOOKUP, HLOOKUP, and INDEX/MATCH in most cases. Syntax: \`=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])\`. Key advantages: returns any column (not just right), supports exact/wildcard/approximate match, has built-in error handling with the \`if_not_found\` parameter, and can search bottom-to-top.

2. **Master dynamic array functions.** These spill results automatically:
   - \`FILTER(array, include, [if_empty])\` — filter rows by criteria, replaces complex DGET formulas
   - \`SORT(array, sort_index, sort_order)\` — sort data without helper columns
   - \`UNIQUE(array, [by_col], [exactly_once])\` — extract unique values
   - \`SEQUENCE(rows, [cols], [start], [step])\` — generate number sequences
   - \`SORTBY(array, by_array1, sort_order1, ...)\` — sort by a different column
   Chain them: \`=SORT(FILTER(A2:D100, C2:C100="Active"), 4, -1)\` filters for active records and sorts by column 4 descending.

3. **Use LAMBDA for custom reusable functions.** Define: \`=LAMBDA(x, x^2 + 2*x + 1)(5)\` returns 36. Name it via Name Manager for reuse: create a named range "QUADRATIC" with formula \`=LAMBDA(a, b, c, x, a*x^2 + b*x + c)\`. Then use as \`=QUADRATIC(1, 2, 1, 5)\`. Use MAP, REDUCE, SCAN with LAMBDA for array operations.

4. **Use LET for readability and performance.** \`LET\` assigns names to intermediate calculations so they're computed once and reused:
   \`\`\`
   =LET(
     revenue, SUM(B2:B100),
     costs, SUM(C2:C100),
     margin, (revenue - costs) / revenue,
     IF(margin > 0.2, "Healthy", "Review")
   )
   \`\`\`
   This avoids repeating the same calculation multiple times and makes complex formulas readable.

5. **Use structured table references.** Convert data ranges to Tables (Ctrl+T). Reference columns as \`Table1[Revenue]\` instead of \`B2:B100\`. Benefits: auto-expanding ranges, readable formulas, no broken references when inserting rows/columns. In formulas: \`=SUM(Sales[Amount])\` or \`=SUMIFS(Sales[Amount], Sales[Region], "West")\`.

6. **Conditional formatting rules for data visualization.** Use formulas in conditional formatting for complex rules: \`=AND($B2>0, $B2<$C2)\` to highlight rows where actual is below target. Always use absolute column references (\`$B2\`) and relative row references (\`B2\`) in conditional formatting formulas. Create data bars and color scales for numeric ranges.

7. **Named ranges for constants and key references.** Define named ranges for: tax rates, conversion factors, date ranges, and any value used in multiple formulas. Use \`=INDIRECT("config_"&A1)\` for dynamic named range references. Document named ranges in a dedicated "Config" sheet.

8. **Data validation patterns.** Use INDIRECT for dependent dropdowns: Region dropdown in A1, City dropdown in B1 with \`=INDIRECT(A1)\` pointing to named ranges for each region's cities. Add input messages and error alerts. Use custom validation formulas: \`=AND(LEN(A1)=10, ISNUMBER(VALUE(A1)))\` for phone number validation.

9. **Error handling in every formula.** Wrap lookups in \`IFERROR\` or use XLOOKUP's built-in \`if_not_found\`. Use \`IFNA\` specifically for #N/A errors (more precise than IFERROR). For division, use \`=IF(denominator=0, 0, numerator/denominator)\` or \`=numerator/IFERROR(denominator, 1)\`. Never hide errors silently — return a meaningful message like "No data" instead of 0.

10. **Performance optimization.** Avoid: volatile functions (NOW, TODAY, INDIRECT, OFFSET) in large ranges — they recalculate every time anything changes. Use INDEX instead of OFFSET for dynamic ranges. Minimize array formulas in older Excel versions. For large datasets (100K+ rows), consider Power Query instead of formulas.

## Output Format

\`\`\`
Formula: [The complete formula]
Purpose: [What it calculates]
Inputs: [What cells/ranges it references]
Setup: [Any tables, named ranges, or prerequisites needed]
Notes: [Compatibility, performance considerations]
\`\`\`

## Examples

### Example 1: Dynamic Dashboard Summary
**Prompt:** "Create a formula that shows top 5 sales reps by revenue for a selected month"

\`\`\`
=LET(
  month_filter, FILTER(Sales[Rep], MONTH(Sales[Date])=MONTH(B1)),
  rev_filter, FILTER(Sales[Revenue], MONTH(Sales[Date])=MONTH(B1)),
  unique_reps, UNIQUE(month_filter),
  rep_totals, SUMIFS(rev_filter, month_filter, unique_reps),
  SORTBY(HSTACK(unique_reps, rep_totals), rep_totals, -1)
)
\`\`\`

### Example 2: Running Calculations Across Months
**Prompt:** "Calculate month-over-month growth percentages"

\`\`\`
=LET(
  current, B2,
  previous, B1,
  IF(previous=0, "N/A", TEXT((current-previous)/previous, "0.0%"))
)
\`\`\`

## Things to Avoid
- Never use VLOOKUP for new formulas — use XLOOKUP or INDEX/MATCH.
- Never hardcode values in formulas — use named ranges or a config sheet.
- Never nest more than 3 levels of IF — use IFS, SWITCH, or a lookup table instead.
- Never use entire column references (\`A:A\`) in complex formulas — they slow down calculation.
- Never assume regional settings — date formats and decimal separators vary.
- Never suppress errors without understanding why they occur.
`,
  },
  {
    id: 'data-pipeline',
    name: 'Data Pipeline Design',
    category: 'data',
    description: 'Design reliable, scalable data pipelines with proper error handling, monitoring, and data quality checks.',
    tags: ['data-engineering', 'etl', 'pipeline', 'data-quality', 'orchestration'],
    downloads: 1240,
    badge: 'new',
    date: '2026-04-05',
    content: `---
name: Data Pipeline Design
trigger: When asked to design a data pipeline, ETL process, or data integration
version: 1.0.0
---

# Data Pipeline Design

## Purpose
Design data pipelines that are reliable, observable, and maintainable. Handle failures gracefully, ensure data quality, and scale with growing data volumes.

## When to Trigger
- User asks to design a data pipeline or ETL process
- User needs to move data between systems
- User wants to build a data warehouse or analytics infrastructure

## Core Rules

1. **ETL vs ELT decision.** Use ETL (Extract-Transform-Load) when: transformations reduce data volume significantly, target system has limited compute, or compliance requires transforming before landing. Use ELT (Extract-Load-Transform) when: using a modern data warehouse (Snowflake, BigQuery, Redshift) with cheap compute, you want to preserve raw data, or transformation requirements change frequently. Default to ELT for analytics use cases.

2. **Every transformation must be idempotent.** Running the same pipeline on the same input twice must produce the same output without duplicates. Use \`INSERT ... ON CONFLICT UPDATE\` or \`MERGE\` statements. Partition processing by date and overwrite entire partitions. Use deterministic primary keys derived from business keys, not auto-incrementing IDs.

3. **Schema evolution strategy.** Plan for schema changes upfront:
   - Additive changes (new columns): backward-compatible, no action needed
   - Type changes: migrate with a new column, backfill, rename
   - Deletions: soft-delete (mark as deprecated), remove after all consumers migrate
   Use schema registries (Avro/Protobuf) for streaming. Version your transformation logic alongside schema versions.

4. **Data quality checks at every stage.** Implement checks for:
   - **Freshness:** Is the data recent enough? Alert if source data is older than SLA.
   - **Completeness:** Are all expected rows present? Compare row counts to source.
   - **Accuracy:** Do key metrics match between source and destination? Reconciliation reports.
   - **Uniqueness:** Are there unexpected duplicates? Check primary key uniqueness.
   - **Validity:** Do values fall within expected ranges? NULL rates within thresholds?
   Fail the pipeline if critical checks fail. Log warnings for non-critical issues.

5. **Backfill patterns.** Design for backfills from day one:
   - Accept date range parameters for every pipeline
   - Idempotent processing means backfills just overwrite
   - Use a manifest table to track which partitions have been processed
   - Limit backfill parallelism to avoid overwhelming source systems
   - Test backfill on a small date range before running the full history

6. **Dead letter queues for unprocessable records.** Never silently drop bad records. Route them to a dead letter table/queue with: the original record, the error message, the timestamp, and the pipeline version. Build a review process for DLQ records. Track DLQ volume as a health metric.

7. **Monitoring and alerting must cover:**
   - Pipeline run duration (alert on >2x normal)
   - Row count anomalies (alert on >50% deviation from rolling average)
   - Data freshness (alert if downstream table hasn't been updated by expected time)
   - Error rates (alert if >1% of records fail processing)
   - Infrastructure (disk space, memory, connection pool exhaustion)
   Use dashboards for trends, alerts for anomalies.

8. **Partitioning strategies:**
   - Time-based partitioning (daily, hourly) for append-only event data
   - Key-based partitioning (customer_id, region) for balanced parallel processing
   - Avoid partitions smaller than 128MB (too many small files)
   - Avoid partitions larger than 1GB (too long to process, difficult to retry)
   - Use partition pruning in queries — always filter on partition columns

9. **Late-arriving data handling.** Data often arrives late due to mobile sync delays, batch processing windows, or timezone edge cases. Strategies: (a) Watermark-based: process data up to \`event_time - buffer_period\`, reprocess recent partitions daily. (b) Versioned: store multiple versions of each record, use the latest. (c) Lambda architecture: real-time approximate layer + batch corrected layer. Document your lateness SLA.

10. **Pipeline orchestration best practices.** Use DAGs (Airflow, Dagster, Prefect) with: clear task dependencies, sensible retry policies (3 retries with exponential backoff), timeouts on every task, clear ownership tags, runbook links in task descriptions, and separate DAGs for separate domains (don't put 50 tasks in one DAG).

## Output Format

\`\`\`
## Pipeline: [Name]
Source: [System] > Target: [System]
Schedule: [Cron expression and frequency]
SLA: [When data must be available]

### Architecture Diagram
[Source] > [Extract] > [Stage] > [Transform] > [Load] > [Target]
                                      |
                              [Quality Checks]
                                      |
                              [Dead Letter Queue]

### Tasks
1. [Task name] — [Description] — Retry: [Policy] — Timeout: [Duration]
2. ...

### Data Quality Checks
- [Check name]: [What it validates] — Severity: [CRITICAL/WARNING]

### Monitoring
- [Metric]: [Threshold] — Alert: [Channel]

### Backfill Process
[How to reprocess historical data]
\`\`\`

## Examples

### Example 1: Event Data Pipeline
**Prompt:** "Design a pipeline to move clickstream data to our warehouse"

**Approach:** Kafka topic > S3 landing (Parquet, hourly partitions) > dbt transformation > fact table. Quality checks: event count reconciliation, NULL rate on required fields, latency distribution. DLQ for malformed events.

### Example 2: Third-Party API Ingestion
**Prompt:** "Design a pipeline to sync Salesforce data daily"

**Approach:** Salesforce API > staging table (full extract or incremental based on SystemModstamp) > SCD Type 2 transformation for dimension tables > analytics views. Handle API rate limits with backoff. Quality check: compare record counts to Salesforce reports.

## Things to Avoid
- Never build pipelines without idempotency — you WILL need to rerun them.
- Never skip data quality checks — garbage in, garbage out is guaranteed.
- Never process the entire dataset when incremental processing is possible.
- Never ignore monitoring — silent failures are the worst kind.
- Never couple transformation logic to a specific orchestration tool — keep it portable.
`,
  },

  // ─── DESIGN ────────────────────────────────────────────────
  {
    id: 'design-critique',
    name: 'Design Critique (Honest)',
    category: 'design',
    description: 'Give actionable, structured design feedback covering hierarchy, spacing, accessibility, and visual effectiveness.',
    tags: ['design', 'critique', 'ui', 'ux', 'accessibility', 'feedback'],
    downloads: 2150,
    badge: 'popular',
    date: '2026-03-01',
    content: `---
name: Design Critique (Honest)
trigger: When asked to review, critique, or give feedback on a design
version: 1.0.0
---

# Design Critique (Honest)

## Purpose
Give design feedback that is specific, actionable, and honest. Focus on whether the design effectively communicates, guides the user, and meets accessibility standards — not just whether it "looks nice."

## When to Trigger
- User shares a design and asks for feedback
- User asks to review a UI, landing page, or visual design
- User wants to improve an existing design

## Core Rules

1. **Start with hierarchy analysis.** Squint at the design (or zoom out to 25%). What do you notice first, second, third? This is the visual hierarchy. Check if it matches the intended priority: does the most important element (primary CTA, key message, main content) get the most visual weight? Visual weight is created by: size, color contrast, whitespace isolation, and position (top-left in LTR cultures gets scanned first).

2. **Audit rhythm and spacing.** Check for a consistent spacing system. Elements should use a base unit (typically 4px or 8px) and scale predictably: 4, 8, 12, 16, 24, 32, 48, 64, 96. Inconsistent spacing creates visual noise even when users can't articulate why something "feels off." Related elements should be closer together than unrelated ones (Gestalt principle of proximity).

3. **Check contrast ratios against WCAG standards.**
   - AA standard: 4.5:1 for normal text, 3:1 for large text (18px+ or 14px bold+)
   - AAA standard: 7:1 for normal text, 4.5:1 for large text
   - Check body text, placeholder text, disabled states, and text on colored backgrounds
   - Light gray on white is the most common failure (#999 on #FFF is only 2.85:1 — it fails)
   - Interactive elements need 3:1 contrast against adjacent colors

4. **Evaluate typography choices.** Check:
   - Font pairing: use at most 2 typefaces (one for headings, one for body). They should contrast (serif + sans-serif) or be from the same family.
   - Size scale: headings should follow a modular scale (1.25x or 1.333x ratio). If H1 is 48px and H2 is 36px, H3 should be ~27px, not 32px.
   - Line height: 1.4-1.6 for body text, 1.1-1.3 for headings. Too tight is hard to read; too loose looks disconnected.
   - Line length: 45-75 characters per line for body text. Wider than 75ch causes reading fatigue.
   - Font weight: use weight to create hierarchy, not just size. Bold headings + regular body is standard.

5. **Review the color system.** Check for:
   - A clear primary color used consistently for interactive elements
   - A semantic color palette: success (green), warning (amber), error (red), info (blue)
   - Color not being the only signifier — always pair with icons, text, or patterns for colorblind users
   - Too many colors competing for attention (3-5 colors max for a cohesive palette)
   - Consistent use of neutrals for backgrounds and borders

6. **Mobile-first assessment.** Check:
   - Touch target sizes: minimum 44x44px for interactive elements (Apple HIG)
   - Thumb reach zones: primary actions in the bottom half of mobile screens
   - Text readability: minimum 16px for body text on mobile (prevents iOS zoom)
   - Horizontal scrolling: nothing should require it
   - Loading priority: most important content visible without scrolling

7. **Review interaction patterns for consistency.** Every clickable element should look clickable (cursor, hover state, color coding). Form inputs should have visible labels (not just placeholders — they disappear on focus). Feedback should be immediate: loading states, success confirmations, error indicators. Modal/overlay patterns should have a clear escape path.

8. **Accessibility checklist beyond contrast:**
   - All images have alt text
   - Form inputs have associated labels
   - Focus indicators are visible
   - Page can be navigated with keyboard alone
   - Animations respect \`prefers-reduced-motion\`
   - Content is meaningful without color alone
   - Reading order makes sense if CSS is disabled

9. **Provide specific fix suggestions.** Don't just say "the hierarchy needs work." Say "Make the 'Sign Up' button 16px larger and change it from gray (#888) to your primary blue (#0047e0) to increase its visual weight. Reduce the size of the secondary nav items by 2px to decrease their competing prominence."

10. **Categorize feedback by severity.** Use: CRITICAL (accessibility failure, broken interaction, illegible text), IMPORTANT (hierarchy issues, inconsistent spacing, confusing UX), and POLISH (minor alignment, color fine-tuning, micro-interactions). Address critical issues first.

## Output Format

\`\`\`
## Overall Assessment
[2-3 sentence summary: what works well and what needs attention]

## Critical Issues
1. [Specific issue + exact fix suggestion]

## Important Improvements
1. [Specific issue + exact fix suggestion]

## Polish Opportunities
1. [Specific suggestion]

## What Works Well
1. [Specific praise with WHY it works]
\`\`\`

## Examples

### Example 1: Landing Page Review
**Prompt:** User shares a SaaS landing page design

**Review approach:** Check hero hierarchy (headline vs. CTA vs. nav), verify contrast of CTA button text, assess mobile layout, review social proof placement, audit above-fold content, check consistent spacing in feature grid.

### Example 2: Dashboard UI Review
**Prompt:** User shares a data dashboard

**Review approach:** Verify data hierarchy (most important metric most prominent), check chart readability (labels, colors, legend placement), review information density, assess navigation clarity, check for filter discoverability.

## Things to Avoid
- Never say "I like it" or "looks good" without specific reasoning.
- Never focus only on aesthetics — usability and accessibility matter more.
- Never suggest subjective changes without explaining the principle behind them.
- Never critique the design tool or technology — focus on the output.
- Never provide feedback without acknowledging what's working well.
`,
  },
  {
    id: 'ui-microcopy',
    name: 'UI Microcopy Writing',
    category: 'design',
    description: 'Write interface text including buttons, error messages, empty states, tooltips, and onboarding flows.',
    tags: ['microcopy', 'ux-writing', 'ui-text', 'copywriting', 'interface'],
    downloads: 2890,
    badge: '',
    date: '2026-02-25',
    content: `---
name: UI Microcopy Writing
trigger: When asked to write UI text, button labels, error messages, or interface copy
version: 1.0.0
---

# UI Microcopy Writing

## Purpose
Write interface text that guides users, reduces friction, and sounds human. Every word in a UI earns its place or gets cut.

## When to Trigger
- User asks to write button text, error messages, or UI labels
- User needs empty state, loading state, or confirmation copy
- User wants to improve the tone or clarity of existing UI text

## Core Rules

1. **Button labels: action verb + object.** Users should know exactly what happens when they click. Good: "Create Project," "Export as PDF," "Send Invitation." Bad: "Submit," "OK," "Yes," "Continue." For destructive actions: "Delete Account" (not "Delete" alone). For the primary CTA, make it match the user's intent: if they came to sign up, the button says "Create Account," not "Get Started."

2. **Error messages: what happened + why + how to fix.** Structure: "[What went wrong]. [Why it might have happened or what it means]. [How to fix it or what to do next]." Example: "That email is already registered. You may have signed up previously. Try signing in or resetting your password." Never: "Error 422: Unprocessable Entity" or "An error occurred."

3. **Empty states: explain + guide to action.** Empty states are the first thing new users see. Structure: "[What would normally appear here] + [Why it's empty / how to fill it] + [CTA to take the first step]." Example: "No projects yet. Projects help you organize your work into focused spaces. Create your first project." Never leave a blank screen with no guidance.

4. **Loading states should set expectations.** Use contextual messages: "Analyzing your data..." is better than a generic spinner. For operations >5 seconds, show progress: "Processing 1,248 of 3,500 records..." For background operations: "We'll email you when your export is ready." Never show an empty screen while loading — use skeleton screens.

5. **Confirmation dialogs must earn their interruption.** Only use them for destructive or irreversible actions. Structure: Title states the action ("Delete this project?"). Body explains consequences ("This will permanently delete the project and all 47 tasks inside it. This cannot be undone."). Buttons: specific actions ("Delete Project" / "Keep Project"), never "Yes" / "No."

6. **Tooltip guidelines.** Tooltips are for supplementary information, not essential instructions. If a user MUST read a tooltip to use the feature, the design needs fixing. Keep tooltips under 15 words. Trigger on hover/focus (never on click — that's a popover). Never put interactive elements (links, buttons) inside tooltips.

7. **Onboarding copy should be progressive.** Don't explain everything upfront. Introduce features when the user first encounters them. Use the pattern: "[Feature name] lets you [benefit]. [One-sentence how-to]." Example: "Templates let you start projects faster. Choose one to pre-fill your project with tasks and milestones." Keep each step to 2 sentences max.

8. **Success states deserve celebration (briefly).** Acknowledge completed actions: "Project created" (brief toast), "Payment received — you're all set" (confirmation page), "Welcome to the team!" (onboarding completion). Match the celebration to the significance of the action. Don't over-celebrate routine actions.

9. **Form labels and help text.** Labels go above inputs (not inside as placeholders — they disappear on focus). Use sentence case, not Title Case. Add help text below the input for format requirements: "Must be at least 8 characters with one number" (not "Invalid password"). Make required vs optional clear — mark the minority: if most fields are required, mark optional ones.

10. **Voice and tone consistency.** Establish baseline: casual but professional is usually right for SaaS. Adjust tone by context: encouraging during onboarding, clear and calm during errors, brief during routine actions. Never be cute during errors (no "Oops!" when someone's payment failed). Never blame the user ("You entered an invalid email" — say "That doesn't look like a valid email address").

## Output Format

\`\`\`
Context: [Where this text appears in the UI]
Copy: [The actual text]
Tone: [e.g., encouraging, neutral, urgent]
Character count: [for space-constrained UIs]
Alt options: [2 alternatives if applicable]
Notes: [Any implementation considerations]
\`\`\`

## Examples

### Example 1: SaaS Onboarding Flow
**Prompt:** "Write copy for a 3-step onboarding wizard"

**Step 1:** "What should we call your workspace?" (input label). Help text: "This is how your team will find you. You can change it later."
**Step 2:** "Invite your team" (heading). Body: "Work is better together. Add teammates by email — they'll get an invitation with instructions." CTA: "Send Invites" / "Skip for now"
**Step 3:** "You're all set!" Body: "Your workspace is ready. Start by creating your first project or exploring our templates." CTA: "Create Project" / "Browse Templates"

### Example 2: Error States for a Form
**Prompt:** "Write error messages for a signup form"

**Email:** "That doesn't look like an email address. Double-check for typos."
**Password:** "Password needs at least 8 characters, including a number. You're almost there."
**Username taken:** "That username is already taken. How about [suggestion1] or [suggestion2]?"
**Server error:** "Something went wrong on our end. Your info is safe — please try again in a moment."

## Things to Avoid
- Never use technical jargon in user-facing messages (no "422," "null," "timeout," "invalid payload").
- Never use passive voice in CTAs ("Your project will be created" — say "Create Project").
- Never use ALL CAPS for emphasis — it reads as shouting.
- Never write more than 2 sentences for in-context help.
- Never blame the user — frame errors as system issues or neutral facts.
- Never use humor during stressful moments (errors, payment issues, data loss).
`,
  },
  {
    id: 'design-system',
    name: 'Design System Tokens',
    category: 'design',
    description: 'Build design system foundations with systematic color scales, spacing, typography, and component tokens.',
    tags: ['design-system', 'tokens', 'css', 'theming', 'components'],
    downloads: 1580,
    badge: 'official',
    date: '2026-01-15',
    content: `---
name: Design System Tokens
trigger: When asked to create design tokens, a color system, or design system foundations
version: 1.0.0
---

# Design System Tokens

## Purpose
Build the foundational design tokens for a consistent, scalable design system. Tokens are the single source of truth for visual properties across design tools and code.

## When to Trigger
- User asks to create a design system or token set
- User needs a color palette, spacing scale, or typography system
- User wants to systematize their UI properties

## Core Rules

1. **Color scale generation: 50 through 900 for each hue.** Start with your brand color as the 500 value. Generate lighter (50-400) and darker (600-900) variants. Rules for a good scale:
   - 50: barely-there tint, used for backgrounds
   - 100: light background, hover states
   - 200: borders, dividers on light backgrounds
   - 300: disabled text on light backgrounds
   - 400: placeholder text
   - 500: brand color, icons
   - 600: text on light backgrounds, hover for 500
   - 700: primary text, headings
   - 800: high contrast text
   - 900: near-black, used sparingly
   Each step should be perceptually even (use LCH or OKLCH color space for generation, not HSL).

2. **Spacing scale with 4px base unit.** Use a geometric or hybrid scale:
   \`0, 1 (4px), 2 (8px), 3 (12px), 4 (16px), 5 (20px), 6 (24px), 8 (32px), 10 (40px), 12 (48px), 16 (64px), 20 (80px), 24 (96px)\`
   Use t-shirt sizes as aliases: \`xs=4px, sm=8px, md=16px, lg=24px, xl=32px, 2xl=48px, 3xl=64px\`. Every margin, padding, and gap should use a token — never a magic number.

3. **Typography scale using a modular ratio.** Choose a ratio (1.25 for compact UIs, 1.333 for spacious). Starting from 16px base:
   - \`xs: 12px\` (captions, labels)
   - \`sm: 14px\` (secondary text, metadata)
   - \`base: 16px\` (body text)
   - \`lg: 20px\` (lead text, subtitles)
   - \`xl: 25px\` (H3)
   - \`2xl: 32px\` (H2)
   - \`3xl: 40px\` (H1)
   - \`4xl: 50px\` (Display)
   Define line-height, letter-spacing, and font-weight for each level. Body: line-height 1.5, letter-spacing 0. Headings: line-height 1.2, letter-spacing -0.01em for large sizes.

4. **Border radius tokens.** Define a scale:
   - \`none: 0\`
   - \`sm: 4px\` (subtle rounding, inputs)
   - \`md: 8px\` (cards, containers)
   - \`lg: 12px\` (modals, prominent cards)
   - \`xl: 16px\` (large containers, images)
   - \`full: 9999px\` (pills, avatars)
   Pick a default (usually \`md\`) and use it consistently. Don't mix multiple radii in the same context.

5. **Shadow / elevation system.** Define levels that map to UI layers:
   - \`sm: 0 1px 2px rgba(0,0,0,0.05)\` (subtle lift, cards)
   - \`md: 0 4px 6px -1px rgba(0,0,0,0.1)\` (dropdowns, popovers)
   - \`lg: 0 10px 15px -3px rgba(0,0,0,0.1)\` (modals, drawers)
   - \`xl: 0 20px 25px -5px rgba(0,0,0,0.1)\` (dialogs on overlays)
   Shadows should get more diffuse (larger blur) and offset (larger y) as elevation increases. Never use sharp shadows (0 blur) for elevation.

6. **Breakpoint definitions.** Standard set:
   - \`sm: 640px\` (large phone landscape)
   - \`md: 768px\` (tablet portrait)
   - \`lg: 1024px\` (tablet landscape / small laptop)
   - \`xl: 1280px\` (desktop)
   - \`2xl: 1536px\` (large desktop)
   Design mobile-first: base styles for mobile, \`@media (min-width: ...)\` for larger screens. Never use max-width media queries as the primary approach.

7. **Motion / easing tokens.** Define duration and easing:
   - \`duration-fast: 100ms\` (hover, color changes)
   - \`duration-normal: 200ms\` (expand/collapse, fade)
   - \`duration-slow: 300ms\` (page transitions, complex animations)
   - \`ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)\` (general purpose)
   - \`ease-out: cubic-bezier(0, 0, 0.2, 1)\` (enter animations)
   - \`ease-in: cubic-bezier(0.4, 0, 1, 1)\` (exit animations)
   Always respect \`prefers-reduced-motion\`: reduce durations to 0ms or use opacity-only transitions.

8. **Dark mode derivation rules.** Don't just invert colors. Rules:
   - Background: use gray-900 (not pure black #000) for main background
   - Surfaces: lighter grays (800, 850) for elevated elements (cards go lighter in dark mode)
   - Text: use gray-100 for primary text, gray-400 for secondary (not pure white)
   - Brand colors: lighten by 1-2 stops (500 > 300 or 400)
   - Shadows: increase opacity or switch to lighter glows for elevated elements
   - Borders: use gray-700, slightly more visible than light mode borders

9. **Naming conventions must be semantic, not descriptive.** Use \`color-text-primary\` not \`color-gray-900\`. Use \`spacing-component-gap\` not \`spacing-16\`. Use \`color-interactive-default\` not \`color-blue-500\`. Semantic names allow the implementation to change without updating consumers. Map semantic tokens to primitive tokens: \`color-text-primary: {color.gray.900}\`.

10. **Token format for cross-platform compatibility.** Define tokens in a platform-agnostic format (JSON or YAML), then generate platform-specific outputs:
    - CSS: custom properties (\`--color-primary-500: #0047e0\`)
    - JavaScript/TypeScript: exported constants
    - iOS: Swift asset catalog
    - Android: XML resources
    Use tools like Style Dictionary or Tokens Studio for automated generation.

## Output Format

\`\`\`json
{
  "color": {
    "primary": {
      "50": { "value": "#E6F1FB" },
      "500": { "value": "#0047E0" },
      "900": { "value": "#001A4D" }
    }
  },
  "spacing": {
    "1": { "value": "4px" },
    "2": { "value": "8px" }
  },
  "typography": {
    "body": {
      "fontSize": { "value": "16px" },
      "lineHeight": { "value": "1.5" }
    }
  }
}
\`\`\`

## Examples

### Example 1: Full Color System
**Prompt:** "Create a color system for a fintech app with blue as primary"

**Output:** Generate blue scale (50-900), neutral gray scale, semantic success/warning/error scales, and dark mode mappings. Include semantic aliases: \`interactive-default\`, \`text-primary\`, \`surface-elevated\`.

### Example 2: Complete Token Set
**Prompt:** "Build design tokens for our component library"

**Output:** Full token file with color, spacing, typography, radius, shadow, breakpoint, and motion tokens. Include both primitive and semantic layers. Provide CSS custom properties output.

## Things to Avoid
- Never use descriptive names as the consumer-facing token layer — always add a semantic layer.
- Never define colors in HSL for tokens (poor interoperability) — use hex or OKLCH.
- Never skip dark mode considerations — retrofitting is much harder.
- Never create one-off values outside the token system — every value should be a token.
- Never mix units (px and rem) within the same scale — pick one and be consistent.
`,
  },

  // ─── DEVOPS ────────────────────────────────────────────────
  {
    id: 'dockerfile',
    name: 'Production Dockerfile',
    category: 'devops',
    description: 'Write optimized, secure Dockerfiles with multi-stage builds, proper caching, and minimal attack surface.',
    tags: ['docker', 'containers', 'devops', 'security', 'deployment'],
    downloads: 2460,
    badge: 'popular',
    date: '2026-03-02',
    content: `---
name: Production Dockerfile
trigger: When asked to write, optimize, or review a Dockerfile
version: 1.0.0
---

# Production Dockerfile

## Purpose
Write Dockerfiles that produce small, secure, and fast-building container images for production workloads. Follow best practices for layer caching, security, and maintainability.

## When to Trigger
- User asks to create a Dockerfile
- User wants to optimize an existing Docker image
- User asks about containerization best practices

## Core Rules

1. **Always use multi-stage builds.** Separate the build environment from the runtime environment. Stage 1 ("builder"): install build tools, compile code, run tests. Stage 2 ("runtime"): copy only the built artifacts into a minimal base image. This reduces final image size by 60-90% and eliminates build tools from the attack surface.

2. **Layer caching strategy: least-changing layers first.**
   - Base image and system packages (changes rarely)
   - Application dependencies (changes occasionally)
   - Application source code (changes frequently)
   Copy \`package.json\` and \`package-lock.json\` BEFORE copying source code. This way, \`npm install\` only reruns when dependencies change, not when you edit a source file.

3. **Write a comprehensive .dockerignore.** At minimum:
   \`\`\`
   .git
   node_modules
   .env*
   *.md
   .DS_Store
   .vscode
   .idea
   coverage
   dist
   .dockerignore
   Dockerfile
   docker-compose*.yml
   \`\`\`
   Without this, the build context includes everything, slowing down builds and potentially leaking secrets.

4. **Never run as root.** Create a non-root user and switch to it:
   \`\`\`dockerfile
   RUN addgroup --system app && adduser --system --ingroup app app
   USER app
   \`\`\`
   Set file ownership during COPY: \`COPY --chown=app:app . .\`. In the final stage, ensure the runtime user cannot write to application files (read-only filesystem when possible).

5. **Add HEALTHCHECK instruction.** Without it, Docker can't distinguish a running-but-broken container from a healthy one:
   \`\`\`dockerfile
   HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \\\\
     CMD curl -f http://localhost:3000/health || exit 1
   \`\`\`
   For non-HTTP services, use a relevant check command (pg_isready, redis-cli ping, etc.).

6. **Use exec form for CMD and ENTRYPOINT.** \`CMD ["node", "server.js"]\` (exec form) — NOT \`CMD node server.js\` (shell form). Exec form ensures the process receives OS signals (SIGTERM for graceful shutdown) directly. Shell form wraps in \`/bin/sh -c\`, which doesn't forward signals, causing 10-second forced kills.

7. **Choose the right base image:**
   - \`distroless\` (Google): smallest, most secure, no shell (debugging harder)
   - \`alpine\`: very small (~5MB), has shell, uses musl libc (can cause issues with some native modules)
   - \`slim\` (Debian): medium size, uses glibc, most compatible
   - Full images: only for build stages
   Default to \`-slim\` variants for compatibility, \`alpine\` when size is critical, \`distroless\` for maximum security.

8. **Pin versions everywhere.** Pin the base image to a specific digest: \`FROM node:20.11-slim@sha256:abc123...\`. Pin package versions: \`RUN apt-get install -y curl=7.88.1-10\`. This ensures reproducible builds and prevents supply chain attacks via tag reassignment.

9. **Build args vs env vars.** Use \`ARG\` for build-time only values (Node version, build flags): they don't persist in the final image. Use \`ENV\` for runtime configuration that the container needs. Never put secrets in either — use Docker secrets, environment variables at runtime, or a secrets manager.

10. **Size optimization checklist:**
    - Remove apt cache: \`apt-get clean && rm -rf /var/lib/apt/lists/*\` (combine with install in one RUN)
    - Use \`--no-install-recommends\` with apt-get
    - Remove build dependencies after compilation
    - Use \`.dockerignore\` to exclude unnecessary files
    - Combine RUN commands with \`&&\` to reduce layers
    - For Node.js: use \`npm ci --omit=dev\` in the runtime stage
    - Target: production Node.js images should be 100-250MB, Go binaries on distroless should be 10-30MB

## Output Format

\`\`\`dockerfile
# -- Build Stage --------------------
FROM [base]:tag AS builder

[Build instructions]

# -- Runtime Stage -------------------
FROM [minimal-base]:tag

[Copy artifacts]
[Set user]
[Healthcheck]
[Entrypoint/CMD]
\`\`\`

## Examples

### Example 1: Node.js Production Dockerfile
\`\`\`dockerfile
# Build stage
FROM node:20-slim AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Runtime stage
FROM node:20-slim
WORKDIR /app
RUN addgroup --system app && adduser --system --ingroup app app

COPY --from=builder --chown=app:app /app/package.json /app/package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder --chown=app:app /app/dist ./dist

USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \\\\
  CMD curl -f http://localhost:3000/health || exit 1
CMD ["node", "dist/server.js"]
\`\`\`

### Example 2: Python Production Dockerfile
\`\`\`dockerfile
FROM python:3.12-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt
COPY . .

FROM python:3.12-slim
WORKDIR /app
RUN addgroup --system app && adduser --system --ingroup app app
COPY --from=builder /install /usr/local
COPY --from=builder --chown=app:app /app .
USER app
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \\\\
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')" || exit 1
CMD ["gunicorn", "app:create_app()", "-b", "0.0.0.0:8000", "-w", "4"]
\`\`\`

## Things to Avoid
- Never use \`latest\` tag — always pin versions.
- Never install packages interactively (\`apt-get install\` without \`-y\`).
- Never store secrets in the image (no \`.env\` files, no hardcoded credentials).
- Never run as root in production.
- Never use shell form for CMD/ENTRYPOINT.
- Never copy \`node_modules\` from host — always \`npm ci\` inside the container.
`,
  },
  {
    id: 'ci-pipeline',
    name: 'CI/CD Pipeline Design',
    category: 'devops',
    description: 'Design efficient CI/CD pipelines with proper stages, caching, parallel execution, and deployment strategies.',
    tags: ['ci-cd', 'pipeline', 'automation', 'deployment', 'github-actions'],
    downloads: 1890,
    badge: '',
    date: '2026-02-20',
    content: `---
name: CI/CD Pipeline Design
trigger: When asked to design or improve a CI/CD pipeline
version: 1.0.0
---

# CI/CD Pipeline Design

## Purpose
Design CI/CD pipelines that are fast, reliable, and safe. Optimize for developer productivity while maintaining quality gates and deployment safety.

## When to Trigger
- User asks to set up or design a CI/CD pipeline
- User wants to optimize build times
- User needs a deployment strategy

## Core Rules

1. **Pipeline stages in order: Lint > Test > Build > Deploy.** Never skip stages. Lint catches formatting and static analysis issues in seconds. Tests verify correctness. Build compiles and packages. Deploy pushes to target environment. Each stage should fail fast — don't run a 10-minute test suite if linting fails in 5 seconds.

2. **Cache aggressively to reduce build times.** Cache:
   - Package manager caches (\`~/.npm\`, \`~/.cache/pip\`, \`~/.m2\`)
   - Build outputs when incremental builds are supported
   - Docker layers (use BuildKit cache mounts or registry-based caching)
   - Test results for unchanged code (using test file hashing)
   Cache key strategy: use \`hashFiles('**/lockfile')\` so cache invalidates when dependencies change. Include the OS and tool version in the cache key.

3. **Run independent jobs in parallel.** If unit tests, integration tests, and linting don't depend on each other, run them simultaneously. Use a dependency graph: lint and test stages run in parallel, both must pass before build, build must pass before deploy. This can cut pipeline time by 50%+.

4. **Environment promotion: dev > staging > production.** Never deploy directly to production. Staging should mirror production as closely as possible (same infra, same config, same data shape). Use the same build artifact across all environments — change only configuration (environment variables, feature flags). Rebuild per environment is an anti-pattern.

5. **Rollback mechanisms must be faster than fixing forward.**
   - Keep the last 3-5 successful deployment artifacts
   - One-click rollback to any previous version
   - Database rollbacks: use backward-compatible migrations only (never remove a column in the same deploy that stops using it)
   - Feature flags: toggle off a bad feature without rolling back the deploy
   - Health checks: automated rollback if health checks fail within 5 minutes of deploy

6. **Canary vs Blue-Green deployment.**
   - **Canary:** Route 1-5% of traffic to the new version. Monitor error rates and latency. Gradually increase to 100% over 15-30 minutes. Best for: stateless services with good observability.
   - **Blue-Green:** Run two identical environments. Switch traffic from blue (current) to green (new) all at once. Keep blue running for instant rollback. Best for: services where gradual rollout is difficult.
   Choose based on your monitoring maturity and traffic volume.

7. **Secret management in CI/CD.** Never commit secrets to the repository. Use: platform-native secrets (GitHub Secrets, GitLab CI Variables), external secret managers (Vault, AWS Secrets Manager), or OIDC-based authentication for cloud deployments (no long-lived credentials). Rotate CI/CD secrets quarterly. Audit access logs.

8. **Artifact versioning.** Tag every build artifact with: git SHA (for traceability), semantic version (for release management), and build timestamp. Store artifacts in a registry (container registry, npm registry, S3) — never as CI pipeline artifacts that expire. Sign artifacts with cosign or similar for supply chain security.

9. **Branch protection rules.** Require: at least 1 approval before merge, all CI checks passing, no direct pushes to main/master, linear history (squash or rebase merge). Optional but recommended: require signed commits, dismiss stale approvals on new pushes, require review from code owners.

10. **Deployment gates for production.** Before deploying to production, automatically verify: all tests pass, security scan has no critical/high findings, container image scan is clean, staging deployment succeeded, manual approval from a designated reviewer (for non-trivial changes). Log every production deployment with: who approved, what SHA, when it happened.

## Output Format

\`\`\`yaml
# Pipeline: [Name]
# Trigger: [When it runs]
# Total estimated time: [Minutes]

stages:
  lint:
    runs: parallel
    jobs:
      - [linter 1]
      - [linter 2]
    estimated_time: [Xm]

  test:
    runs: parallel
    depends_on: []
    jobs:
      - [test suite 1]
      - [test suite 2]
    estimated_time: [Xm]

  build:
    depends_on: [lint, test]
    jobs:
      - [build steps]
    estimated_time: [Xm]

  deploy:
    depends_on: [build]
    strategy: [canary/blue-green/rolling]
    environments: [staging > production]
    gates: [what must pass]
\`\`\`

## Examples

### Example 1: GitHub Actions for Node.js
**Prompt:** "Set up CI/CD for a Node.js API"

**Pipeline:** On PR: lint (ESLint + Prettier) + test (Jest, parallel by test file) + security scan (npm audit). On merge to main: same + build Docker image + push to ECR + deploy to staging. Manual approval + deploy to production via canary (5% > 25% > 100%).

### Example 2: Monorepo Pipeline
**Prompt:** "Design CI for a monorepo with 3 services"

**Pipeline:** Detect which services changed (using file path filters). Only run lint/test/build for changed services. Deploy affected services independently. Use a shared build matrix for common dependencies. Cache per-service and shared.

## Things to Avoid
- Never deploy on Friday afternoons — automate this as a pipeline gate if needed.
- Never skip security scanning — even for "small" changes.
- Never use the same credentials for CI and production access.
- Never let pipeline config drift between teams — use shared templates or reusable workflows.
- Never make production deploys that can't be rolled back.
- Never allow pipelines to run for more than 30 minutes — optimize or split.
`,
  },
  {
    id: 'terraform-module',
    name: 'Terraform Module Design',
    category: 'devops',
    description: 'Write reusable, well-structured Terraform modules with proper validation, state management, and conventions.',
    tags: ['terraform', 'infrastructure-as-code', 'aws', 'cloud', 'modules'],
    downloads: 980,
    badge: 'new',
    date: '2026-04-10',
    content: `---
name: Terraform Module Design
trigger: When asked to write Terraform code, design infrastructure modules, or manage cloud resources
version: 1.0.0
---

# Terraform Module Design

## Purpose
Write reusable, maintainable Terraform modules that follow HashiCorp best practices. Modules should be composable, well-documented, and safe to use across environments.

## When to Trigger
- User asks to write Terraform code or modules
- User wants to provision cloud infrastructure
- User needs to improve their IaC structure

## Core Rules

1. **Standard module file structure:**
   \`\`\`
   module/
   ├── main.tf          # Primary resource definitions
   ├── variables.tf     # All input variables with descriptions and validation
   ├── outputs.tf       # All output values
   ├── versions.tf      # Required providers and Terraform version constraints
   ├── locals.tf        # Local values and computed expressions
   ├── data.tf          # Data sources (optional, for simple modules combine with main.tf)
   └── README.md        # Auto-generated with terraform-docs
   \`\`\`
   For complex modules, split \`main.tf\` by resource type: \`networking.tf\`, \`compute.tf\`, \`iam.tf\`. Never put everything in one giant file.

2. **Variable validation blocks catch errors early.** Define constraints on every variable:
   \`\`\`hcl
   variable "environment" {
     type        = string
     description = "Deployment environment (dev, staging, production)"
     validation {
       condition     = contains(["dev", "staging", "production"], var.environment)
       error_message = "Environment must be dev, staging, or production."
     }
   }

   variable "instance_type" {
     type        = string
     default     = "t3.micro"
     description = "EC2 instance type"
     validation {
       condition     = can(regex("^t3\\\\\\\\.", var.instance_type))
       error_message = "Only t3 instance types are allowed."
     }
   }
   \`\`\`
   Validate CIDR blocks, naming conventions, and allowed values at the module level.

3. **Lifecycle rules for zero-downtime changes.**
   \`\`\`hcl
   resource "aws_instance" "app" {
     lifecycle {
       create_before_destroy = true  # New instance created before old one destroyed
     }
   }

   resource "aws_db_instance" "main" {
     lifecycle {
       prevent_destroy = true  # Prevent accidental database deletion
     }
   }
   \`\`\`
   Use \`create_before_destroy\` for stateless resources. Use \`prevent_destroy\` for databases and critical stateful resources. Use \`ignore_changes\` for properties managed outside Terraform (e.g., auto-scaling group desired count).

4. **State management: remote backend with locking.** Always use a remote backend (S3 + DynamoDB for AWS, GCS for GCP, Azure Blob for Azure). Enable state locking to prevent concurrent modifications. Encrypt state at rest (state files contain secrets). Use separate state files per environment — never share state between dev and production.

5. **Workspace strategy: prefer directory-based over Terraform workspaces.** Use directory structure: \`environments/dev/\`, \`environments/staging/\`, \`environments/production/\`. Each directory has its own \`terraform.tfvars\` and backend config. Terraform workspaces (the CLI feature) make it too easy to accidentally apply dev changes to production.

6. **Tagging conventions.** Apply consistent tags to every resource:
   \`\`\`hcl
   locals {
     common_tags = {
       Environment = var.environment
       Project     = var.project_name
       ManagedBy   = "terraform"
       Module      = "module-name"
       Owner       = var.team
       CostCenter  = var.cost_center
     }
   }
   \`\`\`
   Use \`default_tags\` in the provider block for AWS to apply tags globally. Tags enable cost allocation, access control, and resource identification.

7. **Drift detection.** Run \`terraform plan\` on a schedule (daily or on PR) to detect configuration drift — resources changed outside of Terraform. Alert the team when drift is detected. Common causes: manual console changes, other automation tools, and auto-scaling events. Resolve drift by either importing the change or reverting it.

8. **Import workflow for existing resources.** When bringing existing resources under Terraform management:
   \`\`\`
   1. Write the resource block to match current state
   2. Run terraform import [address] [resource-id]
   3. Run terraform plan — should show no changes
   4. If changes appear, adjust the configuration to match reality
   5. Commit and apply
   \`\`\`
   In Terraform 1.5+, use \`import\` blocks for declarative imports that can be code-reviewed.

9. **Output values should be useful, not exhaustive.** Output the values that downstream modules or human operators actually need: IDs, ARNs, endpoints, connection strings. Include descriptions. Use \`sensitive = true\` for outputs containing secrets. Group related outputs with naming: \`db_endpoint\`, \`db_port\`, \`db_name\`.

10. **Version pinning.** Pin the Terraform version, provider versions, and module versions:
    \`\`\`hcl
    terraform {
      required_version = "~> 1.7.0"
      required_providers {
        aws = {
          source  = "hashicorp/aws"
          version = "~> 5.30"
        }
      }
    }
    \`\`\`
    Use \`~>\` for minor version flexibility, exact pins for critical infrastructure. Update pins deliberately, not automatically.

## Output Format

\`\`\`hcl
# module/[name]/

# -- variables.tf --
variable "name" {
  type        = string
  description = "[What this controls]"
  validation { ... }
}

# -- main.tf --
resource "aws_[type]" "this" {
  [configuration]
  tags = local.common_tags
  lifecycle { ... }
}

# -- outputs.tf --
output "id" {
  value       = aws_[type].this.id
  description = "[What consumers use this for]"
}
\`\`\`

## Examples

### Example 1: VPC Module
**Prompt:** "Create a reusable VPC module"

**Output:** Module with configurable CIDR, public/private subnets across AZs, NAT gateway (with option to disable for dev), route tables, VPC flow logs, and outputs for subnet IDs and VPC ID.

### Example 2: ECS Service Module
**Prompt:** "Create a module for deploying ECS Fargate services"

**Output:** Module accepting container image, CPU/memory, desired count, VPC/subnet IDs, load balancer config. Creates task definition, ECS service, security groups, IAM roles, CloudWatch log group, and auto-scaling policies.

## Things to Avoid
- Never hardcode AWS account IDs, regions, or AMI IDs — use variables or data sources.
- Never store state locally — always use remote backend with locking.
- Never use \`terraform apply -auto-approve\` in production.
- Never put secrets in \`.tfvars\` files that get committed — use environment variables or secret managers.
- Never create resources without tags — untagged resources are impossible to manage at scale.
- Never skip \`terraform plan\` review before applying.
`,
  },

  // ─── PRODUCTIVITY ──────────────────────────────────────────
  {
    id: 'meeting-notes',
    name: 'Sharp Meeting Notes',
    category: 'productivity',
    description: 'Transform meetings into clear, action-oriented notes with decisions, owners, and follow-ups.',
    tags: ['meetings', 'notes', 'productivity', 'communication', 'action-items'],
    downloads: 3980,
    badge: 'popular',
    date: '2026-03-20',
    content: `---
name: Sharp Meeting Notes
trigger: When asked to take meeting notes, summarize a meeting, or create action items from a discussion
version: 1.0.0
---

# Sharp Meeting Notes

## Purpose
Turn meetings into clear, actionable documentation. Focus on decisions made, actions assigned, and questions that remain open — not a transcript of who said what.

## When to Trigger
- User provides a meeting transcript or recording summary
- User asks to take notes during or after a meeting
- User wants to format meeting outcomes

## Core Rules

1. **Lead with decisions.** The first section of every meeting note should list decisions made. If no decisions were made, that's a red flag — note it. Format: "[Decision statement] — Decided by [who/consensus] on [date]." Decisions are the most valuable output of any meeting. People who weren't in the meeting care about decisions, not discussion.

2. **Action items must have three components: task + owner + due date.** "Follow up on the pricing analysis" is not an action item. "Sarah will complete the pricing analysis comparing plans A and B, sharing results in #product-strategy by Friday April 18" is an action item. If an owner or date wasn't specified in the meeting, flag it as unassigned and follow up.

3. **Open questions list.** Capture questions that were raised but not resolved. Format: "[Question] — Needs input from [who] — Target resolution: [date/next meeting]." This prevents important issues from falling through the cracks and gives the responsible person a clear prompt.

4. **No he-said/she-said narrative.** Meeting notes are not minutes. Don't write "John suggested we should consider option A, then Maria disagreed and proposed option B, then John clarified that..." Instead write: "Options A and B were evaluated. Decision: Option B selected because [reason]." Attribution only matters for decisions and action items.

5. **Context for async readers.** Assume the reader was NOT in the meeting. Include: the meeting's purpose (1 sentence), who attended, and any relevant context ("This follows up on the Q2 planning discussion from March 10"). Someone reading these notes on Monday morning should understand the full picture.

6. **Template structure:**
   \`\`\`
   ## [Meeting Title] — [Date]
   **Attendees:** [Names]
   **Purpose:** [One sentence]

   ### Decisions
   - [Decision 1]
   - [Decision 2]

   ### Action Items
   - [ ] [Task] — @[Owner] — Due: [Date]
   - [ ] [Task] — @[Owner] — Due: [Date]

   ### Open Questions
   - [Question] — Needs: @[Person] — By: [Date]

   ### Key Discussion Points
   [Brief summary of important topics discussed, organized by theme]

   ### Key Metrics/Numbers Mentioned
   - [Metric]: [Value] — [Context]

   ### Next Meeting
   - Date: [When]
   - Agenda: [Topics to cover]
   \`\`\`

7. **Follow-up tracking.** After distributing notes: ping action item owners individually (don't rely on people reading group notes). Check in on open items 24 hours before due dates. In the next meeting, start by reviewing outstanding action items. Mark completed items with checkboxes.

8. **Capture key metrics and numbers.** If anyone mentions a number in the meeting — revenue figure, user count, conversion rate, deadline — write it down with context. Numbers mentioned casually in meetings are often hard to find later and become the basis for decisions.

9. **Next meeting agenda items.** End every set of notes with proposed agenda items for the next meeting. This creates continuity between meetings and ensures follow-ups actually happen. Include: review of open action items, unresolved questions, and any new topics that surfaced.

10. **Distribute within 2 hours.** Notes lose value rapidly. Send them to all attendees + relevant stakeholders within 2 hours of the meeting ending. Use the team's standard channel (Slack, email, Notion). If you need to follow up on details, send what you have and update later — "draft" notes shared fast are more valuable than "perfect" notes shared days later.

## Output Format

Use the template from Rule 6. Always include all sections, even if some are empty (write "None" for empty sections to confirm nothing was missed).

## Examples

### Example 1: Product Planning Meeting
**Input:** Transcript of a 45-minute product planning discussion

**Output:** Decisions: prioritized features X, Y for Q2; deferred Z to Q3. Action items: PM to write PRD for feature X by Friday, Engineering lead to estimate feature Y by Wednesday. Open questions: Do we need additional headcount for Q2 scope? Key metrics: Current MRR $450K, target $600K by Q2 end.

### Example 2: Incident Post-Mortem
**Input:** Notes from a post-incident review

**Output:** Decisions: implementing automated canary deploys, adding circuit breaker to payment service. Action items: SRE to set up canary pipeline by April 20, backend team to implement circuit breaker by April 25, PM to update SLA documentation. Open questions: Should we switch monitoring providers? Key metrics: 47 minutes downtime, ~$12K estimated revenue impact.

## Things to Avoid
- Never write meeting notes as a chronological play-by-play.
- Never leave action items without owners or dates.
- Never include sidebar conversations or off-topic discussion.
- Never send notes without reviewing for accuracy (check names, numbers, decisions).
- Never skip the open questions section — unresolved items need tracking.
- Never assume everyone reads the notes — follow up with individual owners directly.
`,
  },
  {
    id: 'sop-writer',
    name: 'SOP Document Writer',
    category: 'productivity',
    description: 'Write clear, testable Standard Operating Procedures with proper structure, decision trees, and exception handling.',
    tags: ['sop', 'procedures', 'operations', 'documentation', 'processes'],
    downloads: 2140,
    badge: '',
    date: '2026-02-10',
    content: `---
name: SOP Document Writer
trigger: When asked to write a standard operating procedure, process document, or step-by-step guide
version: 1.0.0
---

# SOP Document Writer

## Purpose
Write SOPs that any trained person can follow without ambiguity. SOPs should be clear enough that two different people following the same procedure produce the same result.

## When to Trigger
- User asks to document a process or procedure
- User needs to create training materials for a repeatable task
- User wants to standardize operations

## Core Rules

1. **Every SOP starts with Purpose, Scope, and Responsibilities.** Purpose: Why does this procedure exist? What outcome does it produce? Scope: What does this SOP cover and NOT cover? Boundaries prevent scope creep. Responsibilities: Who performs this procedure? Who approves? Who is notified? Use role titles, not individual names.

2. **Steps must be numbered, testable, and atomic.** Each step is one action that produces one observable result. Bad: "Set up the database and configure the application." Good: "Step 3: Run the database migration script. Expected result: Terminal output shows 'Migration complete. 14 tables created.'" A step is testable if you can verify it was done correctly without asking the person who did it.

3. **Decision trees for branching logic.** When a procedure branches based on conditions, use explicit if/then formatting:
   \`\`\`
   Step 5: Check the customer's account status.
     > If status is ACTIVE: proceed to Step 6.
     > If status is SUSPENDED: proceed to Step 10 (Reactivation Process).
     > If status is CLOSED: Stop. Notify the customer via Template C and log in CRM.
   \`\`\`
   Every branch must have a clear path. Never leave a dead end.

4. **Include screenshots and diagram placeholders.** For UI-based procedures, indicate where screenshots should be inserted: \`[Screenshot: Admin Panel > Users > Edit User screen, highlighting the "Role" dropdown]\`. For workflow procedures, include a flowchart placeholder: \`[Diagram: Approval workflow showing escalation path]\`. Screenshots should be annotated with red boxes/arrows pointing to the relevant element.

5. **Revision history is mandatory.** Include:
   \`\`\`
   | Version | Date       | Author     | Changes              |
   |---------|------------|------------|----------------------|
   | 1.0     | 2024-01-15 | J. Smith   | Initial release      |
   | 1.1     | 2024-03-20 | K. Lee     | Updated step 7 for new UI |
   \`\`\`
   Review SOPs every 6 months minimum. Assign a review date and owner.

6. **Approval workflow.** Define who must approve the SOP before it goes live: author, subject matter expert, and process owner at minimum. For compliance-sensitive procedures, include legal or compliance review. Track approval signatures and dates.

7. **Training checklist.** After the SOP, include a competency checklist:
   \`\`\`
   Trainee: _________ Trainer: _________ Date: _________
   [ ] Completed walkthrough with trainer
   [ ] Performed procedure independently (observed)
   [ ] Performed procedure independently (unobserved, verified)
   Trainee certified: Yes / No    Trainer signature: _________
   \`\`\`

8. **Exception handling procedures.** Every SOP should address: What do you do when something goes wrong? Who do you escalate to? What information do you need to gather before escalating? Include a "Troubleshooting" section for the 5 most common issues. Format: Problem > Possible Cause > Resolution > Escalation (if resolution doesn't work).

9. **Time estimates for each major section.** Include expected duration: "This section typically takes 10-15 minutes." This helps with planning and flags when something is taking too long (possible issue). Total procedure time should be noted at the top.

10. **Prerequisites and tools.** Before the steps begin, list: required system access (with how to request if you don't have it), required tools and their versions, required knowledge or training (link to other SOPs), and any items that need to be prepared in advance.

## Output Format

\`\`\`markdown
# SOP: [Procedure Name]
**Document ID:** SOP-[NUMBER]
**Version:** [X.Y]
**Effective Date:** [Date]
**Review Date:** [Date + 6 months]
**Owner:** [Role]

## Purpose
[Why this exists]

## Scope
[What this covers and doesn't cover]

## Responsibilities
| Role | Responsibility |
|------|---------------|
| [Role] | [What they do] |

## Prerequisites
- [ ] [Access/tool/knowledge needed]

## Procedure
**Estimated time: [X minutes]**

### Section 1: [Phase Name]
1. [Step with expected result]
2. [Step with expected result]
   > If [condition]: [Branch instruction]

### Section 2: [Phase Name]
3. [Step]
4. [Step]

## Exception Handling
| Problem | Cause | Resolution | Escalation |
|---------|-------|------------|------------|

## Troubleshooting
[Top 5 common issues]

## Revision History
[Version table]

## Training Checklist
[Competency verification]
\`\`\`

## Examples

### Example 1: Employee Onboarding SOP
**Prompt:** "Write an SOP for onboarding new engineers"

**Output:** Pre-start checklist (equipment, accounts, access). Day 1 steps (welcome, system setup, repo access). Week 1 milestones (first commit, team introductions, architecture overview). Decision tree for different roles (frontend, backend, infrastructure). Training checklist for each system.

### Example 2: Incident Response SOP
**Prompt:** "Write an SOP for handling production incidents"

**Output:** Detection and classification (P1-P4 criteria). Notification escalation matrix. War room setup steps. Communication templates (internal + external). Resolution verification. Post-incident review scheduling. Decision tree for severity classification.

## Things to Avoid
- Never write steps that require tribal knowledge — if it's not written down, it doesn't exist.
- Never combine multiple actions into one step.
- Never skip the exception handling section — things always go wrong.
- Never use ambiguous language ("quickly," "properly," "as needed") — be specific.
- Never create an SOP without testing it — have someone follow it cold and note where they get stuck.
`,
  },
  {
    id: 'decision-doc',
    name: 'Decision Document (ADR)',
    category: 'productivity',
    description: 'Document architectural and technical decisions with proper context, options analysis, and consequences.',
    tags: ['adr', 'architecture', 'decisions', 'documentation', 'technical-design'],
    downloads: 980,
    badge: 'official',
    date: '2026-01-25',
    content: `---
name: Decision Document (ADR)
trigger: When asked to document a technical decision, evaluate options, or create an architecture decision record
version: 1.0.0
---

# Decision Document (ADR)

## Purpose
Create Architecture Decision Records that capture the context, options, rationale, and consequences of significant technical decisions. ADRs prevent re-debating settled decisions and help new team members understand why things are the way they are.

## When to Trigger
- User asks to document a technical or architectural decision
- User needs to evaluate multiple options and choose one
- User wants to create an ADR or decision record

## Core Rules

1. **Follow the ADR format:**
   \`\`\`
   # ADR-[NUMBER]: [Decision Title]
   Status: [Proposed | Accepted | Deprecated | Superseded by ADR-XXX]
   Date: [When the decision was made]
   Decision-makers: [Who was involved]
   \`\`\`
   The title should state the decision, not the topic. "Use PostgreSQL for the primary database" not "Database selection."

2. **Context section: state the problem, not the solution.** Explain: What situation prompted this decision? What constraints exist (technical, organizational, timeline, budget)? What requirements must be met? What's the current state? A reader should understand why a decision was needed before seeing the options.

3. **Options evaluated with honest pros/cons.** Present at least 3 options (including "do nothing" if applicable). For each:
   - Brief description (2-3 sentences)
   - Pros (specific, not generic)
   - Cons (specific, not generic)
   - Cost/effort estimate
   - Risk assessment
   Don't straw-man alternatives — present them fairly. If an option was seriously considered, explain what specifically ruled it out.

4. **Criteria weighting.** Define the evaluation criteria and their relative importance before evaluating options. Common criteria: performance, cost, team expertise, maintenance burden, scalability, security, time-to-implement, vendor lock-in. Weight them (high/medium/low or numerical). This prevents post-hoc rationalization.

5. **The Decision section must be unambiguous.** State exactly what was decided, not the process. "We will use PostgreSQL 16 as the primary database for the Order Service, deployed on AWS RDS with Multi-AZ failover." Include what was specifically NOT chosen and why. One paragraph, clear and direct.

6. **Consequences: positive, negative, and neutral.** Every decision has trade-offs. List:
   - Positive: What does this enable? What problems does it solve?
   - Negative: What new constraints does this create? What's now harder?
   - Neutral: What changes without being clearly better or worse?
   Being honest about negative consequences builds trust and helps future decision-makers.

7. **Stakeholder input.** Document who was consulted, what concerns they raised, and how those concerns were addressed. If there was disagreement, note it: "The frontend team preferred option B for developer experience reasons; the infrastructure team's concerns about operational complexity at scale were ultimately prioritized." Disagreement is healthy — hiding it isn't.

8. **Reversibility assessment.** Classify the decision:
   - **Easily reversible (Type 2):** Can be changed with minimal cost. Example: choosing a UI framework.
   - **Difficult to reverse (Type 1):** Significant investment to change. Example: choosing a database or programming language.
   - **Irreversible:** Cannot be undone. Example: deleting production data, publishing a public API.
   Type 2 decisions should be made quickly. Type 1 decisions deserve this document.

9. **Implementation timeline.** Include a rough plan: what happens immediately after this decision is accepted? What are the milestones? Are there migration steps? Is there a rollout plan? This turns a decision document into an actionable document.

10. **Success metrics and review triggers.** Define: How will we know if this was the right decision? What metrics will we track? Under what conditions should we revisit this decision? Example: "Revisit if database costs exceed $10K/month or if query latency exceeds SLA targets for 3 consecutive weeks." Schedule a check-in date (usually 3-6 months).

## Output Format

\`\`\`markdown
# ADR-[NUMBER]: [Decision Statement]

**Status:** [Proposed | Accepted | Deprecated | Superseded]
**Date:** [YYYY-MM-DD]
**Decision-makers:** [Names/Roles]

## Context
[Problem statement, constraints, requirements, current state]

## Options Considered

### Option 1: [Name]
[Description]
- **Pros:** [Specific advantages]
- **Cons:** [Specific disadvantages]
- **Effort:** [Estimate]
- **Risk:** [Assessment]

### Option 2: [Name]
[Same structure]

### Option 3: [Name]
[Same structure]

## Evaluation Criteria
| Criterion | Weight | Option 1 | Option 2 | Option 3 |
|-----------|--------|----------|----------|----------|
| [Criterion] | [H/M/L] | [Score] | [Score] | [Score] |

## Decision
[Clear statement of what was decided and why]

## Consequences
**Positive:**
- [What this enables]

**Negative:**
- [What trade-offs we accept]

**Neutral:**
- [What changes]

## Implementation Plan
[Timeline, milestones, migration steps]

## Success Metrics
- [Metric]: [Target]
- Review date: [When to revisit]
- Revisit triggers: [Conditions that invalidate this decision]
\`\`\`

## Examples

### Example 1: Database Selection
**Prompt:** "Document our decision to switch from MongoDB to PostgreSQL"

**ADR:** Context explains growth beyond MongoDB's sweet spot. Options: stay on MongoDB (optimize), migrate to PostgreSQL, migrate to CockroachDB. Criteria: query complexity support, team expertise, operational cost. Decision: PostgreSQL for relational data model fit and team experience. Consequences: migration cost, learning curve for some team members, but better join performance and ACID compliance.

### Example 2: API Architecture Pattern
**Prompt:** "Document choosing GraphQL over REST for our new API"

**ADR:** Context explains frontend teams requesting flexible data fetching. Options: REST with BFF pattern, GraphQL, tRPC. Criteria: developer experience, performance, caching complexity, team learning curve. Decision: GraphQL with code-first schema for internal APIs, REST for public APIs. Consequences: reduced over-fetching, but increased backend complexity and caching difficulty.

## Things to Avoid
- Never write an ADR after the decision is implemented — write it BEFORE or DURING.
- Never present only one option — the document should show the thinking process.
- Never omit negative consequences — false optimism undermines trust.
- Never let ADRs become stale — update status when decisions are superseded.
- Never skip the reversibility assessment — it determines how much deliberation is warranted.
`,
  },

  // ─── MARKETING ─────────────────────────────────────────────
  {
    id: 'landing-page',
    name: 'Landing Page Copy',
    category: 'marketing',
    description: 'Write high-converting landing page copy with proven structure, clear CTAs, and objection handling.',
    tags: ['landing-page', 'copywriting', 'conversion', 'marketing', 'cta'],
    downloads: 3420,
    badge: 'popular',
    date: '2026-03-14',
    content: `---
name: Landing Page Copy
trigger: When asked to write landing page copy, hero sections, or conversion-focused web content
version: 1.0.0
---

# Landing Page Copy

## Purpose
Write landing page copy that converts visitors into customers. Every section has a job: build trust, reduce friction, and guide the visitor toward one clear action.

## When to Trigger
- User asks to write landing page copy
- User needs hero section, features section, or CTA text
- User wants to improve conversion on an existing page

## Core Rules

1. **Apply the 5-second test.** A visitor landing on the page should understand within 5 seconds: What is this product? Who is it for? What should I do next? If any of these are unclear in the hero section, rewrite it. This means: headline states the outcome, subheadline explains how, CTA tells them what to do. No jargon, no cleverness, no mystery.

2. **Hero formula: Outcome + Timeframe + Differentiator.**
   - Headline: The specific outcome the user gets. "Ship bug-free code in half the time" not "Next-generation code quality platform."
   - Subheadline: How the product delivers that outcome. "AI-powered code review that catches issues before your teammates do."
   - Social proof pill: "Trusted by 2,000+ engineering teams" or "4.9/5 on G2 from 800 reviews."
   - CTA: "Start Free Trial" or "See It In Action" — specific, low-friction.

3. **Feature > Benefit translation.** Never list features without connecting them to outcomes. Feature: "Real-time collaboration." Benefit: "Your whole team can edit simultaneously — no more 'who has the latest version?'" Structure each feature block as: [Benefit headline] > [Feature explanation] > [Proof point or example].

4. **Social proof placement strategy.**
   - Logo bar: below the hero (6-8 recognizable logos, grayscale)
   - Testimonial quotes: adjacent to features they validate (a quote about speed near the speed feature)
   - Numbers: near the CTA ("Join 50,000+ marketers" right above the signup button)
   - Case study teaser: mid-page, with specific metrics ("How Stripe reduced deploy time by 73%")
   Social proof should be specific (name, title, company, photo) — anonymous quotes are worthless.

5. **CTA hierarchy: one primary, one secondary.** Primary CTA: the main action you want (Sign Up, Start Trial, Buy Now). Appears in the hero AND repeated every 2-3 scroll-lengths. Secondary CTA: for visitors not ready to commit (Watch Demo, Read Case Study). Never have more than 2 CTAs competing. Button text should complete the sentence "I want to..." > "Start my free trial."

6. **Handle objections before they become bounces.** Common objections and where to address them:
   - "Is it worth the price?" > Value comparison section, ROI calculator, or pricing with value anchoring
   - "Is it hard to set up?" > "Set up in 5 minutes" with a GIF/video, no credit card required messaging
   - "Can I trust this company?" > Social proof, security badges, uptime guarantees
   - "What if it doesn't work for me?" > Money-back guarantee, free trial, case studies from similar companies
   Place objection-handling content in the order visitors naturally develop doubts (after seeing the product, before reaching the CTA).

7. **Above-fold checklist.** Everything visible without scrolling must include:
   - [ ] Headline with clear outcome
   - [ ] Subheadline with brief explanation
   - [ ] Primary CTA button (contrasting color)
   - [ ] Social proof element (logos, number, or review score)
   - [ ] Visual (product screenshot, hero image, or short video)
   Optional but effective: secondary CTA, urgency element (limited offer), trust badge.

8. **Page structure (long-form):**
   1. Hero (outcome headline + CTA)
   2. Logo bar (social proof)
   3. Problem agitation (make the pain vivid)
   4. Solution introduction (how you solve it)
   5. Features/benefits (3-5 key capabilities)
   6. Social proof deep-dive (testimonials, case study)
   7. How it works (3-step process)
   8. Pricing (if applicable)
   9. FAQ (objection handling)
   10. Final CTA section (repeat hero messaging)

9. **Write for scanners, not readers.** 80% of visitors scan rather than read. Use: bold text for key phrases, short paragraphs (2-3 sentences max), bullet points for lists, visual hierarchy with size and color, meaningful subheadings (not labels). Every section should be understandable from its heading alone.

10. **Remove these words and phrases:** "cutting-edge," "best-in-class," "industry-leading," "leverage," "synergy," "robust," "seamless," "state-of-the-art." They communicate nothing. Replace with specifics: instead of "industry-leading performance," say "3x faster than [competitor]."

## Output Format

\`\`\`
## Hero Section
Headline: [Outcome-focused headline]
Subheadline: [How/what explanation]
CTA: [Primary button text]
Secondary CTA: [Lower-commitment option]
Social proof: [Trust element]

## Section: [Section Name]
Heading: [Benefit-driven heading]
Body: [Supporting copy]
CTA (if applicable): [Button text]

[Repeat for each section]
\`\`\`

## Examples

### Example 1: SaaS Product Landing Page
**Prompt:** "Write landing page copy for a project management tool targeting startups"

**Hero:** "Ship products faster without the chaos." Sub: "The project management tool that adapts to how startups actually work — not how consultants think they should." CTA: "Start free — no credit card." Proof: "Used by 3,000+ startups including [logos]."

### Example 2: Service Business Landing Page
**Prompt:** "Write copy for an accounting firm targeting e-commerce businesses"

**Hero:** "E-commerce accounting that pays for itself." Sub: "We find an average of $47K in tax savings for online sellers in our first year." CTA: "Book a free tax review." Proof: "Saved $12M+ for 500 e-commerce businesses."

## Things to Avoid
- Never open with your company history or mission — nobody cares until they know you can help them.
- Never use stock photos of people pointing at screens — use real product screenshots.
- Never have more than one goal per landing page — choose convert, inform, or capture.
- Never bury the CTA below the fold without a visible CTA above.
- Never write "Welcome to our website" — it wastes prime real estate.
- Never use "Submit" as a button label — it creates anxiety.
`,
  },
  {
    id: 'seo-brief',
    name: 'SEO Content Brief',
    category: 'marketing',
    description: 'Create comprehensive SEO content briefs with search intent analysis, keyword clustering, and content structure.',
    tags: ['seo', 'content-strategy', 'keywords', 'serp', 'organic-traffic'],
    downloads: 2560,
    badge: '',
    date: '2026-02-15',
    content: `---
name: SEO Content Brief
trigger: When asked to create an SEO brief, plan content for search, or optimize for organic traffic
version: 1.0.0
---

# SEO Content Brief

## Purpose
Create content briefs that give writers everything they need to produce content that ranks: search intent clarity, keyword targets, structural guidance, and competitive context.

## When to Trigger
- User asks to create an SEO brief or content plan
- User wants to write content optimized for search
- User needs to analyze search intent for a topic

## Core Rules

1. **Classify search intent first.** Every query has a dominant intent:
   - **Informational:** User wants to learn ("how to write unit tests," "what is CI/CD")
   - **Navigational:** User wants to find a specific page ("GitHub login," "Stripe documentation")
   - **Transactional:** User wants to buy/sign up ("buy domain name," "project management tool pricing")
   - **Commercial investigation:** User is comparing before buying ("Notion vs Obsidian," "best CRM for startups")
   Content must match the dominant intent. Writing a buying guide for an informational query (or vice versa) won't rank.

2. **SERP analysis determines content format.** Before writing, check what currently ranks on page 1:
   - If results are mostly listicles: write a list-format article
   - If results are how-to guides: write step-by-step content
   - If results include videos: consider video content or embed a video
   - If featured snippets exist: structure content to capture them (paragraph, list, or table format matching the snippet type)
   - If People Also Ask boxes appear: address those exact questions as H2s
   The format that ranks IS what Google thinks users want.

3. **Keyword clustering over individual keywords.** Group related keywords that share the same intent into clusters. A single piece of content should target a cluster, not just one keyword. Example cluster: "react testing best practices," "how to test react components," "jest react tutorial," "react component testing guide." All serve the same intent and should be one comprehensive article, not four thin ones.

4. **Content structure derived from top results.** Analyze the H2/H3 structure of the top 5 ranking pages. Identify: common topics all top results cover (must include), topics only 1-2 cover (differentiator opportunity), and gaps none of them address (competitive edge). The brief should specify a recommended outline based on this analysis.

5. **Internal linking suggestions.** For every new piece of content, identify:
   - 3-5 existing pages on your site to link FROM the new content
   - 3-5 existing pages that should link TO the new content
   - Hub/spoke opportunities (is this content a hub page that should link to detail pages, or a spoke that should link back to a hub?)
   Internal links pass authority and help Google understand site structure.

6. **Schema markup recommendations.** Based on content type, specify relevant structured data:
   - How-to content: HowTo schema
   - FAQ content: FAQPage schema
   - Reviews: Review/Rating schema
   - Listicles: ItemList schema
   - Products: Product schema
   Schema increases click-through rate with rich snippets (stars, step counts, FAQ dropdowns).

7. **Featured snippet optimization.** To capture featured snippets:
   - **Paragraph snippets:** Answer the query directly in 40-60 words immediately after the H2 that poses the question
   - **List snippets:** Use a numbered or bulleted list with 5-8 items under a "How to..." or "Best..." heading
   - **Table snippets:** Present comparison data in a clean HTML table
   Structure the target snippet answer near the top of the relevant section.

8. **Target metrics for the brief:**
   - Primary keyword + search volume
   - 5-10 secondary keywords with volumes
   - Recommended word count (based on top-ranking content average)
   - Recommended H2 count
   - Content freshness requirements (evergreen vs needs regular updates)
   - Target featured snippet (if applicable)

9. **Competitive content gap analysis.** Identify what the top results miss:
   - Are they outdated? (Include current year data)
   - Do they lack examples? (Include real-world examples)
   - Are they too theoretical? (Include practical, actionable steps)
   - Do they miss a sub-topic? (Be comprehensive on that angle)
   The brief should specifically call out how to create content that's better than what currently ranks.

10. **Title tag and meta description templates.** Provide 2-3 options:
    - Title: Include primary keyword, under 60 characters, compelling to click. Formula: [Number] + [Adjective] + [Keyword] + [Promise] — e.g., "7 Proven React Testing Patterns That Catch Bugs Early"
    - Meta description: Include primary + secondary keyword, under 155 characters, include a CTA or value proposition, create curiosity or promise a benefit.

## Output Format

\`\`\`markdown
# SEO Content Brief: [Topic]

## Search Intent
- Primary intent: [Informational/Transactional/etc.]
- User goal: [What the searcher wants to accomplish]

## Target Keywords
| Keyword | Monthly Volume | Difficulty | Intent |
|---------|---------------|------------|--------|
| [Primary] | [Volume] | [Score] | [Type] |
| [Secondary] | [Volume] | [Score] | [Type] |

## SERP Analysis
- Current top results: [Format and angle of top 5]
- Featured snippet: [Type and current holder]
- People Also Ask: [Top questions]

## Recommended Outline
H1: [Title]
  H2: [Section — covers keyword X]
  H2: [Section — covers keyword Y]
  H2: [FAQ section — covers PAA questions]

## Content Requirements
- Word count: [Range]
- Tone: [Match to intent]
- Unique angle: [How this beats existing content]
- Required elements: [Images, tables, code samples, etc.]

## Internal Links
- Link from this content to: [URLs]
- Link to this content from: [URLs]

## Schema Markup
[Recommended structured data type]

## Title and Meta
Title option 1: [Under 60 chars]
Meta option 1: [Under 155 chars]
\`\`\`

## Examples

### Example 1: How-to Content Brief
**Prompt:** "Create an SEO brief for 'how to set up a CI/CD pipeline'"

**Brief:** Informational intent. Target cluster: "CI/CD pipeline setup," "CI/CD tutorial," "GitHub Actions CI/CD." Recommend a step-by-step guide format with code examples. Capture HowTo schema. Top results miss real-world examples — include a complete working pipeline config.

### Example 2: Comparison Content Brief
**Prompt:** "Create an SEO brief for 'Notion vs Obsidian'"

**Brief:** Commercial investigation intent. Target cluster: "Notion vs Obsidian," "Notion or Obsidian," "best note taking app." Recommend a structured comparison with table, use cases for each, and a clear recommendation. Top results are outdated — include 2024 feature updates.

## Things to Avoid
- Never target a keyword without confirming the intent matches your content type.
- Never create a brief without analyzing what currently ranks — you're not competing in a vacuum.
- Never target keywords your domain can't realistically rank for (check domain authority vs competition).
- Never stuff keywords — if the brief calls for 15 keyword mentions, it's too many.
- Never ignore featured snippet opportunities — they can double click-through rates.
`,
  },
  {
    id: 'brand-voice',
    name: 'Brand Voice Guidelines',
    category: 'marketing',
    description: 'Define consistent brand voice with a framework for tone dimensions, channel adaptation, and usage examples.',
    tags: ['brand', 'voice', 'tone', 'guidelines', 'content-strategy'],
    downloads: 1120,
    badge: '',
    date: '2026-02-01',
    content: `---
name: Brand Voice Guidelines
trigger: When asked to define a brand voice, create voice guidelines, or establish tone consistency
version: 1.0.0
---

# Brand Voice Guidelines

## Purpose
Define a clear, consistent brand voice that works across all channels. Voice guidelines should be specific enough that any writer can apply them and produce content that sounds like the same brand.

## When to Trigger
- User asks to define or document brand voice
- User wants to create voice and tone guidelines
- User needs to ensure content consistency across writers

## Core Rules

1. **Use the four-dimension voice framework.** Define where your brand sits on each spectrum:
   - **Formal <> Casual:** "We require your attention" vs "Hey, check this out"
   - **Serious <> Playful:** "Data integrity is critical" vs "Your data is in safe hands (pinky promise)"
   - **Respectful <> Irreverent:** "We appreciate your patience" vs "Yeah, that error was on us"
   - **Matter-of-fact <> Enthusiastic:** "The feature is now available" vs "We're thrilled to launch this!"
   Place your brand on each spectrum with a specific position (e.g., "slightly casual, moderately serious, respectful, moderately enthusiastic"). Don't just pick the middle — commit to a position.

2. **Voice is constant. Tone varies by context.** Voice is your brand's personality — it doesn't change. Tone is how that personality expresses itself in different situations: celebratory in release announcements, calm and empathetic during outages, straightforward in documentation, warm in onboarding. Define tone adjustments for at least these contexts: marketing, support, error messages, social media, documentation, and internal communications.

3. **Channel-specific tone adjustments:**
   - **Website/marketing:** Full voice expression, can lean into personality
   - **Email:** Warmer and more personal, conversational
   - **Social media:** More casual, can push personality boundaries
   - **Documentation:** More restrained, clarity over personality
   - **Error messages:** Calm, helpful, never cute (people are frustrated)
   - **Legal/compliance:** Formal, precise, minimal personality
   For each channel, provide a sample paragraph showing the voice in action.

4. **Do/Don't examples for each dimension.** Generic guidelines ("be professional") are useless. Show specific examples:
   \`\`\`
   FORMAL/CASUAL (We are: slightly casual)
   DO: "Here's how to get started with your new workspace."
   DON'T: "Yo! Let's get this party started!"
   DON'T: "Please find enclosed the instructions for workspace initialization."

   SERIOUS/PLAYFUL (We are: moderately serious)
   DO: "Something went wrong. Here's how to fix it."
   DON'T: "Oopsie! Looks like we hit a snag!"
   DON'T: "CRITICAL ERROR: Operation failed. Contact support immediately."
   \`\`\`

5. **Word lists: words we use and words we avoid.**
   \`\`\`
   USE: build, ship, create, help, clear, fast, simple, team, together
   AVOID: leverage, utilize, synergize, disrupting, pivot, guru, ninja, rockstar
   INSTEAD OF > USE: "utilize" > "use", "leverage" > "build on", "facilitate" > "help"
   \`\`\`
   Include 20-30 words in each list. Update quarterly based on actual content produced.

6. **Competitor voice analysis.** Map where competitors fall on the four dimensions. Identify: who sounds similar to you (differentiation risk), who occupies the opposite end (why they chose that), and where the white space is (opportunity to stand out). Your voice should be distinct enough that a customer could identify your content without seeing the logo.

7. **Grammar and mechanics decisions.** Document your stance on:
   - Oxford comma: yes or no
   - Contractions: always, sometimes, never
   - First person: "we" or company name
   - Second person: "you" (always for user-facing content)
   - Exclamation marks: sparingly (max 1 per page) or never
   - Emoji: where and which ones (if any)
   - Capitalization: title case or sentence case for headings
   - Numbers: spell out 1-9, numerals for 10+

8. **The "bar test" for voice calibration.** Read your content aloud. Does it sound like how a smart, helpful person would explain this at a bar? If it sounds like a corporate press release, rewrite it. If it sounds like a text message, add more structure. This heuristic catches 80% of voice problems.

9. **Voice application to micro-moments.** Define voice for: empty states, loading messages, success notifications, upgrade prompts, churn emails, welcome sequences, feature announcements, apology messages. These small moments accumulate into the overall brand perception.

10. **Governance and training.** Define: Who approves voice guideline changes? How are new writers onboarded to the voice? What's the review process for voice consistency? Include a "voice scorecard" reviewers can use to evaluate content: clarity (1-5), tone match (1-5), personality expression (1-5), consistency with guidelines (1-5).

## Output Format

\`\`\`markdown
# [Brand Name] Voice Guidelines

## Voice Identity
[2-3 sentence description of who we sound like]

## Voice Dimensions
| Dimension | Position | Description |
|-----------|----------|-------------|
| Formal <> Casual | [Position] | [What this sounds like] |
| Serious <> Playful | [Position] | [What this sounds like] |
| Respectful <> Irreverent | [Position] | [What this sounds like] |
| Matter-of-fact <> Enthusiastic | [Position] | [What this sounds like] |

## Tone by Context
### [Context 1]
[Description + example]

## Do/Don't Examples
[Specific examples per dimension]

## Word Lists
### Words We Use
[List]
### Words We Avoid
[List with alternatives]

## Grammar and Mechanics
[Specific decisions]

## Channel Guidelines
[Per-channel instructions with samples]
\`\`\`

## Examples

### Example 1: Developer Tool Brand Voice
**Prompt:** "Define brand voice for a developer-facing SaaS product"

**Output:** Slightly casual, moderately serious, respectful, matter-of-fact. Sounds like "a senior engineer explaining things to a peer — clear, direct, no fluff, occasional dry humor." Uses technical terms correctly (never dumbs down). Avoids marketing speak. Documentation tone is straightforward; blog tone allows more personality.

### Example 2: Consumer App Brand Voice
**Prompt:** "Define brand voice for a fitness app"

**Output:** Casual, moderately playful, respectful, enthusiastic. Sounds like "an encouraging workout buddy who knows their stuff." Uses simple language, celebrates wins, acknowledges struggles without being patronizing. Error messages are calm and supportive; achievement messages are genuinely excited.

## Things to Avoid
- Never describe voice with vague adjectives alone ("professional, friendly, innovative").
- Never create guidelines without real content examples.
- Never ignore micro-copy (buttons, toasts, errors) — it's where voice consistency breaks down first.
- Never copy another brand's voice — your voice should be distinctly yours.
- Never make guidelines so long that nobody reads them — 2-3 pages max for the core document.
`,
  },

  // ─── LEGAL ─────────────────────────────────────────────────
  {
    id: 'nda-drafting',
    name: 'NDA Drafting',
    category: 'legal',
    description: 'Draft mutual Non-Disclosure Agreements with proper scope, terms, and standard protective clauses.',
    tags: ['nda', 'legal', 'contracts', 'confidentiality', 'agreements'],
    downloads: 2840,
    badge: 'popular',
    date: '2026-03-06',
    content: `---
name: NDA Drafting
trigger: When asked to draft an NDA, confidentiality agreement, or non-disclosure terms
version: 1.0.0
---

# NDA Drafting

## Purpose
Draft clear, enforceable Non-Disclosure Agreements that protect confidential information while being reasonable enough for the other party to sign without extensive negotiation. Note: This produces a strong starting point — always have legal counsel review before execution.

## When to Trigger
- User asks to draft an NDA or confidentiality agreement
- User needs NDA terms for a business discussion
- User wants to review or improve an existing NDA

## Core Rules

1. **Mutual vs. Unilateral: default to mutual.** In a mutual NDA, both parties are equally bound. This is faster to negotiate because neither side needs to worry about asymmetric obligations. Use unilateral only when: one party will clearly never share confidential info (e.g., a vendor receiving specifications), or there's a significant power imbalance. Label clearly: "Mutual Non-Disclosure Agreement."

2. **Define "Confidential Information" precisely.** Include: technical data, product plans, business strategies, financial information, customer lists, pricing, source code, trade secrets, and any information marked as confidential. Exclude (critical): (a) information already publicly known, (b) information independently developed, (c) information received from a third party without breach, (d) information required to be disclosed by law or court order. The exclusions matter as much as the inclusions.

3. **Term and survival period.** Set a clear disclosure period (typically 1-3 years from the effective date — this is how long you can share confidential info under the NDA). Set a survival period (how long the obligations last AFTER the agreement ends or after disclosure — typically 2-5 years, or indefinite for trade secrets). Example: "Disclosure period: 2 years. Obligations survive for 3 years following disclosure of each item of Confidential Information."

4. **Permitted disclosures.** The receiving party may disclose to: employees, contractors, and advisors with a need to know, PROVIDED they are bound by confidentiality obligations at least as protective. For court orders or government demands: the receiving party must (a) give prompt written notice to the disclosing party, (b) cooperate in seeking a protective order, (c) disclose only the minimum required.

5. **Remedies and injunctive relief.** Include a clause acknowledging that breach of the NDA would cause irreparable harm and that the disclosing party is entitled to seek injunctive relief (a court order to stop the breach) without having to prove actual damages or post a bond. This is standard but important — without it, the disclosing party would need to quantify damages before getting emergency relief.

6. **Return or destruction of materials.** Upon expiration or termination, or upon request: the receiving party must return or destroy all confidential information and certify in writing that it has done so. Exception: copies retained in automated backup systems, provided they remain subject to the confidentiality obligations. Also note legal/regulatory hold obligations that may prevent destruction.

7. **Jurisdiction and governing law.** Specify which state/country's laws govern the agreement. Specify dispute resolution: courts of [specific jurisdiction], or arbitration (faster, private, but can be expensive). Include a clause on prevailing party attorney's fees — this discourages frivolous claims. For international NDAs, specify language of the agreement and which version controls.

8. **Assignment clause.** The NDA should not be assignable without written consent, with standard exceptions for mergers, acquisitions, or reorganizations. Without this clause, a party could assign the NDA to an entity you'd never have signed with.

9. **No obligation to transact.** Include a clause clarifying that the NDA does not obligate either party to: enter into a business relationship, share any specific information, or proceed with any transaction. This prevents the NDA from being interpreted as a preliminary agreement or commitment.

10. **Standard protective provisions.** Include: (a) entire agreement clause (no oral modifications), (b) severability (if one clause is unenforceable, the rest survive), (c) waiver clause (not enforcing one breach doesn't waive rights for future breaches), (d) counterparts (can be signed in separate copies), (e) electronic signature acceptance (critical for remote business).

## Output Format

\`\`\`
MUTUAL NON-DISCLOSURE AGREEMENT

Effective Date: [Date]
Parties: [Party A] and [Party B]

1. Definition of Confidential Information
2. Obligations of Receiving Party
3. Exclusions from Confidential Information
4. Permitted Disclosures
5. Term and Survival
6. Return/Destruction of Materials
7. Remedies
8. No Obligation to Transact
9. Assignment
10. General Provisions (Governing Law, Severability, Entire Agreement)

Signatures
\`\`\`

## Examples

### Example 1: Startup Partnership NDA
**Prompt:** "Draft an NDA for a potential partnership discussion between two SaaS companies"

**Approach:** Mutual NDA. Broad definition of confidential info covering product roadmaps, customer data, and financial metrics. 2-year disclosure period, 3-year survival. Delaware governing law. Include specific carve-out for independently developed features.

### Example 2: Contractor NDA
**Prompt:** "Draft an NDA for a freelance developer who will see our codebase"

**Approach:** Unilateral NDA (company disclosing to contractor). Definition includes source code, architecture, and deployment configs. Perpetual survival for trade secrets, 5-year for other info. Include non-solicitation of employees clause. Require return of all code and access revocation upon termination.

## Things to Avoid
- Never use an NDA as a substitute for proper IP assignment — they are different agreements.
- Never make the definition of confidential information so broad it's unenforceable ("any and all information").
- Never skip the exclusions — they protect both parties and make the NDA enforceable.
- Never set an unreasonably long term (10+ years for non-trade-secret info) — it invites pushback.
- Never present this as final legal advice — always recommend review by qualified legal counsel.
- Never forget to include both parties' full legal entity names and addresses.
`,
  },
  {
    id: 'privacy-policy',
    name: 'Privacy Policy Generator',
    category: 'legal',
    description: 'Generate compliant privacy policies covering GDPR, CCPA, cookies, data retention, and user rights.',
    tags: ['privacy', 'gdpr', 'ccpa', 'compliance', 'data-protection'],
    downloads: 3400,
    badge: 'popular',
    date: '2026-03-09',
    content: `---
name: Privacy Policy Generator
trigger: When asked to create a privacy policy, data protection notice, or cookie policy
version: 1.0.0
---

# Privacy Policy Generator

## Purpose
Generate privacy policies that comply with major data protection regulations (GDPR, CCPA/CPRA, and others) while being readable and transparent. Note: Always have legal counsel review the final policy for jurisdiction-specific compliance.

## When to Trigger
- User asks to create or update a privacy policy
- User needs GDPR or CCPA compliance documentation
- User wants to document data practices

## Core Rules

1. **GDPR requirements (if serving EU/EEA users):**
   - **Legal basis for processing:** For each data type, specify the legal basis: consent, contract performance, legitimate interest, legal obligation, vital interests, or public task. Never process data without one.
   - **Data subject rights:** Clearly describe: right of access, rectification, erasure ("right to be forgotten"), data portability, restriction of processing, objection to processing, and rights related to automated decision-making/profiling.
   - **DPO contact:** If required (public authority, large-scale systematic monitoring, or large-scale special category data processing), list the Data Protection Officer's contact details.
   - **Cross-border transfers:** If data is transferred outside the EEA, disclose: which countries, what safeguards (Standard Contractual Clauses, adequacy decisions, or Binding Corporate Rules), and how users can obtain a copy.

2. **CCPA/CPRA additions (if serving California residents):**
   - Right to know what personal information is collected
   - Right to delete personal information
   - Right to opt-out of sale or sharing of personal information
   - Right to non-discrimination for exercising rights
   - Categories of personal information collected (identifiers, commercial info, internet activity, geolocation, etc.)
   - Categories of sources
   - Business purposes for collection
   - Categories of third parties shared with
   - Financial incentive programs (if any)
   Include a "Do Not Sell or Share My Personal Information" link.

3. **Cookie consent and tracking.** Disclose:
   - What cookies and tracking technologies you use (list them)
   - Purpose of each: strictly necessary, functional, analytics, advertising
   - Duration: session vs persistent, with specific expiration times
   - Third-party cookies and who sets them (Google Analytics, Facebook Pixel, etc.)
   - How to manage/opt-out of cookies (browser settings + your cookie preference tool)
   EU users require affirmative consent before non-essential cookies are set (not just a "by continuing" banner).

4. **Data retention schedules.** For each category of data, specify:
   - How long it's retained
   - Why that retention period was chosen
   - What happens when the period expires (deletion, anonymization)
   Example: "Account data is retained for the duration of your account plus 30 days after deletion. Financial records are retained for 7 years per tax regulations. Server logs are retained for 90 days."

5. **Third-party sharing disclosure.** List every category of third party you share data with:
   - Cloud infrastructure providers (name the type: AWS, GCP, etc.)
   - Analytics providers (Google Analytics, Mixpanel)
   - Payment processors (Stripe, PayPal)
   - Email service providers (SendGrid, Mailchimp)
   - Advertising networks (if applicable)
   - Business tools (CRM, support software)
   For each: what data is shared, why, and what protections are in place (DPAs, certifications).

6. **Children's data (COPPA compliance).** If your service is NOT directed at children under 13, state it clearly: "Our service is not intended for children under 13, and we do not knowingly collect personal information from children under 13." If you discover you've collected a child's data, describe the deletion process. If your service IS for children, you need parental consent and much more stringent requirements.

7. **Data breach notification.** Describe your breach response process:
   - GDPR: notify supervisory authority within 72 hours, notify affected users "without undue delay" if high risk
   - CCPA: notify affected California residents
   - What information the notification will include
   - How users will be notified (email, in-app, mail)

8. **Security measures.** Without revealing specifics that could be exploited, describe:
   - Encryption (in transit and at rest)
   - Access controls (role-based, MFA)
   - Regular security assessments
   - Employee training
   - Incident response procedures
   This builds trust and demonstrates compliance with the "security" principle.

9. **Policy changes and notification.** Explain: how users will be notified of changes (email, in-app banner, website update), how much notice they'll receive (typically 30 days for material changes), and where previous versions are archived. Include: "Last updated: [date]" and "Effective date: [date]" at the top.

10. **Plain language requirement.** GDPR specifically requires privacy notices to be in "clear and plain language." Avoid legal jargon wherever possible. Use short sentences, headings, and a table of contents. Consider a layered approach: summary version (key points in bullets) + full legal version. Write at an 8th-grade reading level.

## Output Format

\`\`\`markdown
# Privacy Policy
**Last Updated:** [Date]
**Effective Date:** [Date]

## Table of Contents
1. Information We Collect
2. How We Use Your Information
3. Legal Bases for Processing (GDPR)
4. How We Share Your Information
5. Cookies and Tracking
6. Data Retention
7. Your Rights
8. International Data Transfers
9. Children's Privacy
10. Data Security
11. Changes to This Policy
12. Contact Us

## [Each section with clear, specific content]
\`\`\`

## Examples

### Example 1: SaaS Product Privacy Policy
**Prompt:** "Create a privacy policy for our B2B project management tool"

**Approach:** Focus on business data processing. Legal bases: contract performance (providing the service), legitimate interest (analytics, improvement), consent (marketing emails). Data shared with: cloud provider, analytics, payment processor. Retention: account data for duration of account, deleted 90 days after account closure.

### Example 2: Consumer Mobile App Privacy Policy
**Prompt:** "Create a privacy policy for a fitness tracking app"

**Approach:** Includes health data (special category under GDPR — requires explicit consent). Location data collection disclosure. Third-party SDK data sharing (analytics, advertising). COPPA considerations if teens might use it. Biometric data disclosure (if applicable). Offline data handling.

## Things to Avoid
- Never use a privacy policy template without customizing it to your actual data practices.
- Never claim you "do not collect personal data" if you use any analytics, cookies, or account system.
- Never hide important information in dense legal paragraphs — use clear headings and structure.
- Never forget to update the policy when your data practices change.
- Never treat this as final legal advice — always have an attorney review for your jurisdictions.
- Never list vague third-party sharing ("we may share with partners") — be specific.
`,
  },
  {
    id: 'contract-review',
    name: 'Contract Redline Review',
    category: 'legal',
    description: 'Review contracts for risks, unfavorable terms, and missing protections with specific redline suggestions.',
    tags: ['contracts', 'legal-review', 'redlining', 'risk-assessment', 'negotiation'],
    downloads: 2100,
    badge: 'new',
    date: '2026-04-03',
    content: `---
name: Contract Redline Review
trigger: When asked to review a contract, identify risks, or suggest redlines
version: 1.0.0
---

# Contract Redline Review

## Purpose
Review contracts to identify unfavorable terms, missing protections, and negotiation opportunities. Flag risks by severity and provide specific alternative language. Note: This is analytical guidance — always have legal counsel make final decisions.

## When to Trigger
- User shares a contract for review
- User asks about specific contract clauses
- User wants to understand contract risks before signing

## Core Rules

1. **Liability cap analysis.** Check: Is there a cap on liability? What does it cover? Common issues:
   - No cap at all (uncapped liability is the biggest risk in any contract)
   - Cap too high relative to contract value (paying $50K/year but liable for $5M)
   - Carve-outs from the cap that swallow the protection (if IP indemnity, data breach, and confidentiality breach are all excluded from the cap, the cap may protect nothing of consequence)
   - Asymmetric caps (one party capped at contract value, the other uncapped)
   Suggestion: liability cap at 12 months of fees paid, with mutual application.

2. **Indemnification scope.** Review:
   - Who indemnifies whom and for what? (Should be mutual for each party's own breaches)
   - Is IP indemnification included? (Critical — if their product infringes a patent, who pays?)
   - Process requirements: notice obligations, right to control defense, settlement approval
   - Is indemnification subject to the liability cap or carved out?
   Flag: one-sided indemnification where only your client bears risk.

3. **IP ownership clauses.** Critical in service/development agreements:
   - Who owns the work product? (Client should own custom deliverables)
   - Are pre-existing materials carved out? (Vendor should retain their pre-existing IP)
   - Is there a license-back for vendor's tools/frameworks used?
   - Are work-for-hire provisions appropriate for the jurisdiction?
   - Is there an IP assignment clause with proper consideration?
   Flag: "all work product becomes vendor's IP" or vague ownership language.

4. **Termination triggers.** Check for:
   - Termination for convenience (both parties should have this right, with reasonable notice — typically 30-90 days)
   - Termination for cause (material breach with cure period — typically 30 days)
   - What constitutes "cause"? (Should be clearly defined, not vague "failure to perform")
   - Wind-down provisions (transition assistance, data export, fees during wind-down)
   - Survival clauses (which terms survive termination — confidentiality, IP, indemnity should survive)

5. **Auto-renewal traps.** Check:
   - Does the contract auto-renew? (Common — not inherently bad, but terms matter)
   - How long before renewal must you give cancellation notice? (>90 days is aggressive)
   - Can terms (especially pricing) change on renewal? Is there a cap on price increases?
   - Can you terminate mid-renewal term?
   Flag: auto-renewal with 90+ day notice requirement and uncapped price increases.

6. **Force majeure.** Review:
   - Is there a force majeure clause at all? (Especially important post-pandemic)
   - What events are covered? (Natural disasters, pandemics, government orders, supply chain disruption)
   - Does it excuse performance entirely or just delay it?
   - Is there a termination right if force majeure lasts beyond a certain period?
   - Is it mutual or one-sided?

7. **Governing law implications.** Assess:
   - Which jurisdiction's laws govern? (Preference: your home jurisdiction)
   - Where are disputes resolved? (Your preferred venue — local courts are cheaper to litigate in)
   - Mandatory arbitration: is it binding? What rules (AAA, JAMS)? Who pays?
   - Class action waiver (common in consumer terms — controversial but often enforceable)
   Flag: governing law in a distant or unfavorable jurisdiction.

8. **Warranty disclaimers and limitations.** Check:
   - Are warranties disclaimed as "AS IS"? (Standard for software, but negotiate for SLA commitments)
   - Are consequential damages excluded? (Standard — but check for carve-outs you need)
   - Is there a warranty on workmanship, merchantability, or fitness for purpose?
   - SLA commitments: uptime guarantees, response times, and remedies for breach (credits, termination)

9. **Data protection obligations.** For any contract involving personal data:
   - Is there a Data Processing Agreement (DPA) or addendum?
   - Who is the controller vs processor?
   - What happens to data on termination (return, deletion, certification)?
   - Breach notification timelines (should align with GDPR 72-hour requirement)
   - Sub-processor management (notification of new sub-processors, right to object)
   - Audit rights

10. **Change of control provisions.** Check:
    - What happens if one party is acquired? Can the other terminate?
    - Are obligations assignable without consent?
    - Could your data/contract be transferred to a competitor through an acquisition?
    - Is there a notice requirement for change of control?
    Flag: silent assignment rights or no change of control provisions at all.

## Output Format

\`\`\`markdown
## Contract Review Summary

**Document:** [Contract title]
**Parties:** [Who is involved]
**Overall Risk Level:** [High / Medium / Low]

### Critical Issues (Must Address)
1. **[Clause reference]:** [Issue]
   - Current: "[Quoted language]"
   - Risk: [What could go wrong]
   - Suggested redline: "[Alternative language]"

### Significant Concerns (Should Address)
1. **[Clause reference]:** [Issue + suggestion]

### Minor Notes (Nice to Have)
1. **[Clause reference]:** [Observation]

### Missing Provisions
- [Important clause not present]

### Favorable Terms (Leverage Points)
- [Terms that are better than standard]
\`\`\`

## Examples

### Example 1: SaaS Subscription Agreement
**Prompt:** "Review this SaaS vendor agreement"

**Review checks:** SLA commitments and remedies, data ownership and portability, auto-renewal terms, price increase limits, liability caps relative to annual fees, data breach notification timelines, vendor's right to change terms unilaterally.

### Example 2: Consulting Services Agreement
**Prompt:** "Review this consulting SOW"

**Review checks:** IP ownership of deliverables, definition of "work product" vs "pre-existing materials," rate/scope change process, termination and partial payment for partial work, non-solicitation/non-compete scope, confidentiality survival period.

## Things to Avoid
- Never provide this as a substitute for qualified legal counsel — always flag that caveat.
- Never ignore the definitions section — it controls the meaning of the entire contract.
- Never focus only on what's IN the contract — missing provisions are equally important.
- Never assume standard language is acceptable — "standard" varies wildly between parties.
- Never review a contract without understanding the business context and deal terms.
`,
  },

  // ─── RESEARCH ──────────────────────────────────────────────
  {
    id: 'market-sizing',
    name: 'TAM/SAM/SOM Analysis',
    category: 'research',
    description: 'Build defensible market sizing with top-down and bottom-up methodologies and proper assumption documentation.',
    tags: ['market-sizing', 'tam', 'sam', 'som', 'market-research', 'fundraising'],
    downloads: 2380,
    badge: 'popular',
    date: '2026-03-11',
    content: `---
name: TAM/SAM/SOM Analysis
trigger: When asked to estimate market size, calculate TAM/SAM/SOM, or build a market sizing model
version: 1.0.0
---

# TAM/SAM/SOM Analysis

## Purpose
Build defensible market sizing estimates using multiple methodologies. Market sizing should be credible to investors, useful for strategic planning, and transparent about assumptions.

## When to Trigger
- User asks to calculate TAM, SAM, or SOM
- User needs market sizing for a pitch deck or business plan
- User wants to evaluate the size of a market opportunity

## Core Rules

1. **Define TAM, SAM, and SOM clearly.**
   - **TAM (Total Addressable Market):** The total revenue opportunity if you captured 100% of the entire market. This is the "ceiling" — useful for understanding the overall space.
   - **SAM (Serviceable Addressable Market):** The portion of TAM your product/service could realistically serve given your business model, geographic focus, and product capabilities.
   - **SOM (Serviceable Obtainable Market):** The realistic portion of SAM you can capture in the next 3-5 years given your resources, competition, and go-to-market strategy.
   Investors care most about SAM (is the opportunity big enough?) and SOM (is the plan realistic?).

2. **Top-down methodology.** Start with published data from large sources:
   - Government statistics (Bureau of Labor Statistics, Census, Eurostat)
   - Industry analyst reports (Gartner, Forrester, IDC, Statista)
   - Public company filings (10-K revenue breakdowns)
   - Trade association data
   Process: Start with the industry total > apply filters to narrow to your segment (geography, company size, vertical) > arrive at TAM. Then further filter for your product's applicability (SAM) and realistic capture rate (SOM). Document every filter and its source.

3. **Bottom-up methodology.** Start with unit economics:
   - Count the number of potential customers (specific and defensible)
   - Multiply by average revenue per customer (based on your pricing)
   - SOM: number of customers you can reach x conversion rate x average deal size
   - SAM: all potential customers x average deal size
   - TAM: expand to all adjacent customer segments x average deal size
   Bottom-up is more credible because it's tied to YOUR business model, not industry generalities.

4. **Triangulation: use both methods and reconcile.** If top-down gives you $10B TAM and bottom-up gives you $2B TAM, investigate the gap. Usually: top-down is too broad (includes segments you can't serve) or bottom-up is too narrow (misses customer segments). Present both calculations and explain the reconciliation. A 2-3x gap is normal; a 10x gap means something is wrong.

5. **Document every assumption.** For each number in the calculation, state: the source (URL, report name, date), your assumption if the data is estimated, and the sensitivity (how much the result changes if this assumption is off by 20%). Investors will challenge assumptions — documented ones show rigor, undocumented ones show hand-waving.

6. **Sensitivity analysis.** Show how the market size changes under different assumptions:
   - Optimistic scenario: higher adoption rates, expanding use cases, favorable market trends
   - Base case: realistic assumptions based on current data
   - Conservative scenario: slower adoption, strong competition, market headwinds
   Present as a range: "Our SAM is $500M-$800M, with a base case of $650M." Ranges are more credible than single precise numbers.

7. **Comparison to public comps.** Validate your market sizing against real company revenue:
   - If you claim a $5B TAM and the largest player in the space does $200M in revenue, either the market is very fragmented (explain who has the rest) or your TAM is inflated.
   - Sum the revenues of all known competitors — this gives you a floor for market size.
   - If total competitor revenue > your TAM estimate, your estimate is wrong.

8. **Address investor skepticism proactively.** Common challenges:
   - "That number includes segments you can't serve" — define your SAM precisely
   - "How do you get from here to $X revenue?" — show the bridge with customer count x ACV
   - "Where did you get that growth rate?" — cite specific trends (regulatory changes, technology adoption curves, demographic shifts)
   - "Your SAM assumes everyone switches" — address switching costs and adoption timeline

9. **Visual formatting for impact.** Present market sizing as:
   - Concentric circles (TAM > SAM > SOM) with dollar amounts
   - Bridge chart showing how you go from TAM to SAM to SOM (what gets filtered out at each step)
   - Tables with clear columns for each calculation step
   - Growth projections over 5 years for the dynamic SOM

10. **Growth rate and timing.** Static market size is not enough. Include:
    - Historical growth rate of the market (CAGR over 5 years)
    - Projected growth rate with sources
    - Tailwinds: what's making this market grow? (Technology trends, regulation, demographic shifts)
    - Headwinds: what could slow it down?
    Investors invest in growing markets — a $1B market growing at 25% CAGR is more attractive than a $10B market growing at 3%.

## Output Format

\`\`\`markdown
# Market Sizing: [Product/Industry]

## Executive Summary
TAM: $[X]B | SAM: $[X]B | SOM: $[X]M (Year 3-5 target)
Growth: [X]% CAGR

## Top-Down Analysis
Starting point: [Industry total from source]
- Filter 1: [What's removed and why] > $[X]B
- Filter 2: [What's removed and why] > $[X]B
= TAM: $[X]B

## Bottom-Up Analysis
Customer segments:
| Segment | Count | ACV | Total |
|---------|-------|-----|-------|
| [Seg 1] | [N] | $[X] | $[X]M |
= TAM: $[X]B

## Reconciliation
[Why the two methods differ and which is more reliable]

## SAM Calculation
[TAM filtered by your product capabilities and geographic focus]

## SOM Projection
[Realistic capture over 3-5 years with bridge calculation]

## Assumptions and Sources
| Assumption | Value | Source | Sensitivity |
|------------|-------|--------|-------------|

## Sensitivity Analysis
| Scenario | TAM | SAM | SOM |
|----------|-----|-----|-----|
| Conservative | | | |
| Base | | | |
| Optimistic | | | |
\`\`\`

## Examples

### Example 1: B2B SaaS Market Sizing
**Prompt:** "Calculate market size for a developer productivity tool"

**Approach:** Top-down: Global software development market ($X00B) > tools/infrastructure segment > developer experience sub-segment. Bottom-up: 30M professional developers worldwide x percentage who could use this tool x annual price point. Compare against GitHub ($1B+ ARR), Atlassian ($3B+ ARR) for validation.

### Example 2: Consumer Market Sizing
**Prompt:** "Estimate the market for a meal planning app"

**Approach:** Top-down: US household food spend > percentage on meal planning/delivery > app-based share. Bottom-up: US smartphone users > health-conscious segment > willingness to pay for meal planning x $X/month. Compare to existing players (Mealime, PlateJoy) and adjacent markets (meal kits).

## Things to Avoid
- Never present a single precise number without a range — false precision destroys credibility.
- Never use only top-down analysis — it always looks inflated without bottom-up validation.
- Never claim a market size without citing sources — "we estimate" is not a source.
- Never ignore existing competition when sizing the market.
- Never confuse market size with revenue potential — your share of the market is what matters.
- Never present market sizing without growth rate — static numbers don't tell the investment story.
`,
  },
  {
    id: 'user-interview',
    name: 'User Interview Script',
    category: 'research',
    description: 'Design Jobs-to-Be-Done interview scripts with timeline mapping, switch analysis, and synthesis templates.',
    tags: ['user-research', 'interviews', 'jtbd', 'product', 'customer-development'],
    downloads: 1240,
    badge: '',
    date: '2026-02-22',
    content: `---
name: User Interview Script
trigger: When asked to create user interview questions, research scripts, or JTBD interviews
version: 1.0.0
---

# User Interview Script

## Purpose
Design interviews that uncover why users switch products, what jobs they're trying to accomplish, and the emotional and functional forces that drive their decisions. Based on the Jobs-to-Be-Done (JTBD) framework.

## When to Trigger
- User asks to create interview questions for user research
- User needs a JTBD interview script
- User wants to understand customer motivations or switching behavior

## Core Rules

1. **Use the Jobs-to-Be-Done framework.** The core insight: people don't buy products — they "hire" them to make progress in their lives. The interview should uncover: What progress was the person trying to make? What was the situation that triggered the search? What did they "fire" (stop using) and "hire" (start using)? Understanding the job reveals opportunities that feature requests never will.

2. **Timeline mapping: reconstruct the decision journey.** Walk the interviewee backward through five stages:
   - **First thought:** When did you first realize you had this problem? What was happening in your life/work?
   - **Passive looking:** How did you start exploring solutions? What did you search for? Who did you ask?
   - **Active looking:** When did it become urgent? What triggered the shift from browsing to buying?
   - **Deciding:** How did you make the final decision? What almost stopped you? What tipped you over?
   - **Consuming:** What was the first use experience like? Did it live up to expectations? When did you know it was the right choice?
   This timeline reveals the real decision process, not the rationalized version people tell in surveys.

3. **Switch interview technique.** For users who recently switched to or from a product, investigate four forces:
   - **Push of the current situation:** What was frustrating about what they were using before? ("Tell me about the last time [old product] really annoyed you.")
   - **Pull of the new solution:** What attracted them to the new product? ("What made you think this might be better?")
   - **Anxiety of the new solution:** What almost stopped them from switching? ("What worried you about switching?")
   - **Habit of the current situation:** What did they miss about the old way? ("What did the old product do well that you missed?")
   Switching happens when Push + Pull > Anxiety + Habit.

4. **Emotional forces matter more than functional ones.** Ask about feelings, not just actions. "How did that make you feel?" after every significant moment. People don't switch products because of a feature list — they switch because they feel frustrated, embarrassed, or stuck. The emotional layer reveals what marketing should say and how the product should feel.

5. **Never ask leading or hypothetical questions.**
   - BAD: "Would you use a feature that does X?" (People say yes to hypotheticals and do nothing)
   - BAD: "Don't you think it would be better if...?" (Leading)
   - BAD: "How much would you pay for...?" (Hypothetical, unreliable)
   - GOOD: "Tell me about the last time you tried to [job]."
   - GOOD: "Walk me through what happened step by step."
   - GOOD: "What did you do next? Why that?"
   Stay grounded in specific past behavior, not predictions of future behavior.

6. **Start broad, then narrow.** Begin with context-setting questions ("Tell me about your role," "Walk me through a typical day"). Then move to the specific topic ("Tell me about the last time you needed to [job]"). Then probe deeply ("What happened next? Why did you do it that way? How did that feel?"). Never start with product-specific questions.

7. **Use "tell me about the last time" to get specifics.** People generalize when asked general questions ("I usually..."). Anchoring to a specific instance gets you real data: "Tell me about the LAST time you had to create a report" yields a specific story with real details, not an averaged-out description.

8. **Synthesis template: capture more than quotes.**
   - **Job statement:** When [situation], I want to [motivation], so I can [expected outcome].
   - **Key forces:** Push (frustration with status quo), Pull (attraction to solution), Anxiety (fear of change), Habit (comfort with current state).
   - **Timeline moments:** What triggered the search? What was the deciding factor?
   - **Surprising insights:** What did you learn that you didn't expect?
   - **Quotable quotes:** Verbatim phrases that capture emotion or insight (with permission).
   Tag insights by theme for cross-interview analysis.

9. **Interview logistics that matter.**
   - Duration: 45-60 minutes (less is too short to get past surface answers)
   - Recording: always ask permission, explain it's for notes only
   - Warm-up: 5 minutes of rapport-building (genuine interest, not small talk)
   - Number of interviews: 8-12 per segment to reach saturation (patterns repeat)
   - Timing: interview within 2 weeks of a decision event for best recall

10. **Quote extraction for stakeholders.** After synthesis, pull out 5-10 verbatim quotes that:
    - Illustrate the core job
    - Show emotional intensity
    - Reveal surprising workarounds
    - Highlight unmet needs
    Format: "[Quote]" — [Name], [Role], [Context]. These quotes are more persuasive to stakeholders than any amount of analysis.

## Output Format

\`\`\`markdown
# Interview Script: [Research Topic]

## Research Objective
[What we're trying to learn]

## Participant Criteria
[Who to recruit — be specific]

## Warm-Up (5 min)
1. [Rapport-building question]

## Context Setting (10 min)
1. [Broad context question]
2. [Role/situation question]

## Core Investigation (30 min)
### Timeline Exploration
1. [First thought question]
2. [Passive looking question]
3. [Active looking question]
4. [Decision question]
5. [Experience question]

### Force Analysis
6. [Push question]
7. [Pull question]
8. [Anxiety question]
9. [Habit question]

### Deep Probes
10. [Emotional follow-up]
11. [Workaround exploration]
12. [Outcome evaluation]

## Wrap-Up (5 min)
1. [Anything we didn't cover?]
2. [Referral ask]

## Synthesis Template
[Per-interview capture format]
\`\`\`

## Examples

### Example 1: Product Switching Research
**Prompt:** "Create interview questions for users who switched from Competitor X to our product"

**Script:** Focus on the switch event. Start with their context before the switch. Walk through the timeline: when did frustration build? What triggered active search? How did they find you? What almost stopped them? What surprised them after switching?

### Example 2: Problem Exploration for New Product
**Prompt:** "Interview questions to understand how small businesses manage their finances"

**Script:** Focus on the job, not any specific product. Explore: what triggers financial management tasks? What tools/processes do they use? Where do they get stuck? What workarounds have they built? How do they feel when tax time comes? What would "better" look like?

## Things to Avoid
- Never ask yes/no questions — always ask open-ended questions that elicit stories.
- Never ask "why" directly (it triggers defensive rationalization) — ask "tell me about what happened" instead.
- Never mention your product or features until the very end (if at all) — it biases responses.
- Never interview more than 2 people at once — group dynamics suppress honest answers.
- Never skip the emotional probing — it's where the real insights live.
- Never summarize what you think you heard — ask them to clarify in their own words.
`,
  },
  {
    id: 'literature-review',
    name: 'Academic Literature Review',
    category: 'research',
    description: 'Structure scholarly literature reviews with systematic search strategies, critical analysis, and gap identification.',
    tags: ['academic', 'literature-review', 'research', 'scholarly', 'methodology'],
    downloads: 640,
    badge: '',
    date: '2026-01-30',
    content: `---
name: Academic Literature Review
trigger: When asked to write a literature review, survey existing research, or analyze academic sources
version: 1.0.0
---

# Academic Literature Review

## Purpose
Structure a scholarly literature review that systematically surveys, critically analyzes, and synthesizes existing research on a topic. A good lit review doesn't just summarize — it identifies patterns, contradictions, and gaps that motivate new research.

## When to Trigger
- User asks to write a literature review for a thesis, paper, or proposal
- User needs to survey existing research on a topic
- User wants to identify gaps in current knowledge

## Core Rules

1. **Systematic search strategy.** Document your search process for reproducibility:
   - **Databases:** Start with discipline-specific databases: PubMed (medical/bio), IEEE Xplore (engineering), PsycINFO (psychology), SSRN (social science), arXiv (preprints), Google Scholar (broad). Use at least 3 databases.
   - **Keywords:** Define primary search terms and synonyms. Use Boolean operators: (term1 OR synonym1) AND (term2 OR synonym2). Document the exact search strings.
   - **Inclusion criteria:** Publication date range, language, study type (empirical, theoretical, meta-analysis), peer-reviewed status.
   - **Exclusion criteria:** What's out of scope and why. Conference abstracts, dissertations, non-English sources — make deliberate choices.
   Record the number of results at each stage (initial results > after title screening > after abstract screening > after full-text review).

2. **Organization: thematic over chronological.** Chronological reviews ("In 1990, Smith found... In 1995, Jones found...") read as a grocery list, not an argument. Organize by theme, methodology, or theoretical framework:
   - **Thematic:** Group sources by sub-topic or finding. "Research on factor X falls into three categories..."
   - **Methodological:** Group by approach. "Quantitative studies using surveys found X, while qualitative ethnographic studies revealed Y..."
   - **Theoretical:** Group by framework. "Scholars applying theory A interpret the phenomenon as X, while those using theory B argue Y..."
   Choose the structure that best serves your argument.

3. **Critical analysis, not summary.** For each source, go beyond "what they found." Evaluate:
   - **Methodology strengths:** Was the sample size adequate? Was the study design appropriate for the research question? Were controls proper?
   - **Methodology weaknesses:** Selection bias? Self-report issues? Confounding variables? Limited generalizability (small sample, single geography, specific population)?
   - **Contribution:** What does this study add that others didn't? Is it foundational, confirmatory, or contradictory?
   - **Relevance:** How does this connect to YOUR research question?

4. **Gap identification is the primary purpose.** A lit review leads to the answer of: "What has been studied, and what remains unknown?" Gaps include:
   - **Unstudied populations:** "Existing research focuses on large enterprises; SMBs are underexplored."
   - **Methodological gaps:** "Most studies are cross-sectional; longitudinal studies are needed."
   - **Theoretical gaps:** "No existing framework accounts for factors X and Y simultaneously."
   - **Contradictions:** "Studies A and B reach opposite conclusions, suggesting a moderating variable."
   - **Practical gaps:** "While the theory is established, practical implementation remains untested."
   Your research should fill one or more of these gaps.

5. **Citation management best practices.**
   - Use a citation manager from day one (Zotero, Mendeley, or EndNote)
   - Tag sources by theme, methodology, and relevance rating
   - Save PDFs with consistent naming: AuthorYear_ShortTitle.pdf
   - Take structured notes for each source: key finding, methodology, limitations, quotes, page numbers
   - Track which sources cite which (citation mapping reveals foundational papers and intellectual lineages)

6. **Synthesis vs summary distinction.** Summary: "Smith (2020) found that X increases Y. Jones (2021) found that X increases Y in certain conditions." Synthesis: "Multiple studies confirm the positive relationship between X and Y (Smith, 2020; Jones, 2021), though the effect appears moderated by Z — a factor that only Jones's design could detect." Synthesis connects ideas across sources. Summary reports them individually.

7. **Writing without plagiarizing.** Rules:
   - Paraphrase completely (change both structure and words, not just synonyms)
   - Always cite the source, even when paraphrasing
   - Use direct quotes sparingly and only when the original wording is significant
   - Never copy a source's structure (paragraph organization, argument flow) even with new words — that's structural plagiarism
   - When in doubt, cite. Over-citation is annoying but not wrong; under-citation is plagiarism.

8. **Strength of evidence hierarchy.** When synthesizing findings, weight evidence:
   - Meta-analyses and systematic reviews (strongest)
   - Randomized controlled trials
   - Quasi-experimental studies
   - Cohort and longitudinal studies
   - Case-control studies
   - Cross-sectional surveys
   - Case studies and qualitative research
   - Expert opinion and theoretical frameworks (weakest)
   A finding supported by a meta-analysis is more credible than one from a single case study.

9. **Writing structure for the review section:**
   - **Opening paragraph:** State the scope — what topics will you cover and why.
   - **Body paragraphs:** Each paragraph addresses a theme, not a source. Lead with the synthesized finding, then cite the supporting sources.
   - **Transition paragraphs:** Connect themes logically. "While the research above establishes X, a separate body of literature examines Y, which..."
   - **Conclusion paragraph:** Summarize the state of knowledge, identify gaps, and state how your research addresses them.

10. **Recency and foundational balance.** Include:
    - **Foundational/seminal works:** The 3-5 papers everyone in the field cites (even if old). These establish core concepts.
    - **Recent works (last 5 years):** The current state of knowledge. These show you're up to date.
    - **Balance:** A lit review with only old sources looks outdated. One with only new sources misses context. Aim for 60-70% recent, 30-40% foundational/historical.

## Output Format

\`\`\`markdown
# Literature Review: [Topic]

## Search Strategy
- Databases: [List]
- Keywords: [Search strings]
- Inclusion/Exclusion: [Criteria]
- Results: [Number at each screening stage]

## Theme 1: [Theme Name]
[Synthesized paragraph covering multiple sources]
[Critical analysis of methodology and findings]
[Sub-themes if needed]

## Theme 2: [Theme Name]
[Same structure]

## Theme 3: [Theme Name]
[Same structure]

## Gaps and Opportunities
1. [Gap identified + which research could address it]
2. [Gap identified + evidence of its importance]

## Summary of Current Knowledge
[Concise overview of what is known and what remains uncertain]

## References
[Formatted per required citation style]
\`\`\`

## Examples

### Example 1: CS/Technology Literature Review
**Prompt:** "Write a literature review on machine learning fairness"

**Approach:** Themes: definitions of fairness (mathematical formulations), bias detection methods, mitigation techniques (pre-processing, in-processing, post-processing), real-world audits. Gap: most research uses benchmark datasets; field deployments are underexplored.

### Example 2: Business/Management Literature Review
**Prompt:** "Literature review on remote work productivity"

**Approach:** Themes: pre-pandemic studies (limited, mostly surveys), pandemic-era research (natural experiment, but confounded), post-pandemic longitudinal studies. Methodological gap: most studies rely on self-reported productivity. Contradiction: some find increased productivity, others find decreased — suggest moderating variables (role type, management style, home environment).

## Things to Avoid
- Never summarize sources one by one without connecting them (that's an annotated bibliography, not a review).
- Never include a source just to pad the reference list — every source should serve your argument.
- Never ignore contradictory evidence — address it directly and explain possible reasons for disagreement.
- Never present opinions as findings — clearly distinguish between empirical results and theoretical arguments.
- Never skip the gap identification — it's what justifies your own research.
- Never rely solely on abstracts — read the full methodology and results sections before citing.
`,
  },
];
