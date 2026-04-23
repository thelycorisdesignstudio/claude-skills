export const FRONTEND_SKILLS = [
  { id: 'react-hooks-mastery', name: 'React Hooks Mastery', category: 'frontend', description: 'Master all React hooks — useState, useEffect, useRef, useMemo, useCallback, and custom hooks — with proper patterns.', tags: ['react', 'hooks', 'state', 'effects'], downloads: 7120, badge: 'popular', date: '2026-01-05', content: `---
name: React Hooks Mastery
trigger: When writing React components with hooks
version: 1.0.0
---

# React Hooks Mastery

## Purpose
Use React hooks correctly and efficiently. Understand the mental model, dependency arrays, and when each hook is appropriate.

## Core Rules

1. **useState for simple state.** Use for primitive values and simple objects. For complex state logic, switch to useReducer. Never mutate state directly.
2. **useEffect for synchronization.** Effects sync React state with external systems (DOM, APIs, timers). Not for derived state — use useMemo instead.
3. **Dependency arrays must be complete.** Include every value from the component scope that the effect uses. ESLint exhaustive-deps rule is mandatory.
4. **useCallback for stable references.** Only wrap in useCallback when passing to memoized children or using in other hooks' dependency arrays. Don't memoize everything.
5. **Custom hooks for reuse.** Extract stateful logic into use* hooks. They compose naturally. Each custom hook should do one thing.

## Output Format
React component with properly structured hooks, clear dependency arrays, and cleanup functions.

## Things to Avoid
- useEffect for derived state (use useMemo)
- Missing cleanup in useEffect (timers, subscriptions, AbortController)
- Infinite loops from missing or wrong dependency arrays
` },
  { id: 'react-server-components', name: 'React Server Components', category: 'frontend', description: 'Build with React Server Components — understanding the server/client boundary, data fetching, and streaming patterns.', tags: ['react', 'rsc', 'server-components', 'nextjs'], downloads: 4890, badge: 'popular', date: '2026-02-01', content: `---
name: React Server Components
trigger: When building with Next.js App Router or React Server Components
version: 1.0.0
---

# React Server Components

## Purpose
Leverage React Server Components to reduce bundle size, simplify data fetching, and improve performance by running components on the server.

## Core Rules

1. **Server by default.** Components are server components unless you add 'use client'. Keep the client boundary as low as possible in the tree.
2. **Data fetching in server components.** Use async/await directly in server components. No useEffect, no loading states for initial data. Fetch at the component level.
3. **'use client' boundary rules.** Client components can't import server components directly. Pass server components as children or props instead.
4. **Streaming with Suspense.** Wrap slow server components in Suspense boundaries. The shell renders immediately, slow parts stream in as they resolve.
5. **Server Actions for mutations.** Use 'use server' functions for form submissions and mutations. They run on the server but can be called from client components.

## Output Format
Components with clear server/client boundaries, data fetching patterns, and Suspense boundaries.

## Things to Avoid
- 'use client' on every component (defeats the purpose)
- Fetching data in client components when it could be a server component
- Passing non-serializable props across the server/client boundary
` },
  { id: 'nextjs-app-router', name: 'Next.js App Router Patterns', category: 'frontend', description: 'Build production Next.js apps with App Router — layouts, loading states, error boundaries, and parallel routes.', tags: ['nextjs', 'app-router', 'react', 'fullstack'], downloads: 5340, badge: 'popular', date: '2026-01-12', content: `---
name: Next.js App Router Patterns
trigger: When building with Next.js App Router
version: 1.0.0
---

# Next.js App Router Patterns

## Purpose
Build production Next.js applications using App Router conventions. Master layouts, loading states, error handling, and data fetching.

## Core Rules

1. **File-system routing conventions.** page.tsx for routes, layout.tsx for shared UI, loading.tsx for Suspense fallbacks, error.tsx for error boundaries, not-found.tsx for 404s.
2. **Nested layouts.** Layouts wrap child routes and persist across navigation. Put shared UI (nav, sidebar) in layouts. Don't re-render what doesn't change.
3. **Parallel routes for complex UIs.** Use @slot folders for dashboard-style UIs where multiple sections load independently.
4. **Metadata API for SEO.** Export metadata object or generateMetadata function. Dynamic metadata based on params. Handles title, description, OG tags.
5. **Route handlers for APIs.** Use route.ts in app/ for API endpoints. Return NextResponse. Colocate API routes with the features that use them.

## Output Format
Next.js app structure with proper file conventions, layouts, loading states, and data fetching.

## Things to Avoid
- Putting 'use client' in layout files (makes all children client components)
- Fetching in useEffect when server components can fetch directly
- Ignoring loading.tsx (causes jarring page transitions)
` },
  { id: 'vue-composition', name: 'Vue 3 Composition API', category: 'frontend', description: 'Build Vue 3 applications with the Composition API, reactivity system, and composables for clean code reuse.', tags: ['vue', 'composition-api', 'reactivity', 'composables'], downloads: 3560, badge: '', date: '2026-01-20', content: `---
name: Vue 3 Composition API
trigger: When building Vue 3 applications
version: 1.0.0
---

# Vue 3 Composition API

## Purpose
Write clean Vue 3 applications using the Composition API. Organize code by feature with composables, leverage reactivity, and build performant UIs.

## Core Rules

1. **script setup for components.** Use <script setup> for less boilerplate. defineProps, defineEmits, defineExpose for component API.
2. **ref vs reactive.** Use ref() for primitives and values you reassign. Use reactive() for objects you mutate. Access ref values with .value in script.
3. **Composables for reuse.** Extract stateful logic into use* functions. Return reactive refs. Composables replace mixins and are easier to trace.
4. **Computed for derived state.** Use computed() instead of watching and updating. Computed values cache automatically and update when dependencies change.
5. **Watch carefully.** watchEffect runs immediately and tracks all reactive dependencies. watch is explicit about what to track. Use flush: 'post' for DOM-dependent watchers.

## Output Format
Vue SFCs with Composition API, composables in separate files, and proper TypeScript integration.

## Things to Avoid
- Options API and Composition API in the same component
- Deep watching large objects (watch specific paths)
- Destructuring reactive objects (loses reactivity — use toRefs)
` },
  { id: 'svelte-sveltekit', name: 'Svelte & SvelteKit', category: 'frontend', description: 'Build fast web apps with Svelte 5 runes, SvelteKit routing, server-side rendering, and form actions.', tags: ['svelte', 'sveltekit', 'runes', 'ssr'], downloads: 2780, badge: 'new', date: '2026-03-15', content: `---
name: Svelte & SvelteKit
trigger: When building with Svelte or SvelteKit
version: 1.0.0
---

# Svelte & SvelteKit

## Purpose
Build performant web apps with Svelte's compile-time approach. Use SvelteKit for routing, SSR, and full-stack capabilities.

## Core Rules

1. **Runes for reactivity (Svelte 5).** Use $state for reactive variables, $derived for computed values, $effect for side effects. Replaces the old reactive $ syntax.
2. **SvelteKit routing.** File-based routing in src/routes/. +page.svelte for pages, +layout.svelte for layouts, +server.ts for API endpoints.
3. **Load functions for data.** Use +page.server.ts load functions for server-side data. Return data as props. Handle errors in the load function.
4. **Form actions for mutations.** Use +page.server.ts actions for form handling. Progressive enhancement — works without JavaScript.
5. **Minimal bundle.** Svelte compiles away the framework. No virtual DOM overhead. Keep components small and let the compiler optimize.

## Output Format
Svelte components with proper reactivity, SvelteKit routes with load functions and form actions.

## Things to Avoid
- Manual DOM manipulation (let Svelte handle it)
- Large monolithic components (split into smaller ones)
- Client-side data fetching when server load functions work
` },
  { id: 'css-grid-mastery', name: 'CSS Grid Layout Mastery', category: 'frontend', description: 'Build complex, responsive layouts with CSS Grid — template areas, auto-flow, subgrid, and container queries.', tags: ['css', 'grid', 'layout', 'responsive'], downloads: 4230, badge: 'popular', date: '2026-01-08', content: `---
name: CSS Grid Layout Mastery
trigger: When building complex layouts with CSS Grid
version: 1.0.0
---

# CSS Grid Layout Mastery

## Purpose
Build any layout with CSS Grid. Master template areas, auto-placement, and responsive patterns without media query overload.

## Core Rules

1. **Grid for 2D, Flexbox for 1D.** Use Grid when you need both row and column control. Use Flexbox for single-axis alignment within grid cells.
2. **Template areas for readability.** Use grid-template-areas with named areas for complex layouts. The visual pattern in code matches the visual result.
3. **fr units for flexibility.** Use fr for proportional sizing. minmax(0, 1fr) when you need overflow handling. auto for content-sized tracks.
4. **Auto-fill and auto-fit.** repeat(auto-fill, minmax(250px, 1fr)) creates responsive grids without media queries. auto-fit collapses empty tracks.
5. **Subgrid for alignment.** Use subgrid when child grids need to align with the parent grid. Perfect for card layouts with varying content.

## Output Format
CSS Grid code with template definitions, responsive patterns, and fallback strategies.

## Things to Avoid
- Fixed pixel widths in grid tracks (use fr and minmax)
- Nesting grids unnecessarily when subgrid works
- Over-relying on media queries when auto-fill/auto-fit handles responsiveness
` },
  { id: 'css-animations', name: 'CSS Animations & Transitions', category: 'frontend', description: 'Create smooth, performant animations using CSS transitions, keyframes, and the Web Animations API.', tags: ['css', 'animations', 'transitions', 'motion'], downloads: 3120, badge: '', date: '2026-02-05', content: `---
name: CSS Animations & Transitions
trigger: When implementing UI animations or transitions
version: 1.0.0
---

# CSS Animations & Transitions

## Purpose
Build smooth, performant animations that enhance UX without causing jank. Use the right technique for each animation type.

## Core Rules

1. **Animate only transform and opacity.** These properties are GPU-accelerated and don't trigger layout or paint. Animating width, height, or top causes jank.
2. **Transitions for state changes.** Use CSS transitions for hover, focus, active states. transition: property duration easing. Keep duration 150-300ms for UI elements.
3. **Keyframes for complex sequences.** Use @keyframes for multi-step animations, looping effects, and entrance/exit animations.
4. **Respect prefers-reduced-motion.** Wrap animations in @media (prefers-reduced-motion: no-preference). Provide a reduced or no-motion alternative.
5. **will-change sparingly.** Only add will-change to elements that will actually animate soon. Remove it after animation. Overuse wastes GPU memory.

## Output Format
CSS animations with proper timing, easing curves, and accessibility considerations.

## Things to Avoid
- Animating layout properties (left, top, width, height)
- Animations longer than 500ms for UI feedback
- Motion that doesn't serve a purpose
` },
  { id: 'tailwind-patterns', name: 'Tailwind CSS Patterns', category: 'frontend', description: 'Write maintainable Tailwind CSS with component extraction, custom utilities, and responsive design patterns.', tags: ['tailwind', 'css', 'utility-first', 'design-system'], downloads: 5670, badge: 'popular', date: '2026-01-15', content: `---
name: Tailwind CSS Patterns
trigger: When styling with Tailwind CSS
version: 1.0.0
---

# Tailwind CSS Patterns

## Purpose
Write maintainable Tailwind CSS. Extract components when patterns repeat, customize the config for your design system, and keep markup readable.

## Core Rules

1. **Extract component classes when repeated.** If the same utility combination appears 3+ times, extract to a component (React component, @apply, or CSS class).
2. **Responsive mobile-first.** Unprefixed classes for mobile, sm: md: lg: for larger screens. Design mobile layout first, enhance for desktop.
3. **Custom design tokens in config.** Extend theme with your brand colors, spacing scale, and typography. Use semantic names (primary, surface) not color names.
4. **Group hover/focus states.** Use group and group-hover: for parent-triggered states. Use peer and peer-checked: for sibling-triggered states.
5. **Dark mode with class strategy.** Use dark: variant with class-based switching. Store preference in localStorage. Apply to html element.

## Output Format
Tailwind-styled markup with proper responsive, hover, and dark mode variants.

## Things to Avoid
- Extremely long class strings without extraction
- @apply in global CSS for everything (defeats utility-first)
- Hard-coded values instead of design tokens
` },
  { id: 'state-management-guide', name: 'Frontend State Management', category: 'frontend', description: 'Choose and implement the right state management — local state, context, Zustand, Redux Toolkit, or server state.', tags: ['state', 'redux', 'zustand', 'react-query'], downloads: 4560, badge: 'popular', date: '2026-01-18', content: `---
name: Frontend State Management
trigger: When choosing or implementing state management
version: 1.0.0
---

# Frontend State Management

## Purpose
Choose the right state management approach based on what you're actually managing. Most apps need less global state than you think.

## Core Rules

1. **Server state is not client state.** Use React Query/TanStack Query or SWR for server data. They handle caching, refetching, and synchronization. Don't put API responses in Redux.
2. **Local state first.** useState for component-level state. Lift state only when siblings need it. Most state is local.
3. **Context for low-frequency updates.** Theme, locale, auth status. Not for frequently changing data — context triggers re-renders of all consumers.
4. **Zustand/Jotai for shared client state.** Lightweight stores for state shared across many components. Zustand for single store, Jotai for atomic state.
5. **Redux Toolkit for complex client state.** Large apps with complex state transitions, middleware needs, or time-travel debugging requirements. Use createSlice.

## Output Format
State management architecture diagram showing what state lives where, with implementation examples.

## Things to Avoid
- Putting everything in global state
- Using Redux for server data (use React Query)
- Context for frequently changing values (performance killer)
` },
  { id: 'pwa-development', name: 'Progressive Web App Development', category: 'frontend', description: 'Build PWAs with service workers, offline support, install prompts, and push notifications.', tags: ['pwa', 'service-worker', 'offline', 'installable'], downloads: 2340, badge: '', date: '2026-02-10', content: `---
name: Progressive Web App Development
trigger: When building a Progressive Web App
version: 1.0.0
---

# Progressive Web App Development

## Purpose
Build web apps that feel native — installable, offline-capable, and fast. PWAs bridge the gap between web and native apps.

## Core Rules

1. **Web App Manifest.** Configure name, icons, theme color, display mode (standalone), start URL. This enables the install prompt.
2. **Service worker for offline.** Cache critical assets with Cache API. Use stale-while-revalidate for dynamic content. Precache app shell at install.
3. **Offline-first mindset.** Design for no network. Queue mutations offline (Background Sync API). Show cached data immediately, refresh when online.
4. **Workbox for service workers.** Use Workbox instead of hand-coding service workers. Built-in strategies: CacheFirst, NetworkFirst, StaleWhileRevalidate.
5. **Installability criteria.** HTTPS, valid manifest, registered service worker, and meets engagement heuristic. Prompt at the right moment, not immediately.

## Output Format
Web manifest, service worker with caching strategies, and offline fallback page.

## Things to Avoid
- Caching everything (be strategic about what goes offline)
- Ignoring service worker updates (stale app forever)
- Aggressive install prompts on first visit
` },
  { id: 'web-components', name: 'Web Components', category: 'frontend', description: 'Build framework-agnostic Web Components with Custom Elements, Shadow DOM, and HTML templates.', tags: ['web-components', 'custom-elements', 'shadow-dom', 'standards'], downloads: 1670, badge: '', date: '2026-03-01', content: `---
name: Web Components
trigger: When building framework-agnostic web components
version: 1.0.0
---

# Web Components

## Purpose
Build reusable UI elements that work in any framework (or no framework) using web platform standards. True portability across React, Vue, Angular, and vanilla JS.

## Core Rules

1. **Custom Elements for lifecycle.** Extend HTMLElement. Use connectedCallback, disconnectedCallback, attributeChangedCallback. Register with customElements.define.
2. **Shadow DOM for encapsulation.** Use attachShadow({mode: 'open'}) for style encapsulation. Styles inside don't leak out, outside styles don't leak in.
3. **Slots for composition.** Use <slot> for content projection. Named slots for multiple insertion points. This is the Web Component equivalent of props.children.
4. **Observed attributes for reactivity.** Declare static observedAttributes. React to changes in attributeChangedCallback. Reflect properties to attributes.
5. **Lit for ergonomics.** Use Lit framework for reactive properties, declarative templates, and reduced boilerplate. Compiles to standard Web Components.

## Output Format
Custom element class with Shadow DOM, slots, observed attributes, and usage examples.

## Things to Avoid
- Heavy JavaScript in constructor (use connectedCallback)
- Accessing DOM before connected to document
- Closed shadow roots (breaks testing and extensibility)
` },
  { id: 'accessibility-audit', name: 'Accessibility Auditing', category: 'frontend', description: 'Audit web applications for WCAG 2.1 compliance with automated tools, manual testing, and screen reader verification.', tags: ['accessibility', 'a11y', 'wcag', 'screen-reader'], downloads: 3890, badge: 'official', date: '2026-01-22', content: `---
name: Accessibility Auditing
trigger: When auditing or improving web accessibility
version: 1.0.0
---

# Accessibility Auditing

## Purpose
Ensure web applications are usable by everyone. Systematic accessibility auditing catches issues that affect real users with disabilities.

## Core Rules

1. **Automated first, manual second.** Run axe-core, Lighthouse, or WAVE first. They catch ~30-40% of issues. The rest requires manual testing.
2. **Keyboard navigation test.** Tab through every interactive element. Can you reach everything? Is focus visible? Can you operate all controls? Can you escape modals?
3. **Screen reader verification.** Test with NVDA (Windows), VoiceOver (Mac), or JAWS. Listen to the page — does the reading order make sense? Are images described?
4. **Color contrast.** 4.5:1 ratio for normal text, 3:1 for large text (WCAG AA). Test with contrast checkers. Don't rely on color alone to convey information.
5. **Semantic HTML is the foundation.** Use proper heading hierarchy, landmark regions, lists, tables, and form labels. ARIA is a last resort, not a first approach.

## Output Format
Audit report with issues categorized by WCAG criteria, severity, and remediation steps.

## Things to Avoid
- ARIA attributes on elements that don't need them (native semantics first)
- Disabling zoom or pinch-to-zoom
- Auto-playing audio or video
` },
  { id: 'aria-patterns', name: 'ARIA Patterns & Roles', category: 'frontend', description: 'Implement complex ARIA patterns — dialogs, tabs, trees, comboboxes — following WAI-ARIA Authoring Practices.', tags: ['aria', 'accessibility', 'roles', 'patterns'], downloads: 2120, badge: '', date: '2026-02-15', content: `---
name: ARIA Patterns & Roles
trigger: When implementing complex interactive widgets with ARIA
version: 1.0.0
---

# ARIA Patterns & Roles

## Purpose
Implement accessible interactive patterns using WAI-ARIA. Make custom widgets work correctly with assistive technologies.

## Core Rules

1. **First rule of ARIA: don't use ARIA.** Use native HTML elements when possible. <button> over <div role="button">. Native elements have built-in keyboard and screen reader support.
2. **Role + states + properties.** Every ARIA widget needs: role (what it is), states (current condition — expanded, selected), properties (relationships — labelledby, describedby).
3. **Keyboard interaction per pattern.** Follow WAI-ARIA Authoring Practices for each pattern. Tabs: arrow keys to switch. Dialog: Tab traps focus. Menu: arrow keys navigate.
4. **Live regions for dynamic content.** Use aria-live="polite" for non-urgent updates, "assertive" for critical ones. Screen readers announce changes automatically.
5. **Test with actual assistive tech.** ARIA support varies across screen readers. Test the specific patterns with NVDA/VoiceOver. Don't assume it works from code alone.

## Output Format
ARIA widget implementation with proper roles, states, keyboard handling, and screen reader testing notes.

## Things to Avoid
- role="button" when <button> works
- Changing roles dynamically (confuses screen readers)
- aria-hidden on focusable elements
` },
  { id: 'i18n-localization', name: 'Internationalization & Localization', category: 'frontend', description: 'Build multilingual apps with proper string extraction, RTL support, number/date formatting, and translation workflows.', tags: ['i18n', 'l10n', 'localization', 'translation'], downloads: 2560, badge: '', date: '2026-02-20', content: `---
name: Internationalization & Localization
trigger: When adding multi-language support to an application
version: 1.0.0
---

# Internationalization & Localization

## Purpose
Build applications that work in any language and locale. Proper i18n from the start is 10x cheaper than retrofitting.

## Core Rules

1. **Extract all user-facing strings.** No hardcoded text in components. Use message keys with i18n library (react-intl, i18next, vue-i18n).
2. **ICU MessageFormat for plurals and gender.** "You have {count, plural, one {# item} other {# items}}" handles pluralization rules for all languages.
3. **Intl API for formatting.** Use Intl.NumberFormat, Intl.DateTimeFormat, Intl.RelativeTimeFormat. They handle locale-specific formatting automatically.
4. **RTL support.** Use CSS logical properties (margin-inline-start vs margin-left). Set dir="rtl" on html. Test layout in both directions.
5. **Translation workflow.** JSON files per locale. Integration with translation management (Crowdin, Lokalise). Automated extraction and PR-based review.

## Output Format
i18n setup, message extraction config, translation file structure, and RTL CSS adjustments.

## Things to Avoid
- String concatenation for translations (breaks in most languages)
- Assuming all languages read left-to-right
- Hardcoded date/number formats
` },
  { id: 'dark-mode', name: 'Dark Mode Implementation', category: 'frontend', description: 'Implement dark mode with CSS custom properties, system preference detection, and smooth transitions.', tags: ['dark-mode', 'theming', 'css', 'user-preference'], downloads: 3450, badge: '', date: '2026-01-25', content: `---
name: Dark Mode Implementation
trigger: When implementing dark mode or theme switching
version: 1.0.0
---

# Dark Mode Implementation

## Purpose
Implement dark mode that respects user preferences, looks great, and transitions smoothly. More than just inverting colors.

## Core Rules

1. **CSS custom properties for theming.** Define --color-bg, --color-text, --color-surface etc. Toggle values by applying a class to <html>.
2. **Detect system preference.** Use prefers-color-scheme media query. Default to system preference. Let users override and persist their choice.
3. **Design dark-mode-first.** Don't just invert. Dark backgrounds need softer whites (not pure #FFF), adjusted shadows, and reduced contrast images.
4. **Persist user choice.** Save to localStorage. Apply class before first paint (script in <head>) to prevent flash of wrong theme.
5. **Smooth transitions.** Add transition: background-color 0.2s, color 0.2s to body. Disable during initial load to prevent flash animations.

## Output Format
Theme CSS variables, toggle component, persistence logic, and flash-prevention script.

## Things to Avoid
- Pure white text on pure black background (too harsh, use #E0E0E0 on #121212)
- Forgetting images and illustrations (they may need dark variants)
- Flash of light theme on page load
` },
  { id: 'bundle-optimization', name: 'Bundle Size Optimization', category: 'frontend', description: 'Reduce JavaScript bundle size with code splitting, tree shaking, lazy loading, and dependency analysis.', tags: ['bundle', 'performance', 'code-splitting', 'optimization'], downloads: 3780, badge: '', date: '2026-01-28', content: `---
name: Bundle Size Optimization
trigger: When optimizing JavaScript bundle size
version: 1.0.0
---

# Bundle Size Optimization

## Purpose
Ship less JavaScript to users. Every kilobyte impacts load time, especially on mobile. Measure, analyze, and optimize systematically.

## Core Rules

1. **Measure first.** Use webpack-bundle-analyzer, source-map-explorer, or Vite's built-in analysis. Know what's big before trying to make it smaller.
2. **Code split at route boundaries.** Lazy-load routes with React.lazy, import(), or framework-level splitting. Each page loads only its own code.
3. **Tree shake aggressively.** Use ES modules (import/export). Avoid barrel files that import everything. Mark packages as sideEffect-free in package.json.
4. **Replace heavy dependencies.** date-fns instead of moment.js. fetch instead of axios. Native Intl instead of numeral.js. Check bundle cost before installing.
5. **Dynamic imports for heavy features.** Load charts, editors, and PDF viewers on demand. The user who never opens the chart shouldn't download chart.js.

## Output Format
Bundle analysis report, optimization plan with expected savings, and implementation.

## Things to Avoid
- Importing entire libraries when you need one function
- Barrel files that defeat tree shaking
- Premature code splitting (don't split tiny chunks)
` },
  { id: 'core-web-vitals', name: 'Core Web Vitals Optimization', category: 'frontend', description: 'Optimize LCP, FID/INP, and CLS for excellent real-user performance and SEO rankings.', tags: ['performance', 'web-vitals', 'lcp', 'cls'], downloads: 4120, badge: 'popular', date: '2026-01-10', content: `---
name: Core Web Vitals Optimization
trigger: When optimizing Core Web Vitals or page performance
version: 1.0.0
---

# Core Web Vitals Optimization

## Purpose
Achieve good Core Web Vitals scores (LCP < 2.5s, INP < 200ms, CLS < 0.1) for better user experience and search rankings.

## Core Rules

1. **LCP: optimize the largest element.** Preload the hero image. Use fetchpriority="high" on the LCP element. Inline critical CSS. Server-side render above-the-fold content.
2. **INP: responsive to interaction.** Break long tasks (>50ms) with scheduler.yield() or setTimeout. Use CSS containment. Move heavy computation to Web Workers.
3. **CLS: no layout shifts.** Set explicit width and height on images/videos. Use aspect-ratio CSS. Reserve space for dynamic content. Don't inject content above the viewport.
4. **Fonts without flash.** Use font-display: optional for performance or swap with size-adjusted fallbacks. Preload critical fonts. Subset to used characters.
5. **Measure real users.** Lab metrics (Lighthouse) differ from field metrics (CrUX). Use web-vitals library to track real user experience. Fix p75, not just lab scores.

## Output Format
Performance audit with specific metric bottlenecks, optimization steps, and expected improvements.

## Things to Avoid
- Third-party scripts blocking the main thread
- Images without dimensions causing layout shift
- Lazy loading above-the-fold content
` },
  { id: 'image-optimization', name: 'Image Optimization', category: 'frontend', description: 'Optimize web images with modern formats, responsive sizes, lazy loading, and CDN-based transformations.', tags: ['images', 'performance', 'webp', 'responsive'], downloads: 2890, badge: '', date: '2026-02-08', content: `---
name: Image Optimization
trigger: When optimizing images for web performance
version: 1.0.0
---

# Image Optimization

## Purpose
Serve the right image at the right size in the right format. Images are typically the largest page assets.

## Core Rules

1. **Modern formats.** WebP for photographs (25-35% smaller than JPEG). AVIF for even better compression. Use <picture> with fallbacks.
2. **Responsive images.** Use srcset with width descriptors and sizes attribute. Let the browser choose the right size for the viewport and DPR.
3. **Lazy loading.** loading="lazy" on below-the-fold images. Never lazy-load the LCP image — use loading="eager" and fetchpriority="high".
4. **Image CDN for transforms.** Use Cloudinary, imgix, or Vercel Image Optimization. Serve exactly the right size, format, and quality per request.
5. **Right format for content type.** SVG for icons and logos. WebP/AVIF for photos. PNG only when transparency is needed and AVIF isn't supported.

## Output Format
Image optimization strategy, responsive image markup, and CDN configuration.

## Things to Avoid
- Serving 4000px images in 400px containers
- Using JPEG for simple graphics (use SVG)
- Missing width/height attributes (causes CLS)
` },
  { id: 'form-validation', name: 'Form Validation Patterns', category: 'frontend', description: 'Build user-friendly form validation with real-time feedback, accessibility, and proper error presentation.', tags: ['forms', 'validation', 'ux', 'accessibility'], downloads: 3340, badge: '', date: '2026-01-30', content: `---
name: Form Validation Patterns
trigger: When implementing form validation
version: 1.0.0
---

# Form Validation Patterns

## Purpose
Validate forms in a way that helps users succeed. Clear error messages, inline feedback, and accessible announcements.

## Core Rules

1. **Validate on blur, re-validate on change.** Don't validate while typing. Validate when the field loses focus. After an error is shown, re-validate on every keystroke to clear it immediately when fixed.
2. **Error messages say how to fix it.** "Email is required" is okay. "Enter a valid email address (e.g., name@example.com)" is better. Never just turn a field red.
3. **Accessible error handling.** Associate errors with fields via aria-describedby. Use aria-invalid="true" on invalid fields. Announce errors with aria-live region.
4. **Client + server validation.** Client validation for UX (instant feedback). Server validation for security (never trust the client). Both must agree.
5. **Use a form library.** React Hook Form, Formik, VeeValidate — they handle dirty tracking, submission state, and validation timing. Don't reinvent this.

## Output Format
Form component with validation schema, error display, and accessibility markup.

## Things to Avoid
- Validating every keystroke (frustrating and distracting)
- Clearing the form on validation error
- Red asterisks as the only required field indicator
` },
  { id: 'drag-and-drop', name: 'Drag and Drop UI', category: 'frontend', description: 'Implement accessible drag and drop with proper visual feedback, keyboard alternatives, and touch support.', tags: ['drag-drop', 'dnd', 'interaction', 'ui'], downloads: 2230, badge: '', date: '2026-02-25', content: `---
name: Drag and Drop UI
trigger: When implementing drag and drop functionality
version: 1.0.0
---

# Drag and Drop UI

## Purpose
Build drag and drop interfaces that work with mouse, touch, and keyboard. Provide clear visual feedback and accessible alternatives.

## Core Rules

1. **Use a library.** dnd-kit, @hello-pangea/dnd (React), SortableJS (vanilla). The HTML Drag and Drop API is inconsistent across browsers.
2. **Visual feedback at every stage.** Drag handle cursor, lift animation, drop zone highlights, placeholder for original position. Users need continuous feedback.
3. **Keyboard alternative.** Every drag operation must be achievable with keyboard. Space to pick up, arrows to move, Space to drop, Escape to cancel.
4. **Touch support.** Long press to initiate drag on touch devices. Prevent scroll interference. Auto-scroll near edges.
5. **Announce to screen readers.** Use aria-live to announce: "Item picked up", "Item moved to position 3", "Item dropped in position 3."

## Output Format
Drag and drop implementation with sortable list, droppable zones, and keyboard/screen reader support.

## Things to Avoid
- Drag and drop as the only way to reorder (provide arrows too)
- No visual indicator for drop zones
- Breaking scroll behavior on mobile
` },
  { id: 'virtual-scrolling', name: 'Virtual Scrolling & Windowing', category: 'frontend', description: 'Render large lists and tables efficiently using virtualization — only mount visible items.', tags: ['virtualization', 'performance', 'lists', 'windowing'], downloads: 2670, badge: '', date: '2026-02-12', content: `---
name: Virtual Scrolling & Windowing
trigger: When rendering large lists or tables
version: 1.0.0
---

# Virtual Scrolling & Windowing

## Purpose
Render thousands of items without DOM overload. Virtualization keeps only visible items in the DOM, enabling smooth scrolling with any list size.

## Core Rules

1. **Use a virtualization library.** @tanstack/virtual, react-window, or vue-virtual-scroller. Don't build from scratch — edge cases are numerous.
2. **Fixed vs variable height.** Fixed height items are much simpler and faster. Variable heights need measurement and caching. Start with fixed if possible.
3. **Overscan for smooth scrolling.** Render a few extra items above and below the viewport (5-10). This prevents blank flashes during fast scrolling.
4. **Keyboard navigation.** Scrolling must keep the focused item visible. Arrow keys move focus and scroll together. Don't break tab order.
5. **Search and scroll-to.** Implement scroll-to-index for search results and anchor links. Provide a way to jump to specific items in long lists.

## Output Format
Virtualized list/table with proper sizing, overscan, and keyboard navigation.

## Things to Avoid
- Rendering 10,000 DOM nodes (use virtualization)
- No loading indicator while items render
- Breaking browser search (Ctrl+F) without a custom search
` },
  { id: 'micro-frontends', name: 'Micro-Frontend Architecture', category: 'frontend', description: 'Build micro-frontends with Module Federation, single-spa, or iframe-based composition for team autonomy.', tags: ['micro-frontends', 'architecture', 'module-federation', 'scaling'], downloads: 1890, badge: 'new', date: '2026-03-20', content: `---
name: Micro-Frontend Architecture
trigger: When designing micro-frontend architecture
version: 1.0.0
---

# Micro-Frontend Architecture

## Purpose
Enable multiple teams to build and deploy frontend features independently. Micro-frontends bring microservice principles to the UI.

## Core Rules

1. **Choose the right composition.** Build-time (npm packages) for shared libraries. Runtime (Module Federation) for independent deployments. Server-side (edge-side includes) for static content.
2. **Shared design system.** All micro-frontends use the same component library. Version it independently. Breaking changes need coordinated updates.
3. **Communication via events.** Custom events or a shared event bus for cross-microfrontend communication. No direct imports between micro-frontends.
4. **Shared nothing architecture.** Each micro-frontend owns its state, routing segment, and API calls. Share only the component library and auth token.
5. **Performance budget per team.** Each micro-frontend has a bundle size budget. One team's bloat shouldn't slow down the whole app.

## Output Format
Architecture diagram, composition strategy, communication protocol, and deployment pipeline.

## Things to Avoid
- Shared global state across micro-frontends
- Different versions of React running simultaneously (bundle bloat)
- Over-engineering for small teams (monolith is fine for one team)
` },
  { id: 'storybook-components', name: 'Storybook Component Development', category: 'frontend', description: 'Build component libraries with Storybook — stories, controls, docs, visual testing, and design system integration.', tags: ['storybook', 'components', 'documentation', 'testing'], downloads: 3120, badge: '', date: '2026-02-18', content: `---
name: Storybook Component Development
trigger: When building a component library with Storybook
version: 1.0.0
---

# Storybook Component Development

## Purpose
Develop and document UI components in isolation. Storybook enables visual testing, interactive documentation, and consistent design systems.

## Core Rules

1. **One story per state.** Default, loading, error, empty, disabled. Each state is a separate story. Name them clearly: Default, WithError, Loading.
2. **Args for interactivity.** Use args/controls so viewers can manipulate props in the Storybook UI. Document prop types with TypeScript.
3. **Autodocs for documentation.** Use autodocs tag to generate docs pages from stories and JSDoc comments. Include usage examples in the docs.
4. **Decorators for context.** Use decorators to wrap stories in providers (theme, i18n, router). Global decorators for app-level context.
5. **Visual regression testing.** Connect Storybook to Chromatic or Percy. Every PR gets visual diffs of changed components. Catch unintended visual changes.

## Output Format
Story file with all component states, interactive controls, and documentation.

## Things to Avoid
- Stories that depend on external APIs (use mock data)
- One mega-story instead of individual state stories
- Missing dark mode stories
` },
  { id: 'data-tables', name: 'Data Table Component', category: 'frontend', description: 'Build powerful data tables with sorting, filtering, pagination, column resizing, and virtual scrolling.', tags: ['table', 'data-grid', 'sorting', 'filtering'], downloads: 3670, badge: '', date: '2026-01-14', content: `---
name: Data Table Component
trigger: When building a data table or data grid
version: 1.0.0
---

# Data Table Component

## Purpose
Build data tables that handle large datasets with sorting, filtering, pagination, and responsive behavior.

## Core Rules

1. **Use TanStack Table.** Headless table library that handles sorting, filtering, pagination, grouping. You control the UI, it controls the logic.
2. **Server-side for large datasets.** If > 10K rows, paginate and sort server-side. Send page, pageSize, sortBy, filters as query parameters.
3. **Column configuration.** Define columns as data: accessor function, header, cell renderer, sortable, filterable, resizable. Type-safe with generics.
4. **Responsive design.** Hide less-important columns on small screens. Or switch to card layout on mobile. Don't just horizontally scroll.
5. **Keyboard navigation.** Arrow keys between cells, Enter to edit, Tab to next column. Accessible headers with aria-sort.

## Output Format
Table component with column definitions, sorting/filtering handlers, and pagination.

## Things to Avoid
- Loading entire dataset into memory for large tables
- Custom table implementations when TanStack Table exists
- No loading state during data fetching
` },
  { id: 'rich-text-editor', name: 'Rich Text Editor Integration', category: 'frontend', description: 'Integrate rich text editors — TipTap, ProseMirror, Slate, or Lexical — with proper content handling.', tags: ['editor', 'rich-text', 'wysiwyg', 'content'], downloads: 2010, badge: '', date: '2026-03-05', content: `---
name: Rich Text Editor Integration
trigger: When adding a rich text editor to an application
version: 1.0.0
---

# Rich Text Editor Integration

## Purpose
Integrate a rich text editor that's reliable, extensible, and produces clean output. Choose the right editor for your needs.

## Core Rules

1. **Choose based on needs.** TipTap/ProseMirror for structured content. Slate for custom document models. Lexical for performance. Quill for simplicity.
2. **Schema-defined content.** Define exactly which elements and marks are allowed. Reject content that doesn't fit the schema. This prevents XSS and data quality issues.
3. **Separate content from rendering.** Store content as JSON or a document tree, not HTML. Render on output. This enables multi-format export.
4. **Toolbar follows selection.** Floating toolbar appears at selection. Fixed toolbar for heavy editing. Show only relevant options based on selection context.
5. **Collaborative editing considerations.** If multiplayer is needed, choose an editor with CRDT/OT support (TipTap with Yjs, Lexical with collaboration plugin).

## Output Format
Editor setup, schema definition, toolbar configuration, and content serialization.

## Things to Avoid
- Storing raw HTML from the editor (XSS risk)
- contenteditable without a framework (maintenance nightmare)
- Building a custom editor from scratch
` },
  { id: 'search-autocomplete', name: 'Search & Autocomplete UI', category: 'frontend', description: 'Build fast, accessible search with debounced input, keyboard navigation, and highlighted results.', tags: ['search', 'autocomplete', 'combobox', 'ux'], downloads: 2890, badge: '', date: '2026-02-22', content: `---
name: Search & Autocomplete UI
trigger: When building search or autocomplete functionality
version: 1.0.0
---

# Search & Autocomplete UI

## Purpose
Build search interfaces that are fast, accessible, and help users find what they need with minimal effort.

## Core Rules

1. **Debounce input.** Wait 200-300ms after the user stops typing before searching. Cancel pending requests when new input arrives. Use AbortController.
2. **Keyboard navigation.** Arrow keys to navigate results, Enter to select, Escape to close. Highlight the active result visually and with aria-activedescendant.
3. **ARIA combobox pattern.** role="combobox" on the input, role="listbox" on results, role="option" on each result. aria-expanded, aria-autocomplete="list".
4. **Highlight matching text.** Bold or highlight the portion of each result that matches the query. Helps users scan results quickly.
5. **Recent and popular suggestions.** Show recent searches and popular queries when the input is focused but empty. Helps cold-start the search.

## Output Format
Search component with debounced input, results list, keyboard navigation, and ARIA attributes.

## Things to Avoid
- Searching on every keystroke without debouncing
- No keyboard navigation in results
- Dropdown that covers important content without dismiss option
` },
  { id: 'error-boundaries', name: 'Error Boundary Patterns', category: 'frontend', description: 'Implement React error boundaries with graceful fallbacks, error reporting, and recovery mechanisms.', tags: ['error-handling', 'react', 'resilience', 'boundaries'], downloads: 2340, badge: '', date: '2026-02-28', content: `---
name: Error Boundary Patterns
trigger: When implementing error boundaries in React
version: 1.0.0
---

# Error Boundary Patterns

## Purpose
Prevent a single component error from crashing the entire application. Show helpful fallback UIs and enable recovery.

## Core Rules

1. **Granular boundaries.** Don't wrap the entire app in one error boundary. Wrap each independent section — sidebar, main content, widgets — separately.
2. **Useful fallback UI.** Show what went wrong (in user terms), a retry button, and a way to navigate away. Not just "Something went wrong."
3. **Report errors.** Send caught errors to your error tracking service (Sentry, Bugsnag). Include component stack trace and user context.
4. **Reset on navigation.** Reset error boundaries when the route changes. Use key={location.pathname} or a reset callback tied to navigation.
5. **Suspense + Error Boundary together.** Wrap async components in both Suspense (for loading) and ErrorBoundary (for errors). They're complementary.

## Output Format
ErrorBoundary component with fallback UI, error reporting, retry mechanism, and reset logic.

## Things to Avoid
- One giant error boundary around the whole app
- Fallback UIs that can also throw errors (infinite loop)
- Silently catching errors without reporting
` },
  { id: 'toast-notifications', name: 'Toast & Notification System', category: 'frontend', description: 'Build an accessible notification system with proper stacking, timing, and screen reader announcements.', tags: ['toast', 'notifications', 'alerts', 'ux'], downloads: 2120, badge: '', date: '2026-03-08', content: `---
name: Toast & Notification System
trigger: When building a toast or notification system
version: 1.0.0
---

# Toast & Notification System

## Purpose
Show non-blocking feedback messages that inform without interrupting. Toasts must be accessible and not overwhelm users.

## Core Rules

1. **Use aria-live regions.** Toasts must be announced to screen readers. Use role="status" for info, role="alert" for errors. Don't create new live regions per toast.
2. **Auto-dismiss with exceptions.** Success toasts auto-dismiss after 3-5 seconds. Error toasts persist until dismissed. Action-required toasts persist.
3. **Stack management.** Show max 3-5 toasts at once. New toasts push old ones. Oldest auto-dismiss when max is reached. Stack from the bottom.
4. **Consistent positioning.** Pick one corner and stick with it. Bottom-right for general notifications. Top-center for form validation.
5. **Undo pattern.** For destructive actions, show a toast with undo button instead of a confirmation dialog. Faster UX, fewer interruptions.

## Output Format
Toast provider, useToast hook, toast component with variants (success, error, warning, info).

## Things to Avoid
- Toasts for critical errors (use inline errors or dialogs)
- Too many simultaneous toasts
- Toasts that cover interactive content
` },
  { id: 'modal-dialog', name: 'Modal & Dialog Patterns', category: 'frontend', description: 'Build accessible modal dialogs with focus trapping, scroll locking, and proper escape handling.', tags: ['modal', 'dialog', 'overlay', 'accessibility'], downloads: 2780, badge: '', date: '2026-02-03', content: `---
name: Modal & Dialog Patterns
trigger: When implementing modal dialogs or overlays
version: 1.0.0
---

# Modal & Dialog Patterns

## Purpose
Build modal dialogs that are accessible, handle focus correctly, and don't trap users. Use the native <dialog> element when possible.

## Core Rules

1. **Use native <dialog>.** The HTML dialog element handles focus trapping, Escape key, and backdrop automatically. Use .showModal() method.
2. **Focus management.** On open: focus the first interactive element (or the dialog itself). On close: return focus to the trigger element.
3. **Scroll lock.** Prevent background scrolling when the dialog is open. Use overflow: hidden on body. Restore on close. Account for scrollbar width jump.
4. **Dismiss patterns.** Escape key closes. Clicking backdrop closes (for non-critical dialogs). Always provide a visible close button.
5. **ARIA labeling.** aria-labelledby pointing to the dialog title. aria-describedby pointing to the description if present. role="dialog" (automatic with <dialog>).

## Output Format
Dialog component with trigger, focus management, scroll lock, and ARIA attributes.

## Things to Avoid
- Nested modals (use a flow within one modal instead)
- Modals for simple confirmations (use inline patterns)
- Losing focus position when modal closes
` },
  { id: 'chart-components', name: 'Chart & Data Visualization', category: 'frontend', description: 'Build interactive charts with D3, Chart.js, Recharts, or Visx — choosing the right library and patterns.', tags: ['charts', 'visualization', 'd3', 'graphs'], downloads: 2450, badge: '', date: '2026-02-16', content: `---
name: Chart & Data Visualization
trigger: When building charts or data visualizations
version: 1.0.0
---

# Chart & Data Visualization

## Purpose
Create effective data visualizations. Choose the right chart type, library, and interaction patterns for your data story.

## Core Rules

1. **Chart type matches data.** Line for trends over time. Bar for comparisons. Scatter for correlations. Pie only for parts-of-whole (and prefer donut).
2. **Choose the right library.** Chart.js/Recharts for standard charts (fast). D3 for custom/complex visualizations (flexible). Visx for React + D3 hybrid.
3. **Responsive charts.** Use ResizeObserver or container queries. Redraw on container resize, not just window resize. Simplify on small screens.
4. **Accessible charts.** Provide data table alternative. Use aria-label on SVG. Meaningful colors (don't rely on color alone — add patterns or labels).
5. **Interaction patterns.** Tooltips on hover/touch. Click to drill down. Zoom and pan for dense data. Legend toggles visibility.

## Output Format
Chart component with data binding, responsive sizing, tooltips, and accessibility.

## Things to Avoid
- 3D charts (distort data perception)
- Too many data series in one chart
- Missing axis labels and legends
` },
  { id: 'file-upload', name: 'File Upload Component', category: 'frontend', description: 'Build robust file upload UIs with drag-and-drop, progress tracking, validation, and chunked uploads.', tags: ['upload', 'files', 'drag-drop', 'progress'], downloads: 2670, badge: '', date: '2026-03-10', content: `---
name: File Upload Component
trigger: When building a file upload interface
version: 1.0.0
---

# File Upload Component

## Purpose
Build a reliable file upload experience with drag-and-drop, progress feedback, and proper validation.

## Core Rules

1. **Drag-and-drop zone.** Large, visible drop area. Show visual feedback on dragenter/dragover. Accept dropped files and trigger upload.
2. **Validate before upload.** Check file type, size, and count client-side before uploading. Show immediate errors for invalid files.
3. **Progress indicator.** Show upload progress per file (XMLHttpRequest onprogress or fetch with ReadableStream). Show overall progress for multiple files.
4. **Chunked upload for large files.** Break large files into chunks (5-10MB). Upload in parallel. Resume from last successful chunk on failure.
5. **Preview before upload.** Show image thumbnails, file name, and size. Allow removing files from the queue before upload starts.

## Output Format
Upload component with drop zone, file list, progress bars, and validation.

## Things to Avoid
- No file size limits (server will reject eventually)
- Losing upload progress on page navigation
- No cancel button for in-progress uploads
` },
  { id: 'skeleton-loading', name: 'Skeleton Loading States', category: 'frontend', description: 'Design skeleton screens that reduce perceived load time and improve user experience during data fetching.', tags: ['skeleton', 'loading', 'perceived-performance', 'ux'], downloads: 2230, badge: '', date: '2026-03-12', content: `---
name: Skeleton Loading States
trigger: When implementing loading states for data-driven UI
version: 1.0.0
---

# Skeleton Loading States

## Purpose
Show skeleton screens during data loading. They reduce perceived load time by giving users a preview of the content layout.

## Core Rules

1. **Match the content layout.** Skeletons should mirror the exact shape and position of the real content. Text lines, image placeholders, button shapes.
2. **Animate subtly.** Use a shimmer/pulse animation moving left to right. This signals "loading" more clearly than static gray boxes.
3. **Show immediately.** Display skeletons as soon as the component mounts. No delay, no spinner-then-skeleton. Instant skeleton.
4. **Transition smoothly.** Fade or crossfade from skeleton to real content. Avoid layout jumps — skeleton and content should be the same size.
5. **Don't block interaction.** Navigation and other non-dependent UI should remain interactive during loading. Only the loading section shows a skeleton.

## Output Format
Skeleton component matching content layout, with shimmer animation and smooth transition.

## Things to Avoid
- Showing skeletons for < 200ms (flash of skeleton)
- Skeleton shapes that don't match actual content
- Spinners instead of skeletons for content areas
` },
  { id: 'angular-patterns', name: 'Angular Modern Patterns', category: 'frontend', description: 'Build Angular applications with signals, standalone components, new control flow, and RxJS best practices.', tags: ['angular', 'signals', 'standalone', 'rxjs'], downloads: 2780, badge: '', date: '2026-02-26', content: `---
name: Angular Modern Patterns
trigger: When building Angular applications
version: 1.0.0
---

# Angular Modern Patterns

## Purpose
Build modern Angular (17+) applications using signals, standalone components, and the new template syntax for simpler, more performant apps.

## Core Rules

1. **Standalone components.** No NgModules needed. Use standalone: true and import dependencies directly in the component. Simpler dependency management.
2. **Signals for reactivity.** Use signal() for reactive state, computed() for derived values, effect() for side effects. Simpler than RxJS for synchronous state.
3. **New control flow.** Use @if, @for, @switch in templates instead of *ngIf, *ngFor. Built-in track for @for improves change detection.
4. **RxJS for async streams.** Keep RxJS for HTTP calls, WebSockets, and event streams. Use toSignal() to bridge observables to signals.
5. **Inject instead of constructor DI.** Use inject() function for dependency injection. Works in standalone components and functions, not just classes.

## Output Format
Angular components with standalone imports, signal-based state, and new control flow syntax.

## Things to Avoid
- NgModules for new code (use standalone)
- RxJS for simple synchronous state (use signals)
- Manual subscriptions without takeUntilDestroyed()
` },
  { id: 'astro-framework', name: 'Astro Content Sites', category: 'frontend', description: 'Build fast content-focused sites with Astro — islands architecture, content collections, and zero-JS by default.', tags: ['astro', 'islands', 'content', 'static'], downloads: 2010, badge: 'new', date: '2026-03-25', content: `---
name: Astro Content Sites
trigger: When building content-focused websites with Astro
version: 1.0.0
---

# Astro Content Sites

## Purpose
Build fast content websites with Astro. Ship zero JavaScript by default, hydrate interactive components on demand with islands architecture.

## Core Rules

1. **Zero JS by default.** Astro components render to HTML with no client-side JavaScript. Add interactivity only where needed.
2. **Islands architecture.** Use client:load, client:idle, client:visible directives to hydrate interactive components. Each island is independently hydrated.
3. **Content collections.** Use content/ directory with schema validation (Zod). Type-safe frontmatter. Built-in collection queries.
4. **Bring your framework.** Use React, Vue, Svelte, or Solid components within Astro. Mix frameworks on the same page if needed.
5. **Static by default, dynamic when needed.** Pre-render at build time. Use server endpoints for dynamic data. Hybrid mode for mixed static/dynamic.

## Output Format
Astro project structure with layouts, pages, content collections, and interactive islands.

## Things to Avoid
- client:load on everything (defeats the purpose)
- Heavy frameworks for static content (use Astro components)
- Ignoring content collections for blog/docs sites
` },
  { id: 'canvas-webgl', name: 'Canvas & WebGL Graphics', category: 'frontend', description: 'Build 2D canvas games, data visualizations, and 3D WebGL scenes with proper rendering and animation loops.', tags: ['canvas', 'webgl', '2d', '3d', 'graphics'], downloads: 1560, badge: '', date: '2026-03-18', content: `---
name: Canvas & WebGL Graphics
trigger: When building canvas-based graphics or WebGL scenes
version: 1.0.0
---

# Canvas & WebGL Graphics

## Purpose
Build performant 2D and 3D graphics for the web using Canvas API and WebGL/Three.js.

## Core Rules

1. **Animation loop with requestAnimationFrame.** Use rAF for smooth 60fps animation. Calculate delta time for frame-rate independent movement.
2. **Offscreen canvas for heavy work.** Use OffscreenCanvas and Web Workers for intensive rendering. Keeps the main thread responsive.
3. **Three.js for 3D.** Don't write raw WebGL shaders unless you need to. Three.js handles cameras, lights, materials, and the render pipeline.
4. **Pixel ratio awareness.** Multiply canvas dimensions by devicePixelRatio for sharp rendering on retina displays. Set CSS size separately from canvas resolution.
5. **Cleanup resources.** Dispose geometries, materials, and textures when no longer needed. GPU memory leaks are hard to debug.

## Output Format
Canvas/WebGL setup with animation loop, event handling, and cleanup.

## Things to Avoid
- Canvas on retina displays without devicePixelRatio handling (blurry)
- Allocating objects inside the render loop (GC pressure)
- Forgetting to dispose Three.js resources
` },
  { id: 'svg-manipulation', name: 'SVG Manipulation & Animation', category: 'frontend', description: 'Create and animate SVGs for icons, illustrations, charts, and interactive graphics.', tags: ['svg', 'animation', 'icons', 'graphics'], downloads: 1890, badge: '', date: '2026-03-02', content: `---
name: SVG Manipulation & Animation
trigger: When working with SVG graphics or animations
version: 1.0.0
---

# SVG Manipulation & Animation

## Purpose
Use SVG for scalable, accessible, and animatable graphics. From icon systems to complex interactive visualizations.

## Core Rules

1. **Inline SVG for interaction.** Inline SVGs can be styled with CSS, animated, and made interactive. <img src="file.svg"> blocks all of this.
2. **viewBox for scaling.** Always set viewBox. Omit width/height for fluid scaling. viewBox defines the coordinate system; CSS controls the rendered size.
3. **CSS animations for simple motion.** Animate SVG properties (fill, stroke, transform) with CSS transitions and @keyframes. Simpler and more performant than SMIL.
4. **GSAP for complex animation.** Use GSAP (GreenSock) for timeline-based SVG animations. Handles cross-browser quirks and provides easing options.
5. **Optimize SVG files.** Use SVGO to remove metadata, simplify paths, and minimize file size. Inline only small SVGs; external files for large/complex ones.

## Output Format
Optimized SVG markup with proper viewBox, accessible labels, and animation.

## Things to Avoid
- Huge SVG files with unnecessary metadata
- Text in SVGs without proper fallbacks
- SMIL animations (deprecated, poor support)
` },
  { id: 'client-side-routing', name: 'Client-Side Routing', category: 'frontend', description: 'Implement client-side routing with code splitting, route guards, transitions, and scroll restoration.', tags: ['routing', 'spa', 'navigation', 'history-api'], downloads: 2340, badge: '', date: '2026-02-07', content: `---
name: Client-Side Routing
trigger: When implementing client-side routing
version: 1.0.0
---

# Client-Side Routing

## Purpose
Build smooth, fast navigation in single-page apps. Handle route matching, code splitting, guards, and scroll behavior correctly.

## Core Rules

1. **Lazy load route components.** React.lazy, defineAsyncComponent (Vue), loadChildren (Angular). Each route loads only its code on demand.
2. **Route guards for auth.** Check authentication/authorization before rendering protected routes. Redirect to login if unauthorized. Don't flash protected content.
3. **Scroll restoration.** Scroll to top on navigation. Restore scroll position on back/forward. Use ScrollRestoration component (React Router) or manual scroll management.
4. **Handle 404s.** Catch-all route for unmatched paths. Show a helpful 404 page with navigation options. Don't redirect to home silently.
5. **URL as source of truth.** Sync filters, pagination, and search to URL params. Users can share, bookmark, and refresh without losing state.

## Output Format
Router setup with lazy routes, guards, scroll restoration, and 404 handling.

## Things to Avoid
- Loading all route code upfront
- Breaking the back button
- Client-side redirects that hurt SEO
` },
  { id: 'websocket-ui', name: 'Real-Time UI Updates', category: 'frontend', description: 'Build real-time UIs with WebSocket, SSE, or polling — handling optimistic updates and conflict resolution.', tags: ['real-time', 'websocket', 'sse', 'live-updates'], downloads: 2120, badge: '', date: '2026-02-13', content: `---
name: Real-Time UI Updates
trigger: When building real-time or live-updating interfaces
version: 1.0.0
---

# Real-Time UI Updates

## Purpose
Build UIs that update in real-time. Choose the right transport (WebSocket, SSE, polling) and handle the UI patterns correctly.

## Core Rules

1. **Choose the right transport.** WebSocket for bidirectional (chat, collaboration). SSE for server-to-client streams (notifications, feeds). Polling as fallback only.
2. **Optimistic updates.** Show the change immediately, sync in background. Revert on failure. Makes the UI feel instant even with network latency.
3. **Merge remote updates.** When server state arrives, merge with local state. Don't overwrite user's in-progress edits. Conflict resolution strategy needed.
4. **Connection state indicator.** Show connected/disconnected status. Queue messages when offline. Replay on reconnection.
5. **Rate limit UI updates.** Batch rapid updates (requestAnimationFrame or debounce). Don't re-render the entire list on every new message.

## Output Format
Real-time connection manager, state synchronization logic, and optimistic update patterns.

## Things to Avoid
- Re-rendering the entire UI on every update
- No offline handling
- Losing data during reconnection
` },
  { id: 'infinite-scroll', name: 'Infinite Scroll Implementation', category: 'frontend', description: 'Build infinite scroll with Intersection Observer, proper loading states, and back-button preservation.', tags: ['infinite-scroll', 'pagination', 'performance', 'ux'], downloads: 2450, badge: '', date: '2026-02-23', content: `---
name: Infinite Scroll Implementation
trigger: When implementing infinite scroll or load-more patterns
version: 1.0.0
---

# Infinite Scroll Implementation

## Purpose
Load content progressively as the user scrolls. Infinite scroll must handle loading states, errors, and back-button navigation.

## Core Rules

1. **Intersection Observer.** Use IntersectionObserver on a sentinel element near the bottom. Triggers load when visible. Much better than scroll event listeners.
2. **Loading and end states.** Show a spinner during fetch. Show "no more items" when all data is loaded. Handle error with retry button.
3. **URL and scroll position.** Sync current page/cursor to URL params. On back-navigation, restore scroll position and loaded items.
4. **Virtual scrolling for large lists.** Combine infinite scroll with virtualization for 1000+ items. Only DOM-mount visible items.
5. **Provide a manual alternative.** Show a "Load more" button alongside infinite scroll. Some users prefer explicit pagination. Accessibility requires it.

## Output Format
Infinite scroll hook/component with Intersection Observer, loading states, and URL sync.

## Things to Avoid
- Scroll event listeners (use Intersection Observer)
- No way to reach the footer (trapped by infinite scroll)
- Losing position on back-navigation
` },
  { id: 'design-tokens', name: 'Design Tokens Implementation', category: 'frontend', description: 'Implement design tokens — from Figma to code — with CSS custom properties and theme generation.', tags: ['design-tokens', 'theming', 'css-variables', 'design-system'], downloads: 1890, badge: '', date: '2026-03-22', content: `---
name: Design Tokens Implementation
trigger: When implementing design tokens or theme systems
version: 1.0.0
---

# Design Tokens Implementation

## Purpose
Bridge design and development with design tokens. Single source of truth for colors, spacing, typography across platforms.

## Core Rules

1. **Token hierarchy.** Global tokens (blue-500) → Semantic tokens (color-primary) → Component tokens (button-bg). Only semantic tokens in component code.
2. **CSS custom properties as runtime.** Use --color-primary: var(--blue-500). Tokens change at runtime for theming. No build step needed.
3. **Sync from Figma.** Use Figma Tokens plugin or Style Dictionary. Figma exports → token JSON → CSS/JS/iOS/Android. Automate in CI.
4. **Naming convention.** category-property-variant-state: color-bg-surface-hover. Consistent naming makes tokens discoverable and predictable.
5. **Type scale with custom properties.** --font-size-sm, --font-size-base, --font-size-lg with line-height pairs. Use rem units for accessibility.

## Output Format
Token definition files, CSS custom property output, and theme switching mechanism.

## Things to Avoid
- Hard-coded values in components (use tokens)
- Tokens for every possible value (token bloat)
- Mismatched tokens between design and code
` },
  { id: 'component-library-publishing', name: 'Component Library Publishing', category: 'frontend', description: 'Build and publish a React/Vue/Angular component library with proper bundling, tree shaking, and documentation.', tags: ['component-library', 'npm', 'bundling', 'publishing'], downloads: 1670, badge: 'new', date: '2026-04-01', content: `---
name: Component Library Publishing
trigger: When publishing a UI component library
version: 1.0.0
---

# Component Library Publishing

## Purpose
Publish a component library that's easy to install, tree-shakeable, and well-documented. Make consumption seamless for other teams.

## Core Rules

1. **ESM and CJS dual output.** Build both formats. Use package.json exports field for module resolution. ESM for tree shaking, CJS for compatibility.
2. **Individual component exports.** Import { Button } from 'your-lib' should only bundle Button, not the entire library. Avoid barrel files that import everything.
3. **Peer dependencies.** React, Vue, etc. should be peerDependencies, not bundled. This prevents duplicate framework instances.
4. **CSS strategy.** Ship CSS separately or use CSS-in-JS that tree shakes. Document how to import styles. Support custom theming.
5. **Comprehensive documentation.** Storybook for interactive examples. README for quick start. TypeScript types auto-generated. Changelog for versions.

## Output Format
Package with build config, exports field, peer deps, and documentation setup.

## Things to Avoid
- Bundling React/Vue with the library
- No tree shaking (importing Button loads every component)
- Breaking changes without major version bumps
` },
  { id: 'font-loading', name: 'Web Font Loading Strategy', category: 'frontend', description: 'Load web fonts without layout shifts, invisible text, or performance penalties using modern loading strategies.', tags: ['fonts', 'performance', 'loading', 'typography'], downloads: 1780, badge: '', date: '2026-03-14', content: `---
name: Web Font Loading Strategy
trigger: When optimizing web font loading
version: 1.0.0
---

# Web Font Loading Strategy

## Purpose
Load custom fonts without blocking rendering, causing layout shifts, or showing invisible text.

## Core Rules

1. **font-display: swap or optional.** swap shows fallback immediately, swaps when loaded (may cause reflow). optional gives up after brief invisibility (no reflow, may not load).
2. **Preload critical fonts.** <link rel="preload" as="font" crossorigin> for the primary font. Only preload 1-2 most-used fonts. Don't preload every weight.
3. **Size-adjusted fallbacks.** Use size-adjust, ascent-override, descent-override on the fallback font to match the custom font's metrics. Minimizes layout shift.
4. **Subset fonts.** Use unicode-range to load only needed character sets. Latin subset for English sites. Use Google Fonts &subset= parameter.
5. **Self-host for performance.** Download from Google Fonts and self-host. Eliminates DNS lookup and external dependency. Use woff2 format.

## Output Format
@font-face declarations, preload tags, fallback stack, and font-display strategy.

## Things to Avoid
- Loading 10 font weights upfront
- font-display: block (invisible text while loading)
- External font services without preconnect
` },
  { id: 'responsive-design', name: 'Responsive Design Patterns', category: 'frontend', description: 'Build responsive layouts with fluid typography, container queries, and mobile-first progressive enhancement.', tags: ['responsive', 'mobile-first', 'container-queries', 'fluid'], downloads: 3890, badge: '', date: '2026-01-06', content: `---
name: Responsive Design Patterns
trigger: When building responsive layouts
version: 1.0.0
---

# Responsive Design Patterns

## Purpose
Build layouts that work beautifully from mobile to ultrawide. Use modern CSS features to minimize breakpoint-specific code.

## Core Rules

1. **Mobile-first.** Write base styles for mobile. Add complexity with min-width media queries. Mobile is the baseline, not an afterthought.
2. **Fluid typography.** Use clamp(1rem, 2.5vw, 1.5rem) for font sizes that scale smoothly between breakpoints. No jumps, no media queries needed.
3. **Container queries.** Use @container for component-level responsiveness. Components respond to their container width, not the viewport.
4. **Intrinsic layouts.** Use min(), max(), clamp(), fit-content(), minmax() with Grid/Flexbox. Let content determine layout where possible.
5. **Breakpoints from content.** Set breakpoints where the layout breaks, not at device widths. Content-driven breakpoints adapt to any screen.

## Output Format
Responsive CSS with fluid scales, container queries, and meaningful breakpoints.

## Things to Avoid
- Device-specific breakpoints (320px, 768px, 1024px)
- Hiding content on mobile instead of redesigning
- Fixed widths that overflow on small screens
` },
  { id: 'keyboard-nav', name: 'Keyboard Navigation', category: 'frontend', description: 'Implement complete keyboard navigation with proper focus management, roving tabindex, and shortcut keys.', tags: ['keyboard', 'accessibility', 'focus', 'navigation'], downloads: 1890, badge: '', date: '2026-03-06', content: `---
name: Keyboard Navigation
trigger: When implementing keyboard navigation
version: 1.0.0
---

# Keyboard Navigation

## Purpose
Make every interactive element reachable and operable via keyboard. Essential for accessibility and power-user productivity.

## Core Rules

1. **Logical tab order.** Tab moves through interactive elements in visual order. Use tabindex="0" to make custom elements focusable. Never use tabindex > 0.
2. **Roving tabindex for groups.** In toolbars, tabs, and menus: one item has tabindex="0", rest have tabindex="-1". Arrow keys move focus within the group.
3. **Focus indicators always visible.** Never outline: none without a custom focus style. Use :focus-visible for keyboard-only focus rings.
4. **Skip navigation link.** "Skip to main content" link as the first focusable element. Visible on focus, hidden otherwise.
5. **Keyboard shortcuts.** Document them. Don't conflict with browser/screen reader shortcuts. Use Ctrl/Cmd+key. Provide a way to view all shortcuts.

## Output Format
Focus management implementation, tab order audit, and keyboard shortcut documentation.

## Things to Avoid
- Removing focus outlines without replacement
- Focus traps (except in modals)
- Keyboard shortcuts that conflict with assistive technology
` },
];
