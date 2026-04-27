export const FRONTEND_SKILLS = [
  { id: 'react-hooks-mastery', name: 'React Hooks Mastery', category: 'frontend', description: 'Master all React hooks — useState, useEffect, useRef, useMemo, useCallback, and custom hooks — with proper patterns.', tags: ['react', 'hooks', 'state', 'effects'], downloads: 7120, badge: 'popular', date: '2026-01-05', content: `---
name: React Hooks Mastery
trigger: When writing React components with hooks
version: 1.0.0
---

# React Hooks Mastery

## Purpose
Master every React hook to write components that are performant, readable, and free of subtle bugs. Hooks are the foundational primitive of modern React, and misusing them leads to memory leaks, stale closures, infinite re-renders, and brittle UIs. Understanding the mental model behind hooks — particularly the closure-based execution model and dependency tracking — is essential for any production React application.

## When to Trigger
- Building new React functional components that manage state or side effects
- Refactoring class components to functional components with hooks
- Debugging stale closure bugs, infinite re-render loops, or memory leaks in hook-based code
- Creating reusable logic that needs to be shared across multiple components

## Context Gathering
Before starting, check:
- Which version of React is the project using (16.8+, 18, 19) since hook behavior varies across versions
- Does the project use a linter with eslint-plugin-react-hooks and the exhaustive-deps rule enabled
- Are there existing custom hooks in the codebase that should be reused or extended
- Is the component tree using React.memo, Suspense, or concurrent features that affect hook behavior

## Core Rules

1. **useState for simple state.** Use for primitive values and simple objects that update independently. For complex state logic with multiple sub-values or when the next state depends on the previous state, switch to useReducer. Never mutate state directly because React relies on reference equality to detect changes.
2. **useEffect for synchronization.** Effects sync React state with external systems such as the DOM, APIs, timers, and third-party libraries. They are not for computing derived state — use useMemo instead. Every effect should have a single, clear purpose described by a comment.
3. **Dependency arrays must be complete.** Include every value from the component scope that the effect reads or calls. The ESLint exhaustive-deps rule is mandatory because missing dependencies cause stale closure bugs that are extremely difficult to debug in production.
4. **useCallback for stable references.** Only wrap functions in useCallback when passing to React.memo children, using in other hooks dependency arrays, or passing to third-party libraries that compare references. Premature memoization adds complexity without benefit.
5. **Custom hooks for reuse.** Extract stateful logic into use* hooks that compose naturally. Each custom hook should do one thing and return a clear interface. Name them descriptively (useLocalStorage, useDebounce, useMediaQuery) so their purpose is immediately obvious.
6. **useRef for mutable values.** Use useRef for values that need to persist across renders without triggering re-renders, such as DOM references, interval IDs, and previous values. Never read or write .current during rendering — only in effects and event handlers.
7. **useMemo for expensive computations.** Wrap computationally expensive derivations in useMemo to avoid recalculating on every render. Profile first to confirm the computation is actually expensive — premature memoization obscures code for no measurable gain.
8. **useReducer for complex state transitions.** When state updates depend on multiple pieces of state or require complex logic, useReducer makes transitions explicit and testable. Reducers are pure functions that can be unit tested outside of React.
9. **Cleanup functions prevent memory leaks.** Every useEffect that creates a subscription, timer, or event listener must return a cleanup function. Use AbortController for fetch calls so in-flight requests are cancelled when the component unmounts or dependencies change.
10. **Avoid hook calls in conditions or loops.** Hooks must be called in the same order every render. Conditional logic goes inside the hook, not around it. This rule exists because React tracks hooks by call order, not by name.

## Output Format
React functional component with properly structured hooks in the correct call order, complete dependency arrays, cleanup functions for all side effects, and clear separation between state, derived values, effects, and event handlers.

## Examples

### Example 1: Data Fetching with Cleanup
**Prompt:** "Fetch user data when the userId prop changes"
Use useEffect with an AbortController to cancel in-flight requests when userId changes or the component unmounts. Store the result in useState and handle loading/error states. The dependency array contains only userId, and the cleanup function calls controller.abort().

## Advanced Techniques
- **useEffectEvent (React 19)** — Extract non-reactive logic from effects so dependency arrays stay minimal without suppressing the linter
- **useSyncExternalStore for external state** — Subscribe to browser APIs (matchMedia, online status, localStorage) with tear-safe reads that work correctly in concurrent mode
- **Lazy initialization with useState** — Pass a function to useState (useState(() => expensiveInit())) to avoid running the initializer on every render
- **Custom hook composition** — Build complex hooks by composing simpler custom hooks, keeping each one focused and independently testable

## Common Mistakes
- Using useEffect to derive state from props when useMemo or direct computation in the render body would suffice, causing unnecessary render cycles
- Omitting the dependency array entirely on useEffect, which runs the effect after every single render and often causes infinite loops with state setters
- Wrapping every function in useCallback regardless of whether the reference stability matters, adding cognitive overhead without performance benefit
- Reading stale state inside a setTimeout or event listener closure because the value was captured at the time the closure was created, not at read time
- Forgetting to return the cleanup function from useEffect, causing memory leaks from lingering subscriptions, timers, or event listeners
` },
  { id: 'react-server-components', name: 'React Server Components', category: 'frontend', description: 'Build with React Server Components — understanding the server/client boundary, data fetching, and streaming patterns.', tags: ['react', 'rsc', 'server-components', 'nextjs'], downloads: 4890, badge: 'popular', date: '2026-02-01', content: `---
name: React Server Components
trigger: When building with Next.js App Router or React Server Components
version: 1.0.0
---

# React Server Components

## Purpose
React Server Components (RSC) represent a fundamental shift in how React applications are architected, allowing components to execute on the server and send only their rendered output to the client. This dramatically reduces JavaScript bundle sizes, eliminates client-side data fetching waterfalls, and enables direct access to backend resources like databases and file systems from within component code. Understanding the server/client boundary is critical because mistakes lead to hydration errors, bloated bundles, and broken interactivity.

## When to Trigger
- Building new applications with Next.js App Router or any RSC-compatible framework
- Migrating existing client-rendered React apps to a server-first architecture
- Optimizing bundle size by moving data-fetching and rendering logic to the server
- Implementing data-heavy pages where most content is read-only and does not need client interactivity

## Context Gathering
Before starting, check:
- Which framework and version supports RSC in this project (Next.js 13.4+, Waku, or custom RSC setup)
- What data sources the components need to access (databases, APIs, file system, CMS)
- Which components genuinely need client-side interactivity (event handlers, state, browser APIs)
- Whether the deployment target supports streaming (Node.js, Edge Runtime, or static export)

## Core Rules

1. **Server by default.** Every component is a server component unless explicitly marked with 'use client'. Keep the client boundary as low as possible in the component tree because everything above a 'use client' directive stays on the server, reducing the JavaScript shipped to the browser.
2. **Data fetching in server components.** Use async/await directly in server components to fetch data at the component level. There is no need for useEffect, loading state hooks, or client-side data libraries. This eliminates request waterfalls and moves latency to the server where connections are faster.
3. **'use client' boundary rules.** Client components cannot import server components directly because server code cannot be serialized and sent to the browser. Instead, pass server components as children or props (the "donut pattern") to compose server and client code correctly.
4. **Streaming with Suspense.** Wrap slow server components in Suspense boundaries so the application shell renders immediately while slow data streams in progressively. This provides instant visual feedback and significantly improves perceived performance.
5. **Server Actions for mutations.** Use 'use server' functions for form submissions and data mutations. They execute on the server but can be called from client components, providing type-safe RPC without manual API routes.
6. **Serializable props only.** Data crossing the server/client boundary must be JSON-serializable. Functions, class instances, Dates, Maps, and Sets cannot be passed as props from server to client components. Plan your data shapes accordingly.
7. **Cache and deduplicate requests.** React automatically deduplicates fetch requests within a single render pass. Use the cache() function for non-fetch data sources. Understand the difference between request-time caching and build-time static generation.
8. **Minimize client component scope.** Extract the smallest interactive piece into a client component and keep the surrounding content as a server component. A 'use client' button inside a server-rendered article is better than making the entire article a client component.
9. **Error boundaries per section.** Place error.tsx boundaries around independent sections so a database failure in the sidebar does not crash the main content area. Each Suspense boundary should have a corresponding error boundary.
10. **Understand revalidation.** Server component output can be cached and revalidated on a timer (revalidate: 60) or on demand (revalidatePath, revalidateTag). Choose the right strategy based on how frequently your data changes.

## Output Format
React components with explicit server/client boundaries, async data fetching in server components, Suspense boundaries around slow sections, proper serializable prop interfaces, and Server Actions for mutations. Include comments marking where the server/client boundary exists.

## Examples

### Example 1: Product Page with Interactive Cart
**Prompt:** "Build a product detail page that fetches product data from the database and has an Add to Cart button"
The ProductPage server component fetches product data with async/await directly. The static content (title, description, images, specs) remains in the server component. Only the AddToCartButton is a 'use client' component, receiving the productId as a serializable prop. A Server Action handles the cart mutation.

## Advanced Techniques
- **Parallel data fetching** — Start multiple async operations simultaneously in a server component rather than sequentially, or use multiple Suspense boundaries to stream independent sections in parallel
- **Partial prerendering** — Combine static shells with dynamic holes that stream in, giving users instant static content with personalized dynamic sections
- **Server Component composition** — Pass server components as children through client component wrappers to maintain server rendering while adding client interactivity around them
- **Progressive enhancement with Server Actions** — Forms using Server Actions work without JavaScript enabled, then enhance with client-side validation and optimistic updates when JS is available

## Common Mistakes
- Adding 'use client' to every component out of habit, which defeats the entire purpose of RSC and ships unnecessary JavaScript to the browser
- Fetching data in client components with useEffect when the component could simply be a server component with direct async data access
- Passing non-serializable values (functions, Dates, class instances) as props across the server/client boundary, causing cryptic serialization errors
- Creating a single massive Suspense boundary around the entire page instead of granular boundaries that allow independent streaming of different sections
- Importing server-only packages (database clients, fs, crypto) in client components, which either fails at build time or leaks sensitive server code to the bundle
` },
  { id: 'nextjs-app-router', name: 'Next.js App Router Patterns', category: 'frontend', description: 'Build production Next.js apps with App Router — layouts, loading states, error boundaries, and parallel routes.', tags: ['nextjs', 'app-router', 'react', 'fullstack'], downloads: 5340, badge: 'popular', date: '2026-01-12', content: `---
name: Next.js App Router Patterns
trigger: When building with Next.js App Router
version: 1.0.0
---

# Next.js App Router Patterns

## Purpose
Build production-grade Next.js applications using the App Router, which replaces the Pages Router with a fundamentally different architecture based on React Server Components, nested layouts, and streaming. The App Router leverages file-system conventions to define routes, layouts, loading states, and error boundaries, enabling applications that are fast by default with minimal configuration. Mastering these conventions is critical because incorrect usage leads to full-page client rendering, broken caching, and poor user experience.

## When to Trigger
- Starting a new Next.js project with the App Router (Next.js 13.4+)
- Migrating an existing Pages Router application to the App Router
- Implementing complex route structures with nested layouts, parallel routes, or intercepting routes
- Optimizing an existing App Router application for performance, SEO, or caching

## Context Gathering
Before starting, check:
- Which version of Next.js is the project running, since features like Partial Prerendering require specific versions
- What rendering strategy is needed for each route (static, dynamic, streaming, ISR)
- Does the project use middleware for auth, redirects, or A/B testing that interacts with routing
- What data sources and caching strategies are in place (fetch cache, unstable_cache, revalidation)

## Core Rules

1. **File-system routing conventions.** page.tsx defines a route, layout.tsx provides shared UI, loading.tsx creates automatic Suspense fallbacks, error.tsx sets up error boundaries, and not-found.tsx handles 404s. These conventions eliminate boilerplate and make the route structure immediately visible from the file tree.
2. **Nested layouts persist across navigation.** Layouts wrap child routes and do not re-render when navigating between sibling routes. Place shared UI like navigation, sidebars, and footers in layouts. This architectural pattern avoids redundant rendering and maintains state like scroll position in navigation components.
3. **Parallel routes for complex UIs.** Use @slot folders (e.g., @dashboard, @analytics) for dashboard-style UIs where multiple sections load independently with their own loading and error states. Each slot can have its own loading.tsx and error.tsx, enabling truly independent UI sections.
4. **Metadata API for SEO.** Export a static metadata object or a dynamic generateMetadata function for page-specific SEO. Dynamic metadata receives params and searchParams, enabling titles like "Product: Widget | My Store". This handles title templates, OG images, canonical URLs, and structured data.
5. **Route handlers for APIs.** Use route.ts files in the app/ directory for API endpoints that return NextResponse. Colocate API routes with the features that use them. Route handlers support all HTTP methods and can stream responses.
6. **Intercepting routes for modals.** Use (.) and (..) conventions to intercept navigation and show content in a modal while preserving the shareable URL. When the modal URL is loaded directly, it renders as a full page. This pattern is ideal for photo galleries and detail views.
7. **Route groups for organization.** Use (groupName) folders to organize routes without affecting the URL structure. Group by feature ((marketing), (app), (auth)) and apply different layouts to each group.
8. **Static vs dynamic rendering.** Routes are static by default unless they use dynamic functions (cookies(), headers(), searchParams). Use generateStaticParams for dynamic routes that should be pre-rendered. Understand when and why Next.js switches from static to dynamic.
9. **Caching strategy per route.** Configure revalidation timing with export const revalidate = 3600 or per-fetch revalidation. Use revalidatePath and revalidateTag for on-demand revalidation triggered by mutations. Incorrect caching is the most common source of stale data bugs.
10. **Middleware for cross-cutting concerns.** Use middleware.ts for authentication checks, redirects, geolocation routing, and A/B testing. Middleware runs on the Edge Runtime before the request reaches the route, so keep it lightweight and avoid heavy computation.

## Output Format
Next.js app directory structure with properly organized file conventions, nested layouts, loading.tsx and error.tsx files at appropriate boundaries, server components for data fetching, and metadata exports for SEO. Include comments explaining rendering strategy choices.

## Examples

### Example 1: Dashboard with Parallel Routes
**Prompt:** "Build a dashboard with independently loading analytics, recent orders, and user activity sections"
Create a layout with @analytics, @orders, and @activity parallel route slots. Each slot has its own page.tsx (server component fetching data), loading.tsx (skeleton), and error.tsx (retry UI). The layout arranges slots in a grid, and each section streams in independently as its data resolves.

## Advanced Techniques
- **Partial Prerendering (PPR)** — Combine a static shell with dynamic holes that stream in, delivering instant static content while personalized sections load asynchronously
- **generateStaticParams with fallback** — Pre-render known pages at build time while allowing new pages to be generated on-demand and cached for subsequent requests
- **Server Actions with revalidation** — Pair form mutations with revalidatePath or revalidateTag to automatically refresh cached data after a write operation
- **Intercepting routes for preview modals** — Show a quick preview modal when clicking a list item while preserving the deep-link URL that renders the full page on direct navigation

## Common Mistakes
- Putting 'use client' in layout files, which forces all child components to be client-rendered and eliminates the benefits of server components for the entire subtree
- Fetching data in useEffect inside client components when the same data could be fetched directly in a server component with zero client JavaScript
- Ignoring loading.tsx files, which causes jarring page transitions where the entire page goes blank during navigation instead of showing a skeleton
- Misunderstanding caching defaults and serving stale data because fetch results are cached by default and revalidation was not configured
- Placing all routes at the top level instead of using route groups and nested layouts, resulting in duplicated UI code and unnecessary re-renders
` },
  { id: 'vue-composition', name: 'Vue 3 Composition API', category: 'frontend', description: 'Build Vue 3 applications with the Composition API, reactivity system, and composables for clean code reuse.', tags: ['vue', 'composition-api', 'reactivity', 'composables'], downloads: 3560, badge: '', date: '2026-01-20', content: `---
name: Vue 3 Composition API
trigger: When building Vue 3 applications
version: 1.0.0
---

# Vue 3 Composition API

## Purpose
Write clean, maintainable Vue 3 applications using the Composition API, which organizes code by logical concern rather than by option type. The Composition API enables composables — reusable stateful functions that replace mixins — and provides fine-grained reactivity control that scales from simple forms to complex real-time dashboards. Understanding Vue's reactivity system (Proxy-based tracking of getters and setters) is essential because it determines when and why your UI updates.

## When to Trigger
- Building new Vue 3 applications or components from scratch
- Migrating Vue 2 Options API code to Vue 3 Composition API
- Creating reusable composables to share logic across components
- Debugging reactivity issues where the UI does not update as expected

## Context Gathering
Before starting, check:
- Is the project using Vue 3.3+ which supports defineOptions, generic components, and improved type inference
- Does the project use TypeScript, and are component props and emits properly typed
- Are there existing composables in the project that follow established naming and return conventions
- Which state management solution is in use (Pinia, Vuex, or composable-based stores)

## Core Rules

1. **script setup for components.** Use <script setup> for less boilerplate and better TypeScript inference. Use defineProps for typed props, defineEmits for typed events, and defineExpose for public API. This syntax is the recommended default for all new Vue 3 components.
2. **ref vs reactive.** Use ref() for primitives, values you reassign, and any value you pass to composables. Use reactive() for objects you mutate in place. Access ref values with .value in script but not in templates. Consistency matters — most teams standardize on ref() for everything because it is more predictable.
3. **Composables for reuse.** Extract stateful logic into use* functions that return reactive refs and methods. Composables replace mixins with clear input/output contracts, explicit dependencies, and full TypeScript support. Each composable should focus on a single concern.
4. **Computed for derived state.** Use computed() instead of watching a source and manually updating a target. Computed values cache automatically, update lazily when dependencies change, and clearly express that a value is derived. They are the primary tool for keeping templates clean.
5. **Watch carefully.** watchEffect runs immediately and automatically tracks every reactive dependency accessed during execution. watch is explicit about what to track and provides old/new values. Use flush: 'post' when the watcher needs to read updated DOM, and flush: 'sync' only when absolutely necessary.
6. **Provide/inject for dependency injection.** Use provide() and inject() for deeply nested component communication without prop drilling. Type the injection key with InjectionKey<T> for type safety. Always provide a default value or throw a meaningful error when inject returns undefined.
7. **Lifecycle hooks in setup.** Use onMounted, onUnmounted, onBeforeUpdate within setup for lifecycle management. These replace the Options API lifecycle methods and can be called multiple times for different concerns, keeping related logic grouped together.
8. **Template refs with ref().** Declare template refs as const el = ref<HTMLElement | null>(null) and bind with ref="el" in the template. Access the DOM element in onMounted or later — it is null during setup. This is the correct pattern for direct DOM access in Composition API.
9. **Pinia for global state.** Use Pinia as the standard Vue 3 state management solution. Define stores with defineStore using the Composition API syntax (setup stores). Pinia integrates with Vue DevTools, supports SSR, and provides type-safe access to state.
10. **Async composables with Suspense.** Composables that return promises can integrate with Vue Suspense boundaries. Use async setup or return a promise from the composable to trigger Suspense loading states automatically.

## Output Format
Vue Single File Components with script setup, properly typed props and emits, composables in separate files with clear return interfaces, computed properties for derived state, and watchers only where side effects are genuinely needed. Include TypeScript types throughout.

## Examples

### Example 1: Search with Debounced API Call
**Prompt:** "Build a search input that fetches results from an API with debouncing"
Create a useSearch composable that accepts a reactive query ref, debounces it with a useDebounce composable, and fetches results using watchEffect. The composable returns results (ref), isLoading (ref), and error (ref). The component uses script setup with defineProps for placeholder text and v-model on the input bound to the query ref.

## Advanced Techniques
- **Generic components with script setup** — Use generic="true" attribute on script setup to create type-safe wrapper components that infer types from props
- **Composable factories** — Create functions that return composables with preconfigured options, enabling reuse with different configurations across the application
- **Shallow reactivity for performance** — Use shallowRef and shallowReactive for large objects where you only need to track top-level changes, avoiding deep proxy overhead
- **effectScope for cleanup** — Group multiple effects and computed properties in an effectScope that can be stopped at once, useful in composables that create many reactive subscriptions

## Common Mistakes
- Destructuring reactive objects returned from reactive(), which breaks reactivity because the destructured values are no longer Proxy-wrapped — use toRefs() or storeToRefs() instead
- Mixing Options API and Composition API in the same component, which creates confusion about where state lives and makes the component harder to maintain
- Deep watching large objects with watch(obj, handler, { deep: true }) when only specific nested paths need tracking, causing unnecessary callback executions
- Forgetting .value when reading or writing ref values in script, which is the most common source of "why isn't my UI updating" bugs for developers new to Vue 3
- Creating watchers that trigger state updates which trigger more watchers, causing infinite reactive loops that freeze the browser
` },
  { id: 'svelte-sveltekit', name: 'Svelte & SvelteKit', category: 'frontend', description: 'Build fast web apps with Svelte 5 runes, SvelteKit routing, server-side rendering, and form actions.', tags: ['svelte', 'sveltekit', 'runes', 'ssr'], downloads: 2780, badge: 'new', date: '2026-03-15', content: `---
name: Svelte & SvelteKit
trigger: When building with Svelte or SvelteKit
version: 1.0.0
---

# Svelte & SvelteKit

## Purpose
Build high-performance web applications with Svelte's unique compile-time approach, which eliminates the virtual DOM and produces surgically precise DOM updates. SvelteKit provides the full-stack framework layer with file-based routing, server-side rendering, form actions, and deployment adapter flexibility. Svelte 5's runes system introduces a more explicit and powerful reactivity model that scales from simple widgets to complex applications while maintaining Svelte's signature developer experience.

## When to Trigger
- Starting a new web application project where performance and bundle size are top priorities
- Building content-driven sites, dashboards, or interactive tools with SvelteKit
- Migrating from Svelte 4 reactive declarations ($:) to Svelte 5 runes ($state, $derived, $effect)
- Implementing progressive enhancement patterns where applications should work without JavaScript

## Context Gathering
Before starting, check:
- Is the project using Svelte 5 (runes) or Svelte 4 (reactive declarations), since the reactivity syntax is fundamentally different
- What deployment target is being used (Node.js, Vercel, Cloudflare, static) because SvelteKit adapters differ significantly
- Does the project need SSR, client-side only, or a hybrid approach with per-route rendering modes
- Are there existing Svelte component libraries (Skeleton UI, DaisyUI, Melt UI) already in use that dictate component patterns

## Core Rules

1. **Runes for reactivity (Svelte 5).** Use $state for reactive variables, $derived for computed values, and $effect for side effects. Runes replace the old $: reactive declaration syntax with explicit, fine-grained reactivity that works outside of components, in .svelte.ts files, and in classes.
2. **SvelteKit routing.** File-based routing lives in src/routes/. +page.svelte defines pages, +layout.svelte provides shared UI, +server.ts creates API endpoints, and +page.server.ts handles server-side data loading and form actions. The file naming convention makes the application structure immediately clear.
3. **Load functions for data.** Use +page.server.ts load functions for server-side data fetching that runs before the page renders. Return data as props to the page component. Handle errors with the error() helper, and use depends() for fine-grained invalidation.
4. **Form actions for mutations.** Use +page.server.ts actions for form submissions with built-in progressive enhancement — forms work without JavaScript and enhance with client-side behavior when JS is available. Use enhance action for automatic form state handling.
5. **Minimal bundle by design.** Svelte compiles components to imperative JavaScript with no runtime framework overhead. Keep components focused and let the compiler generate optimized update code. The less abstraction you add, the better the compiler can optimize.
6. **Snippet blocks for reusable template fragments.** Use {#snippet name()} blocks to define reusable template portions within a component. Snippets replace slots for many use cases and can be passed as props to child components for render delegation.
7. **$props() for component inputs.** Use let { propName, ...rest } = $props() in Svelte 5 instead of export let. This provides destructuring with defaults, rest props spreading, and better TypeScript integration in a single pattern.
8. **Server hooks for middleware.** Use hooks.server.ts handle function for authentication, logging, and request transformation that runs before every server request. Sequence multiple hooks with the sequence helper for clean separation of concerns.
9. **Environment variables with $env.** Access server-only secrets with $env/static/private and public values with $env/static/public. SvelteKit prevents accidental exposure of server secrets to client code at build time.
10. **Preloading and prefetching.** Use data-sveltekit-preload-data on links to start loading data on hover. This makes navigation feel instant because the load function completes before the user clicks.

## Output Format
Svelte 5 components with runes-based reactivity, SvelteKit route files with load functions and form actions, properly typed props, and progressive enhancement patterns. Include TypeScript types and indicate which files are server-only.

## Examples

### Example 1: CRUD Feature with Form Actions
**Prompt:** "Build a todo list with add, toggle, and delete using SvelteKit form actions"
The +page.server.ts exports a load function that fetches todos from the database and named actions (create, toggle, delete) that mutate them. The +page.svelte uses form elements with method="POST" and action="?/create" etc., enhanced with use:enhance for optimistic updates. No client-side fetch calls or API routes needed.

## Advanced Techniques
- **Universal vs server load functions** — Use +page.ts for data that can run on both server and client (enabling client-side navigation without server round-trips), and +page.server.ts for data requiring secrets or database access
- **Streaming with promises** — Return nested promises from load functions to stream non-critical data after the initial page render, keeping the critical path fast
- **$effect.pre for pre-update logic** — Run effects before the DOM updates when you need to capture pre-update measurements like scroll positions
- **Custom stores as rune classes** — Create reusable reactive state with classes that use $state fields, providing encapsulated state management without a separate state library

## Common Mistakes
- Performing manual DOM manipulation instead of letting Svelte's compiler handle updates, which breaks the reactivity contract and causes stale or duplicated DOM nodes
- Building large monolithic components instead of splitting into focused sub-components, which makes the code harder to reason about and prevents Svelte from optimizing updates granularly
- Fetching data on the client with onMount/fetch when a server load function would provide data before render, avoiding loading spinners and content flashes
- Forgetting that $effect callbacks run after DOM updates by default, so reading DOM measurements requires $effect.pre instead
- Using $state for values derived from other state when $derived would automatically track dependencies and avoid synchronization bugs
` },
  { id: 'css-grid-mastery', name: 'CSS Grid Layout Mastery', category: 'frontend', description: 'Build complex, responsive layouts with CSS Grid — template areas, auto-flow, subgrid, and container queries.', tags: ['css', 'grid', 'layout', 'responsive'], downloads: 4230, badge: 'popular', date: '2026-01-08', content: `---
name: CSS Grid Layout Mastery
trigger: When building complex layouts with CSS Grid
version: 1.0.0
---

# CSS Grid Layout Mastery

## Purpose
CSS Grid is the most powerful layout system available in CSS, enabling two-dimensional control over both rows and columns simultaneously. It replaces float-based hacks, complex Flexbox nesting, and JavaScript-driven layout libraries with a declarative, browser-native approach. Mastering Grid — including template areas, auto-placement, subgrid, and intrinsic sizing — allows you to build any layout from simple card grids to complex dashboard compositions without media query overload or fragile positioning tricks.

## When to Trigger
- Building page-level layouts with headers, sidebars, content areas, and footers
- Creating responsive card grids, image galleries, or product listings
- Designing dashboard layouts with multiple independently-sized panels
- Aligning content across nested components using subgrid

## Context Gathering
Before starting, check:
- What browser support is required, since subgrid needs Safari 16+, Chrome 117+, and Firefox 71+
- Is the layout primarily two-dimensional (Grid) or single-axis (Flexbox), since using the wrong tool creates unnecessary complexity
- Does the design require items to align across nested containers, which is the key use case for subgrid
- Are there existing grid utility classes in the project (Tailwind grid, Bootstrap grid) that should be leveraged or replaced

## Core Rules

1. **Grid for 2D, Flexbox for 1D.** Use CSS Grid when you need simultaneous control over rows and columns. Use Flexbox for single-axis distribution within grid cells. They complement each other — Grid for the page layout, Flexbox for component internals. Using Grid for a simple horizontal nav bar is overkill.
2. **Template areas for readability.** Use grid-template-areas with named areas for complex layouts because the visual pattern in your code directly mirrors the visual result. A developer reading "header header" / "sidebar main" / "footer footer" instantly understands the layout without tracing grid-column/grid-row numbers.
3. **fr units for flexibility.** Use fr units for proportional track sizing that distributes available space. Use minmax(0, 1fr) when content inside a track might overflow (fr defaults to minmax(auto, 1fr) which can prevent shrinking). Use auto for tracks that should size to their content.
4. **Auto-fill and auto-fit for responsive grids.** repeat(auto-fill, minmax(250px, 1fr)) creates a responsive grid that wraps items without any media queries. auto-fit collapses empty tracks so items stretch to fill the row. Choose auto-fill when you want consistent track sizes and auto-fit when items should expand.
5. **Subgrid for cross-component alignment.** Use subgrid when nested grid items need to align with the parent grid tracks. This is perfect for card layouts where headers, content, and footers must align across cards regardless of content length.
6. **Named lines for semantic placement.** Define named grid lines with [name] syntax in grid-template-columns/rows. Place items with grid-column: content-start / content-end. Named lines make placement self-documenting and resilient to track count changes.
7. **Implicit grid control.** Use grid-auto-rows and grid-auto-columns to define sizing for tracks created by auto-placement. Set grid-auto-flow: dense to fill gaps left by larger items, which is ideal for masonry-like photo galleries.
8. **Gap instead of margins.** Use gap (row-gap, column-gap) for consistent spacing between grid items. Unlike margins, gap never creates unwanted spacing on the outer edges, eliminating the need for negative margin hacks.
9. **Alignment at grid and item level.** Use justify-items/align-items on the container for default alignment, and justify-self/align-self on individual items for exceptions. Place-items and place-self are shorthand that set both axes in one declaration.
10. **Container queries with Grid.** Combine CSS Grid with @container queries so grid layouts adapt to their container size, not the viewport. This makes grid-based components truly reusable in any context — sidebars, modals, or full-width sections.

## Output Format
CSS Grid definitions with explicit template areas or column/row definitions, responsive patterns using auto-fill/auto-fit, proper gap spacing, and fallback strategies for older browsers. Include both the container grid properties and item placement rules.

## Examples

### Example 1: Dashboard Layout with Sidebar
**Prompt:** "Build a responsive dashboard layout with a collapsible sidebar, header, and main content area"
Define grid-template-areas on the container as "header header" / "sidebar main" / "sidebar main" with the sidebar column set to minmax(200px, 250px) and the main column to 1fr. On small screens, use a media query to switch to a single column layout where the sidebar stacks above the content. The sidebar collapse toggles the sidebar column between its defined width and 0fr.

## Advanced Techniques
- **Masonry layout with grid** — Use grid-template-rows: masonry (experimental) or combine auto-placement with grid-auto-flow: dense to approximate masonry behavior without JavaScript
- **Grid animation** — Animate grid-template-columns and grid-template-rows for smooth layout transitions when panels expand, collapse, or rearrange
- **Overlapping grid items** — Place multiple items in the same grid cell using identical grid-column/grid-row values, then control stacking with z-index for layered card designs
- **Responsive grid breakpoints with clamp** — Use grid-template-columns: repeat(auto-fill, minmax(clamp(200px, 30%, 400px), 1fr)) for grids that adapt their minimum track size based on the container width

## Common Mistakes
- Using fixed pixel widths for grid tracks instead of fr, minmax, or auto, which creates layouts that break at different viewport sizes
- Nesting multiple grids when subgrid would allow child items to align with the parent grid tracks, resulting in misaligned content across cards
- Over-relying on media queries for responsive grids when auto-fill/auto-fit with minmax handles the responsiveness intrinsically
- Forgetting that fr distributes available space after fixed and auto tracks are sized, so mixing fr with percentage widths can produce unexpected results
- Ignoring the implicit grid by not setting grid-auto-rows, causing dynamically added rows to have unpredictable heights
` },
  { id: 'css-animations', name: 'CSS Animations & Transitions', category: 'frontend', description: 'Create smooth, performant animations using CSS transitions, keyframes, and the Web Animations API.', tags: ['css', 'animations', 'transitions', 'motion'], downloads: 3120, badge: '', date: '2026-02-05', content: `---
name: CSS Animations & Transitions
trigger: When implementing UI animations or transitions
version: 1.0.0
---

# CSS Animations & Transitions

## Purpose
Build smooth, performant animations that enhance user experience by providing visual feedback, guiding attention, and communicating state changes. Poorly implemented animations cause jank (dropped frames below 60fps), accessibility issues, and battery drain on mobile devices. Understanding which CSS properties are GPU-composited, how the browser rendering pipeline works, and when to use transitions versus keyframes versus the Web Animations API is essential for creating motion that feels polished rather than distracting.

## When to Trigger
- Adding hover, focus, or active state transitions to interactive elements
- Implementing entrance and exit animations for modals, menus, or page transitions
- Creating loading indicators, skeleton shimmer effects, or progress animations
- Building complex multi-step animation sequences or choreographed UI motion

## Context Gathering
Before starting, check:
- Does the project have existing motion/animation conventions or a motion design system with defined easing curves and durations
- What is the target audience — do users likely have reduced-motion preferences or low-end devices that struggle with animations
- Is the View Transitions API available and appropriate for page or element transitions in this project
- Are there existing animation libraries in use (Framer Motion, GSAP, Animate.css) that define how motion should be implemented

## Core Rules

1. **Animate only transform and opacity.** These two properties are composited by the GPU without triggering layout recalculation or paint. Animating width, height, top, left, margin, or padding forces the browser to recalculate layout for the entire subtree on every frame, causing visible jank.
2. **Transitions for state changes.** Use CSS transitions for hover, focus, active, and class-toggle state changes. Specify the exact property being transitioned rather than transition: all, which can accidentally animate properties you did not intend. Keep UI feedback durations between 150-300ms.
3. **Keyframes for complex sequences.** Use @keyframes for multi-step animations, looping effects, entrance/exit animations, and any motion with intermediate states. Define the animation on a class that gets added/removed, giving you JavaScript control over when the animation plays.
4. **Respect prefers-reduced-motion.** Wrap decorative animations in @media (prefers-reduced-motion: no-preference). For functional animations (a collapsing accordion), reduce duration rather than eliminating motion entirely. This is not optional — it is an accessibility requirement.
5. **will-change sparingly.** Only add will-change to elements that will animate within the next ~200ms. Remove it after the animation completes. Each will-change: transform creates a new compositor layer that consumes GPU memory, so overuse degrades performance instead of helping.
6. **Easing curves define personality.** Use ease-out for entrances (elements arriving), ease-in for exits (elements leaving), and ease-in-out for state changes (elements morphing). Linear easing feels mechanical and robotic — custom cubic-bezier curves add polish.
7. **View Transitions API for page changes.** Use document.startViewTransition() for smooth page transitions in SPAs. Assign view-transition-name on elements that should animate independently across page states. This replaces complex FLIP animation logic.
8. **Animation performance profiling.** Use Chrome DevTools Performance panel to verify animations run at 60fps. Check for layout thrashing (purple bars) and excessive paint (green bars). Enable the rendering FPS meter for real-time monitoring.
9. **Stagger for lists and groups.** When animating multiple elements, stagger their start times with animation-delay or CSS custom properties (--delay: calc(var(--index) * 50ms)). Staggered entrances feel natural and help users parse grouped content.
10. **Hardware acceleration boundaries.** Use transform: translateZ(0) or contain: layout paint to promote elements to their own compositor layer when will-change is not appropriate. Understand that every promoted layer has a memory cost.

## Output Format
CSS animation and transition declarations with proper timing functions, GPU-friendly properties, prefers-reduced-motion media queries, and performance-conscious will-change usage. Include both the animation definitions and the trigger conditions (class toggles, pseudo-state selectors).

## Examples

### Example 1: Modal Entrance and Exit
**Prompt:** "Animate a modal dialog opening and closing with backdrop fade"
The backdrop uses a transition on opacity from 0 to 1 (150ms ease-out). The modal itself uses a keyframe animation combining opacity: 0 to 1 with transform: scale(0.95) to scale(1) over 200ms with ease-out. For the exit, reverse the easing (ease-in) and reduce the duration to 150ms. Wrap both in prefers-reduced-motion that reduces to a simple opacity fade.

## Advanced Techniques
- **FLIP technique for layout animations** — Calculate First position, Last position, Invert with transform, and Play the animation to smoothly animate elements between layout positions without triggering layout recalculation
- **Scroll-driven animations** — Use animation-timeline: scroll() to tie animations to scroll progress, creating parallax effects and scroll-triggered reveals without JavaScript
- **CSS motion path** — Use offset-path and offset-distance to animate elements along SVG paths for creative motion like orbiting icons or flowing particle effects
- **Spring physics with CSS** — Approximate spring animations using cubic-bezier(0.34, 1.56, 0.64, 1) for a natural bounce, or use the linear() easing function for precise spring curve matching

## Common Mistakes
- Animating layout-triggering properties (width, height, top, left, margin, padding) which force expensive layout recalculations on every animation frame
- Using animation durations longer than 500ms for UI feedback, which makes the interface feel sluggish and unresponsive to user actions
- Adding decorative motion that serves no communicative purpose, increasing cognitive load and creating barriers for users with vestibular disorders
- Applying transition: all instead of specifying exact properties, which accidentally animates color, background, and other properties during theme switches or state changes
- Forgetting to test animations on low-end mobile devices where GPU memory is limited and frame rates drop below 30fps
` },
  { id: 'tailwind-patterns', name: 'Tailwind CSS Patterns', category: 'frontend', description: 'Write maintainable Tailwind CSS with component extraction, custom utilities, and responsive design patterns.', tags: ['tailwind', 'css', 'utility-first', 'design-system'], downloads: 5670, badge: 'popular', date: '2026-01-15', content: `---
name: Tailwind CSS Patterns
trigger: When styling with Tailwind CSS
version: 1.0.0
---

# Tailwind CSS Patterns

## Purpose
Write maintainable, scalable Tailwind CSS that balances utility-first speed with component-level organization. Tailwind eliminates the naming problem of traditional CSS and co-locates styles with markup, but without discipline it degenerates into unreadable class strings and inconsistent design. Mastering Tailwind means knowing when to extract components, how to customize the configuration for your design system, and how to leverage advanced features like group states, container queries, and dark mode for production-quality interfaces.

## When to Trigger
- Styling any component or page in a project that uses Tailwind CSS
- Setting up a new Tailwind project or customizing tailwind.config.js for a design system
- Refactoring repeated utility patterns into reusable component abstractions
- Implementing responsive layouts, dark mode, or interactive states with Tailwind variants

## Context Gathering
Before starting, check:
- Which version of Tailwind is installed (v3 vs v4), since v4 uses CSS-based configuration instead of tailwind.config.js
- Does the project have a design system with defined tokens (colors, spacing, typography) that should map to the Tailwind config
- Are there existing component abstractions (React/Vue components, @apply classes) and what extraction pattern does the team prefer
- Is the project using any Tailwind plugins (typography, forms, container-queries) that provide additional utilities

## Core Rules

1. **Extract component classes when repeated.** If the same utility combination appears 3+ times, extract to a framework component (React/Vue component), an @apply class, or a Tailwind plugin utility. Framework components are preferred because they encapsulate both markup structure and styling together.
2. **Responsive mobile-first.** Unprefixed classes apply to all screen sizes (mobile baseline). Add sm:, md:, lg:, xl: prefixes for progressively larger screens. Always design the mobile layout first and enhance for desktop — never the reverse.
3. **Custom design tokens in config.** Extend the theme with brand colors, spacing scale, font families, and border radii using semantic names (primary, surface, muted) rather than literal color names (blue-500). This makes theme changes a single config update rather than a project-wide find-and-replace.
4. **Group hover/focus states.** Use group and group-hover: for parent-triggered states (e.g., hovering a card highlights its title). Use peer and peer-checked: for sibling-triggered states (e.g., a checked checkbox changes the label style). These patterns eliminate JavaScript for common interactive styling.
5. **Dark mode with class strategy.** Use the dark: variant with class-based switching applied to the html element. Detect system preference with matchMedia('(prefers-color-scheme: dark)'), allow user override, and persist the choice in localStorage. Apply the class in a blocking script in <head> to prevent flash.
6. **Tailwind v4 CSS-based configuration.** In Tailwind v4, configuration moves to CSS with @theme directives instead of tailwind.config.js. Define custom values with @theme { --color-primary: #3b82f6; } and reference them with utilities automatically. Understand which config approach your version uses.
7. **Arbitrary values sparingly.** Use bracket notation (w-[137px], bg-[#1da1f2]) only when the design system does not have a matching token. Frequent arbitrary values indicate the config needs extending with proper theme values.
8. **Component variants with CVA or TV.** Use class-variance-authority (CVA) or tailwind-variants (TV) for components with multiple variants (size, color, state). These libraries provide type-safe variant APIs that keep Tailwind class logic organized and composable.
9. **Prose plugin for content.** Use the @tailwindcss/typography plugin for rich text content (blog posts, documentation, CMS content). The prose class applies sensible typographic defaults to raw HTML without requiring utility classes on every element.
10. **Purge and performance.** Tailwind's JIT compiler only generates CSS for classes actually used in your code. Ensure content paths in the config include all files that contain Tailwind classes, including component libraries and MDX files, so no utilities are missed.

## Output Format
Tailwind-styled markup with responsive variants, hover/focus states, dark mode support, and proper component extraction. Include tailwind.config.js customizations when design tokens are involved and note any plugins required.

## Examples

### Example 1: Reusable Button with Variants
**Prompt:** "Create a button component with primary, secondary, and ghost variants in small, medium, and large sizes"
Define a Button component using class-variance-authority (CVA) with variant and size props. Each variant maps to a set of Tailwind classes: primary uses bg-primary text-white hover:bg-primary/90, secondary uses bg-secondary text-secondary-foreground, and ghost uses hover:bg-accent. Sizes adjust padding and text size. The base class includes shared styles like rounded-md font-medium transition-colors focus-visible:ring-2.

## Advanced Techniques
- **Container queries with Tailwind** — Use the @tailwindcss/container-queries plugin with @container and @lg: @md: @sm: variants so components respond to their container width, not the viewport
- **Tailwind merge for conditional classes** — Use tailwind-merge (twMerge) when combining class strings to ensure conflicting utilities resolve correctly (e.g., a passed className overrides the default padding)
- **Animation utilities** — Define custom animations in the config with keyframes and animation properties, then apply them as utilities like animate-fade-in or animate-slide-up
- **Dynamic theming with CSS variables** — Map Tailwind colors to CSS custom properties (--primary: 220 90% 56%) and use hsl(var(--primary)) in the config for runtime theme switching without rebuilding CSS

## Common Mistakes
- Writing extremely long class strings (20+ classes) without extracting them into a component or @apply block, making the markup unreadable and unmaintainable
- Overusing @apply in global CSS for everything, which defeats the purpose of utility-first CSS and recreates the problems of traditional CSS (naming, specificity, dead code)
- Hard-coding color values, spacing, and font sizes with arbitrary brackets instead of defining proper design tokens in the Tailwind config
- Forgetting to configure content paths for all files containing Tailwind classes, resulting in missing styles in production builds
- Using Tailwind alongside a separate CSS framework, creating specificity conflicts and duplicated styles that bloat the bundle
` },
  { id: 'state-management-guide', name: 'Frontend State Management', category: 'frontend', description: 'Choose and implement the right state management — local state, context, Zustand, Redux Toolkit, or server state.', tags: ['state', 'redux', 'zustand', 'react-query'], downloads: 4560, badge: 'popular', date: '2026-01-18', content: `---
name: Frontend State Management
trigger: When choosing or implementing state management
version: 1.0.0
---

# Frontend State Management

## Purpose
Choose the correct state management approach based on what kind of state you are actually managing — most applications need far less global state than developers assume. The most common architectural mistake in frontend development is conflating server cache (API data) with client state (UI preferences, form input, selection), leading to over-engineered stores that are slow, hard to debug, and riddled with synchronization bugs. The right approach matches each type of state to the tool designed for it.

## When to Trigger
- Starting a new project and deciding on a state management architecture
- Debugging performance issues caused by unnecessary re-renders from global state changes
- Refactoring an existing Redux/Vuex store that has grown unwieldy with API cache data mixed into client state
- Evaluating whether to add a state management library or whether local state and context suffice

## Context Gathering
Before starting, check:
- What framework is the project using (React, Vue, Angular, Svelte), since each has different built-in state primitives and ecosystem libraries
- How much of the "state" is actually server data that should be managed by a data-fetching/caching library
- How many components genuinely need to share the same state, versus state that could stay local
- Does the team need time-travel debugging, state persistence, or middleware capabilities that justify a heavier solution

## Core Rules

1. **Server state is not client state.** Use TanStack Query (React Query), SWR, or Apollo Client for server data. These libraries handle caching, background refetching, stale-while-revalidate, optimistic updates, and pagination. Putting API responses in Redux or Zustand means you are manually reimplementing what these libraries do automatically.
2. **Local state first.** Use useState (React), ref() (Vue), or $state (Svelte) for component-level state. Lift state up only when sibling components need it. The vast majority of UI state — form inputs, toggle states, selected tabs — is local and should stay local.
3. **Context for low-frequency updates.** React Context, Vue provide/inject, and Angular services work well for state that changes infrequently: theme, locale, authentication status, feature flags. Do not use context for frequently changing values because every consumer re-renders on every update.
4. **Zustand/Jotai for shared client state.** Zustand provides a simple single-store pattern with selectors for fine-grained subscriptions. Jotai provides atomic state where each atom updates independently. Both are lightweight, require no boilerplate, and outperform Context for frequently changing shared state.
5. **Redux Toolkit for complex client state.** Use Redux Toolkit (with createSlice and RTK Query) only for large applications with complex state machines, middleware requirements (logging, analytics, persistence), or teams that benefit from strict unidirectional data flow and time-travel debugging.
6. **URL state for shareable state.** Filters, search queries, pagination, sort order, and selected tabs should live in URL search params. This makes state bookmarkable, shareable, and preserved on refresh. Use nuqs, next-usequerystate, or framework-native search params.
7. **Form state in form libraries.** Complex form state (dirty tracking, validation, touched fields, submission status) belongs in dedicated form libraries like React Hook Form, Formik, or VeeValidate. These handle the state machine of form interaction far better than manual useState calls.
8. **Derived state is not stored state.** If a value can be computed from other state, compute it (useMemo, computed(), $derived) rather than storing it separately. Stored derived state introduces synchronization bugs where the derived value falls out of sync with its source.
9. **State machines for complex flows.** Multi-step wizards, authentication flows, and payment processes with many valid transitions benefit from explicit state machines (XState, Zag). State machines make impossible states impossible and transitions visible.
10. **Persistence layer when needed.** For state that must survive page refresh (shopping cart, draft content, user preferences), persist to localStorage or IndexedDB. Use middleware (Zustand persist, Redux persist) rather than manual serialization so hydration is handled consistently.

## Output Format
State management architecture showing each category of state (server cache, shared client state, local UI state, URL state, form state) mapped to its appropriate tool, with implementation examples for the project's framework.

## Examples

### Example 1: E-Commerce Product Listing
**Prompt:** "Set up state management for a product listing page with filters, sorting, pagination, cart, and user auth"
Product data (list, details) uses TanStack Query with cache keys per filter combination. Filters, sort order, and page number live in URL search params via nuqs. Cart state uses Zustand with localStorage persistence middleware. Auth status lives in React Context because it changes infrequently and is needed by many components. No Redux needed.

## Advanced Techniques
- **Optimistic updates with rollback** — Use TanStack Query's onMutate to optimistically update the cache before the server responds, and onError to roll back to the previous state if the mutation fails
- **Selector-based subscriptions** — Use Zustand selectors or Jotai atoms to ensure components only re-render when the specific slice of state they consume changes, not when any part of the store updates
- **Hydration from server** — Pre-populate TanStack Query cache or Zustand store from server-rendered data to avoid flash-of-loading-state on initial page load
- **State colocation audit** — Periodically review global state to identify values that are only consumed by one component subtree and can be moved back to local state

## Common Mistakes
- Putting everything in global state out of habit, creating a single monolithic store that causes cascade re-renders and makes it impossible to trace where state changes originate
- Using Redux or Zustand to cache API responses when TanStack Query or SWR would handle caching, refetching, and synchronization automatically with less code
- Using React Context for frequently changing values like animation frames, mouse position, or real-time data, which re-renders every consumer on every update and destroys performance
- Storing derived values as separate state instead of computing them, creating synchronization bugs when the source state updates but the derived state is not manually updated
- Over-engineering state management for a simple application — a CRUD app with 5 routes rarely needs anything beyond local state, TanStack Query, and URL params
` },
  { id: 'pwa-development', name: 'Progressive Web App Development', category: 'frontend', description: 'Build PWAs with service workers, offline support, install prompts, and push notifications.', tags: ['pwa', 'service-worker', 'offline', 'installable'], downloads: 2340, badge: '', date: '2026-02-10', content: `---
name: Progressive Web App Development
trigger: When building a Progressive Web App
version: 1.0.0
---

# Progressive Web App Development

## Purpose
Build web applications that deliver native-app experiences — installable on the home screen, functional offline, fast on slow networks, and capable of receiving push notifications. PWAs bridge the gap between web and native by leveraging service workers, the Cache API, and the Web App Manifest to create reliable, engaging experiences without the friction of app store distribution. Understanding the PWA lifecycle, caching strategies, and update mechanisms is critical because mistakes lead to permanently stale apps, broken offline experiences, or excessive storage consumption.

## When to Trigger
- Building a web application that needs to work reliably on flaky or offline networks
- Adding installability, push notifications, or background sync to an existing web app
- Optimizing a mobile web experience to feel more like a native application
- Implementing a caching strategy for assets and API responses to improve performance

## Context Gathering
Before starting, check:
- What framework or build tool is being used, since many (Next.js, Vite, Angular) have PWA plugins that automate service worker generation
- Which caching strategies are appropriate for each resource type (static assets vs API data vs user-generated content)
- Does the application require push notifications, background sync, or periodic background fetch
- What is the update strategy — how will users receive new versions of the app, and how stale is acceptable

## Core Rules

1. **Web App Manifest.** Configure name, short_name, icons (192x192 and 512x512 minimum), theme_color, background_color, display mode (standalone or minimal-ui), start_url, and scope. The manifest enables the browser install prompt and controls how the app appears when launched from the home screen.
2. **Service worker for offline.** Cache critical assets (app shell, CSS, JS, key images) during the service worker install event using the Cache API. Use stale-while-revalidate for dynamic content and network-first for API calls. The service worker intercepts all fetch requests and can serve cached responses when offline.
3. **Offline-first mindset.** Design every feature assuming the network is unavailable. Show cached data immediately and refresh in the background when online. Queue mutations with the Background Sync API so they execute automatically when connectivity returns.
4. **Workbox for service workers.** Use Google's Workbox library instead of hand-coding service workers. Workbox provides built-in strategies (CacheFirst, NetworkFirst, StaleWhileRevalidate, NetworkOnly), precaching with revision hashing, and runtime caching with expiration policies. It handles edge cases that raw Cache API code misses.
5. **Installability criteria.** The app must be served over HTTPS, have a valid Web App Manifest, and register a service worker with a fetch handler. Listen for the beforeinstallprompt event to defer and customize the install prompt. Show the prompt after the user has demonstrated engagement, not on first visit.
6. **Service worker update strategy.** New service workers install in the background but do not activate until all tabs are closed (by default). Use skipWaiting() and clients.claim() carefully — or notify users that an update is available and prompt a reload. A bad update strategy leaves users stuck on old code forever.
7. **Push notifications with permission.** Request notification permission only when the user performs an action that makes the value of notifications obvious (e.g., "Notify me when my order ships"). Never request permission on page load. Use the Push API with a backend push service.
8. **Cache storage management.** Set expiration policies and maximum cache sizes. Clean up old caches during the activate event. Monitor storage usage with navigator.storage.estimate(). Browsers can evict PWA storage under memory pressure unless you request persistent storage.
9. **App shell architecture.** Pre-cache the minimal HTML, CSS, and JavaScript needed to render the app UI (the shell). Dynamic content loads into the shell from the network or cache. This ensures the app loads instantly even on slow networks.
10. **Testing offline scenarios.** Use Chrome DevTools Application panel to simulate offline mode, inspect cached resources, and trigger service worker updates. Test on real devices with airplane mode. Verify that every user flow degrades gracefully when offline.

## Output Format
Web App Manifest JSON, service worker registration code, Workbox configuration with caching strategies per resource type, offline fallback page, and update notification UI.

## Examples

### Example 1: News Reader PWA
**Prompt:** "Build a news reader that works offline and shows previously read articles"
The service worker precaches the app shell during install. Article list API uses StaleWhileRevalidate so the last-fetched list shows immediately while refreshing in the background. When a user reads an article, the full content is cached with CacheFirst and a 7-day expiration. The offline fallback page shows cached articles and a message about limited connectivity. A "New version available" toast appears when the service worker detects an update.

## Advanced Techniques
- **Periodic background sync** — Use the Periodic Background Sync API to update cached content at regular intervals even when the app is not open, keeping data fresh for the next launch
- **Web Share Target** — Register the PWA as a share target so users can share content from other apps directly into your PWA, deepening native-like integration
- **Badging API** — Use navigator.setAppBadge() to show unread counts on the installed app icon, giving users a reason to re-engage
- **Streaming responses from cache** — Combine cached HTML headers with network-fetched body content using ReadableStream to start rendering immediately while dynamic content loads

## Common Mistakes
- Caching everything without size limits or expiration policies, which fills up device storage and eventually gets evicted by the browser with no warning
- Ignoring service worker updates so users run stale code indefinitely, unable to receive bug fixes or new features until they manually clear site data
- Showing the install prompt immediately on first visit before the user has any engagement, which trains users to dismiss it and cannot be shown again
- Not testing the actual offline experience on real devices, where service worker timing and cache behavior differ from the DevTools simulation
- Registering a service worker on every page load without checking for existing registration, or failing to handle registration errors gracefully
` },
  { id: 'web-components', name: 'Web Components', category: 'frontend', description: 'Build framework-agnostic Web Components with Custom Elements, Shadow DOM, and HTML templates.', tags: ['web-components', 'custom-elements', 'shadow-dom', 'standards'], downloads: 1670, badge: '', date: '2026-03-01', content: `---
name: Web Components
trigger: When building framework-agnostic web components
version: 1.0.0
---

# Web Components

## Purpose
Build reusable UI elements using web platform standards (Custom Elements, Shadow DOM, HTML Templates) that work in any framework or no framework at all. Web Components provide true interoperability — a date picker built as a Web Component works identically in React, Vue, Angular, Svelte, and plain HTML. This makes them ideal for design system primitives, third-party widgets, and any UI element that must outlive framework migrations. Understanding the lifecycle, encapsulation model, and framework integration patterns is essential for building Web Components that are robust and pleasant to consume.

## When to Trigger
- Building UI components that must be shared across teams using different frameworks
- Creating a design system that needs to work in React, Vue, Angular, and server-rendered HTML
- Publishing a widget or embed that consumers will drop into arbitrary web pages
- Wrapping a third-party library (maps, charts, rich text) as a reusable element with a clean API

## Context Gathering
Before starting, check:
- Will consumers use the component in React, Vue, Angular, or vanilla HTML — each has different Web Component integration patterns
- Does the component need style customization from the outside (CSS custom properties, ::part, slots) or full encapsulation
- Is a helper library like Lit justified for the complexity level, or is vanilla Custom Elements sufficient
- What browsers must be supported — Web Components are natively supported in all modern browsers, but Shadow DOM has IE11-era polyfill considerations

## Core Rules

1. **Custom Elements for lifecycle.** Extend HTMLElement and register with customElements.define('my-component', MyComponent). Use connectedCallback when the element enters the DOM, disconnectedCallback for cleanup, and attributeChangedCallback to react to attribute changes. The constructor must call super() and should not access attributes or children.
2. **Shadow DOM for encapsulation.** Use this.attachShadow({mode: 'open'}) to create an encapsulated DOM subtree. Styles inside the Shadow DOM do not leak out, and external styles do not leak in. This prevents CSS collisions when components are used in unknown environments.
3. **Slots for composition.** Use <slot> elements for content projection, allowing consumers to insert their own content into predefined locations. Named slots (<slot name="header">) enable multiple insertion points. Slots are the Web Component equivalent of React children or Vue slots.
4. **Observed attributes for reactivity.** Declare static get observedAttributes() to list which attributes trigger attributeChangedCallback. Reflect properties to attributes (and vice versa) so the component works both declaratively in HTML and imperatively in JavaScript.
5. **Lit for ergonomics.** Use the Lit framework when building multiple components or complex ones. Lit provides reactive properties, declarative html templates with efficient updates, decorators for property declaration, and scoped styles — all compiling to standard Web Components with minimal overhead.
6. **CSS custom properties for theming.** Expose CSS custom properties (--my-component-bg, --my-component-text-color) with fallback defaults. This is the primary mechanism for consumers to customize the visual appearance of Shadow DOM components without breaking encapsulation.
7. **::part for selective styling.** Add part="header" attributes to internal elements that consumers should be able to style from outside. The ::part() pseudo-element allows targeted external styling without exposing the entire internal structure.
8. **Form-associated custom elements.** Use static formAssociated = true and the ElementInternals API to create custom form controls that participate in form submission, validation, and the :invalid/:valid pseudo-classes natively.
9. **Lazy registration and loading.** Define components in ES modules and load them lazily. Use customElements.whenDefined('my-component') to wait for registration. Publish components as ES modules so consumers can tree-shake and bundle only what they import.
10. **Framework wrapper patterns.** Create thin React/Vue/Angular wrapper components that map framework props and events to Web Component attributes and custom events. Libraries like @lit/react automate this for Lit-based components.

## Output Format
Custom Element class with Shadow DOM, template rendering, slot definitions, observed attributes with property reflection, CSS custom property theming, and usage examples showing both HTML and JavaScript consumption patterns.

## Examples

### Example 1: Tooltip Web Component
**Prompt:** "Build a reusable tooltip component that works in any framework"
Create a custom element <app-tooltip> that uses Shadow DOM with a default slot for the trigger content and an attribute for tooltip text. Position the tooltip with a Floating UI calculation in connectedCallback. Expose --tooltip-bg, --tooltip-color, and --tooltip-radius custom properties for theming. Use attributeChangedCallback to update tooltip text dynamically. Register with customElements.define and export as an ES module.

## Advanced Techniques
- **Declarative Shadow DOM** — Use <template shadowrootmode="open"> in HTML for server-side rendered Web Components that hydrate without JavaScript, enabling SSR compatibility
- **Adopted stylesheets** — Use document.adoptedStyleSheets and CSSStyleSheet for sharing styles across multiple Shadow DOM instances efficiently, avoiding duplicate style elements
- **Element internals for accessibility** — Use ElementInternals to set the ARIA role, labels, and states on custom elements so screen readers announce them correctly without requiring consumer-side ARIA attributes
- **Cross-component communication** — Use custom events (dispatchEvent with CustomEvent) for child-to-parent communication and context protocols for dependency injection across Web Component trees

## Common Mistakes
- Performing heavy DOM manipulation or attribute access in the constructor instead of connectedCallback, which violates the custom element specification and causes errors when the element is created but not yet connected
- Accessing child elements or attributes before the element is connected to the document, resulting in null references and initialization failures
- Using closed shadow roots (mode: 'closed') which prevents testing frameworks, browser extensions, and consumers from accessing the component internals, offering no real security benefit
- Forgetting to dispatch custom events for state changes, leaving framework wrappers unable to react to component updates
- Not providing CSS custom property fallback values, causing unstyled components when consumers do not set the expected custom properties
` },
  { id: 'accessibility-audit', name: 'Accessibility Auditing', category: 'frontend', description: 'Audit web applications for WCAG 2.1 compliance with automated tools, manual testing, and screen reader verification.', tags: ['accessibility', 'a11y', 'wcag', 'screen-reader'], downloads: 3890, badge: 'official', date: '2026-01-22', content: `---
name: Accessibility Auditing
trigger: When auditing or improving web accessibility
version: 1.0.0
---

# Accessibility Auditing

## Purpose
Ensure web applications are usable by all people, including those who navigate with keyboards, use screen readers, have low vision, experience cognitive disabilities, or rely on voice control. Accessibility is both a legal requirement (ADA, EAA, Section 508) and a quality imperative — accessible interfaces are more robust, more usable for everyone, and reach a larger audience. Systematic auditing combines automated scanning, manual testing, and assistive technology verification to catch the full spectrum of barriers that prevent equal access.

## When to Trigger
- Performing an accessibility audit on an existing application before launch or redesign
- Reviewing pull requests for accessibility regressions in interactive components
- Responding to user complaints about inaccessible features or legal accessibility requirements
- Establishing accessibility testing processes and standards for a development team

## Context Gathering
Before starting, check:
- What WCAG conformance level is required (A, AA, or AAA) and whether any jurisdiction-specific regulations apply (ADA, EAA, AODA)
- Which assistive technologies the target audience primarily uses (screen readers, switch control, voice recognition, magnification)
- Does the project have existing accessibility testing infrastructure (axe-core in CI, Storybook a11y addon, Pa11y)
- Are there known accessibility issues from previous audits, user feedback, or support tickets that need priority attention

## Core Rules

1. **Automated first, manual second.** Run axe-core, Lighthouse accessibility audit, or WAVE as the first step. These tools catch 30-40% of WCAG violations automatically (missing alt text, insufficient contrast, missing form labels). The remaining 60-70% requires manual testing because automated tools cannot evaluate context, reading order, or interaction logic.
2. **Keyboard navigation test.** Tab through every interactive element on the page. Verify that all controls are reachable, the focus order is logical, focus indicators are visible, all controls can be operated (Enter, Space, Escape, arrow keys), and focus is not trapped anywhere except intentionally (modals).
3. **Screen reader verification.** Test with NVDA (free, Windows), VoiceOver (built-in, macOS/iOS), and TalkBack (Android). Listen to the entire page — does the reading order match the visual order, are images meaningfully described, are interactive elements announced with their role and state, and do dynamic updates get announced?
4. **Color contrast.** Verify 4.5:1 contrast ratio for normal text and 3:1 for large text (18pt+ or 14pt bold) per WCAG AA. Use contrast checking tools for all text/background combinations including interactive states (hover, focus, disabled). Never rely on color alone to convey information — pair color with icons, patterns, or text.
5. **Semantic HTML is the foundation.** Use proper heading hierarchy (h1-h6 without skipping levels), landmark regions (nav, main, aside, footer), lists for list content, tables for tabular data, and label elements for form controls. Semantic HTML provides accessibility for free — ARIA is a repair mechanism for custom widgets, not a first approach.
6. **Focus management for dynamic content.** When content changes dynamically (modal opens, toast appears, page navigates), manage focus programmatically. Move focus to the new content, announce changes to screen readers with aria-live regions, and return focus to the trigger when overlays close.
7. **Touch target sizes.** Interactive elements must have a minimum touch target of 44x44 CSS pixels (WCAG 2.5.8). Small links in dense text need padding or spacing to meet this requirement. Test on actual touch devices, not just desktop browsers.
8. **Content reflow and zoom.** The page must remain usable at 200% zoom and 400% zoom (WCAG 1.4.10 Reflow). Content should reflow to a single column at 320px CSS width without horizontal scrolling. Never set maximum-scale=1 or user-scalable=no on the viewport meta tag.
9. **Error identification and suggestion.** When form validation fails, identify the specific field with the error, describe the error in text (not just a red border), and suggest how to fix it. Associate error messages with fields via aria-describedby so screen readers announce the error when the field is focused.
10. **Document the audit findings.** Categorize each issue by WCAG success criterion, severity (critical, major, minor), affected user groups, and provide specific remediation steps with code examples. Track issues to resolution and re-test after fixes.

## Output Format
Comprehensive audit report organized by WCAG success criteria with each issue including: criterion reference, severity level, description of the barrier, affected user groups, reproduction steps, remediation code examples, and testing verification methods.

## Examples

### Example 1: E-Commerce Checkout Audit
**Prompt:** "Audit the checkout flow for WCAG 2.1 AA compliance"
Run axe-core on each checkout step to identify automated issues. Manually keyboard-test the entire flow: address form, payment form, order summary, and confirmation. Verify screen reader announces form errors after submission, payment fields have proper labels, the order summary table is properly structured, and the "Place Order" button is keyboard accessible. Check color contrast on all error states and disabled buttons. Verify the flow works at 200% zoom without horizontal scrolling.

## Advanced Techniques
- **Continuous accessibility testing in CI** — Integrate axe-core into Cypress, Playwright, or Jest tests so accessibility regressions are caught before merge, preventing new issues from reaching production
- **Screen reader testing matrix** — Create a testing matrix of screen reader + browser combinations (NVDA+Chrome, VoiceOver+Safari, JAWS+Edge) since behavior differs significantly across combinations
- **Cognitive accessibility review** — Beyond WCAG compliance, review for plain language, consistent navigation, clear error recovery, and predictable interactions that support users with cognitive disabilities
- **Assistive technology user testing** — Recruit users who actually rely on assistive technology for usability testing sessions, since developer testing with screen readers only catches structural issues, not real-world usability barriers

## Common Mistakes
- Adding ARIA attributes to elements that already have native semantics (role="button" on a <button>), which can actually confuse screen readers or override built-in behavior
- Disabling zoom with user-scalable=no or maximum-scale=1 in the viewport meta tag, which prevents low-vision users from enlarging content to read it
- Auto-playing audio or video without user consent, which disorients screen reader users, triggers anxiety for some users, and violates WCAG 1.4.2
- Treating accessibility as a one-time audit rather than an ongoing practice integrated into the development workflow, leading to regression after initial fixes
- Testing only with automated tools and assuming the application is accessible because it passes axe-core, when automated tools can only detect a fraction of real accessibility barriers
` },
  { id: 'aria-patterns', name: 'ARIA Patterns & Roles', category: 'frontend', description: 'Implement complex ARIA patterns — dialogs, tabs, trees, comboboxes — following WAI-ARIA Authoring Practices.', tags: ['aria', 'accessibility', 'roles', 'patterns'], downloads: 2120, badge: '', date: '2026-02-15', content: `---
name: ARIA Patterns & Roles
trigger: When implementing complex interactive widgets with ARIA
version: 1.0.0
---

# ARIA Patterns & Roles

## Purpose
Implement complex interactive widgets that work correctly with assistive technologies by applying WAI-ARIA roles, states, properties, and keyboard interaction patterns. ARIA fills the gap when native HTML elements cannot express the semantics of custom widgets like comboboxes, tree views, tab panels, and carousels. However, ARIA is a contract — adding a role promises specific keyboard behavior and state management that you must implement manually. Incorrect ARIA is worse than no ARIA because it creates false expectations for screen reader users who then cannot operate the widget.

## When to Trigger
- Building custom interactive widgets that have no native HTML equivalent (comboboxes, tree views, tab panels, disclosure widgets)
- Adding dynamic content announcements that screen readers need to detect without user interaction
- Implementing keyboard interaction patterns for grouped controls like toolbars, menus, or tab lists
- Fixing accessibility issues identified by audits where native HTML elements cannot fully express the widget semantics

## Context Gathering
Before starting, check:
- Is there a native HTML element that already provides the needed semantics and interaction (dialog, details/summary, select, input types)
- What does the WAI-ARIA Authoring Practices Guide (APG) specify for this widget pattern's roles, states, and keyboard interactions
- Which screen reader + browser combinations does the target audience use, since ARIA support varies across combinations
- Does the project use a headless UI library (Radix, Headless UI, Ark UI) that already implements correct ARIA patterns

## Core Rules

1. **First rule of ARIA: don't use ARIA.** Use native HTML elements whenever possible. A <button> has built-in keyboard support, focus management, click events, and screen reader announcements. A <div role="button"> requires you to manually implement all of that. Native elements are always more reliable than ARIA-enhanced divs.
2. **Role + states + properties.** Every ARIA widget needs three things: a role declaring what it is (role="tablist", role="tab"), states declaring its current condition (aria-selected="true", aria-expanded="false"), and properties declaring its relationships (aria-labelledby, aria-describedby, aria-controls). Missing any of these makes the widget incomprehensible to screen readers.
3. **Keyboard interaction per pattern.** Follow the WAI-ARIA Authoring Practices Guide for each pattern exactly. Tabs use arrow keys to switch and Tab to leave the tab list. Dialogs trap Tab focus. Menus use arrow keys to navigate and Enter to select. Comboboxes use arrow keys to traverse options and Escape to close. These patterns are conventions that screen reader users expect.
4. **Live regions for dynamic content.** Use aria-live="polite" for non-urgent updates (new chat messages, search result counts) and "assertive" for critical announcements (form errors, session expiration). Create the live region in the DOM on page load and update its content — screen readers ignore dynamically created live regions.
5. **Test with actual assistive tech.** ARIA support varies significantly across NVDA, JAWS, VoiceOver, and TalkBack. A pattern that works perfectly in NVDA+Chrome may be broken in VoiceOver+Safari. Test every ARIA widget with at least two screen reader + browser combinations before shipping.
6. **Manage aria-expanded and aria-selected.** Toggle aria-expanded on buttons that show/hide content (disclosure, accordion, dropdown). Toggle aria-selected on options within selection widgets (tabs, listbox). These states are what screen readers use to communicate the current condition to users.
7. **aria-labelledby over aria-label.** Prefer aria-labelledby pointing to visible text over aria-label with a hidden string. Visible labels can be translated, spell-checked, and verified visually. Use aria-label only when no visible text exists to reference.
8. **Roving tabindex for composite widgets.** In tab lists, toolbars, menus, and radio groups, only one item has tabindex="0" (the active item) while all others have tabindex="-1". Arrow keys move focus and update tabindex values. This allows Tab to skip the entire group and move to the next widget.
9. **aria-describedby for supplementary text.** Use aria-describedby to associate help text, error messages, or instructions with form controls. The description is announced after the label, providing context without cluttering the primary label.
10. **Roles are immutable.** Once an element has a role, do not change it dynamically. Changing a role confuses screen readers that have already built a model of the page. If the widget changes fundamentally, replace the element entirely rather than mutating its role.

## Output Format
Complete ARIA widget implementation with proper roles, states, and properties on all elements; keyboard event handlers implementing the APG-specified interaction pattern; focus management logic; and testing notes documenting verified screen reader + browser combinations.

## Examples

### Example 1: Accessible Tab Panel
**Prompt:** "Build an accessible tab component following the ARIA tab pattern"
The container has role="tablist" with aria-label describing the group. Each tab has role="tab", aria-selected for the active tab, aria-controls pointing to its panel, and tabindex managed via roving tabindex. Each panel has role="tabpanel", aria-labelledby pointing back to its tab, and tabindex="0" for focusability. Arrow keys move between tabs, Home/End jump to first/last tab, and the associated panel updates on selection. Test confirms NVDA announces "Tab 1, selected, tab, 1 of 3."

## Advanced Techniques
- **Headless UI libraries for complex patterns** — Use Radix UI, Headless UI, or Ark UI which implement correct ARIA patterns with keyboard interaction and focus management, letting you focus on styling instead of accessibility plumbing
- **Virtual focus with aria-activedescendant** — For comboboxes and listboxes with many options, keep DOM focus on the input and use aria-activedescendant to indicate the visually focused option, avoiding performance issues from moving actual DOM focus across hundreds of elements
- **Error announcement patterns** — Combine aria-invalid="true" with aria-describedby pointing to the error message, and also inject the error into an aria-live="polite" region so it is announced immediately when it appears
- **Nested composite widgets** — When a menubar contains menus that contain menu items, manage focus at each level following the APG pattern, with Escape closing the current level and returning focus to the parent

## Common Mistakes
- Using role="button" on a <div> instead of using a <button> element, then forgetting to add tabindex="0", Enter and Space key handlers, and pointer event handlers that native buttons provide for free
- Changing ARIA roles dynamically on elements that are already rendered, which confuses screen readers that have cached the element's role in their accessibility tree model
- Applying aria-hidden="true" to elements that contain focusable children, creating invisible but keyboard-reachable elements that trap and confuse screen reader users
- Creating aria-live regions dynamically when content changes instead of having them present in the DOM on page load, causing screen readers to miss the first announcements
- Implementing keyboard patterns that differ from the WAI-ARIA Authoring Practices conventions, confusing experienced screen reader users who expect standard interaction models
` },
  { id: 'i18n-localization', name: 'Internationalization & Localization', category: 'frontend', description: 'Build multilingual apps with proper string extraction, RTL support, number/date formatting, and translation workflows.', tags: ['i18n', 'l10n', 'localization', 'translation'], downloads: 2560, badge: '', date: '2026-02-20', content: `---
name: Internationalization & Localization
trigger: When adding multi-language support to an application
version: 1.0.0
---

# Internationalization & Localization

## Purpose
Build applications that work correctly in any language, script, and locale from day one. Internationalization (i18n) is the architecture that makes localization (l10n) possible — extracting all user-facing strings, handling plural rules, formatting numbers and dates according to locale conventions, and supporting bidirectional text. Retrofitting i18n into an existing application is 10x more expensive than building it in from the start because it requires touching every component, template, and user-facing string in the codebase.

## When to Trigger
- Starting a new project that will serve users in multiple languages or regions
- Adding language support to an existing single-language application
- Fixing locale-specific formatting issues with dates, numbers, currencies, or plurals
- Implementing RTL (right-to-left) layout support for Arabic, Hebrew, Persian, or Urdu

## Context Gathering
Before starting, check:
- Which languages and locales are target markets, and which scripts do they use (Latin, CJK, Arabic, Devanagari)
- What i18n library is already in use or preferred for the framework (react-intl, i18next, vue-i18n, angular/localize)
- Is there an existing translation management system (Crowdin, Lokalise, Phrase) and what is the translation workflow
- Does the application need to support RTL languages, and are CSS logical properties already used throughout the codebase

## Core Rules

1. **Extract all user-facing strings.** No hardcoded text in components, templates, or JavaScript files. Every string visible to users goes through the i18n library using message keys. This includes button labels, placeholders, error messages, alt text, and ARIA labels. Missing even one string creates an inconsistent experience.
2. **ICU MessageFormat for plurals and gender.** Use ICU MessageFormat syntax for all messages that include variables: "You have {count, plural, one {# item} other {# items}}." Different languages have different plural rules (Arabic has six plural forms), and ICU MessageFormat handles all of them with a single message definition.
3. **Intl API for formatting.** Use the browser's built-in Intl.NumberFormat, Intl.DateTimeFormat, Intl.RelativeTimeFormat, and Intl.ListFormat for locale-aware formatting. These APIs handle decimal separators, date ordering, relative time phrasing, and list conjunctions correctly for every locale without any library.
4. **RTL support with logical properties.** Use CSS logical properties (margin-inline-start, padding-block-end, inset-inline-start) instead of physical properties (margin-left, padding-bottom, left). Set dir="rtl" on the html element based on locale. Logical properties automatically mirror the layout for RTL languages.
5. **Translation workflow.** Store translations in structured JSON files per locale. Integrate with a translation management system (Crowdin, Lokalise, Phrase) that provides translator UI, review workflows, and machine translation suggestions. Automate string extraction and generate pull requests for new translations.
6. **Text expansion planning.** German text is typically 30% longer than English. CJK text is often shorter. Design UI with flexible containers that accommodate text expansion without breaking layouts. Test with pseudo-localization that artificially lengthens strings.
7. **Locale-aware sorting and comparison.** Use Intl.Collator for string sorting and comparison. Different languages have different alphabetical orders (Swedish puts A-ring at the end). Native JavaScript string comparison produces incorrect results for non-ASCII characters.
8. **Content negotiation.** Detect the user's preferred language from Accept-Language headers, navigator.languages, URL path (/fr/about), or subdomain (fr.example.com). Allow users to override the detected language. Persist the choice in cookies or user settings.
9. **Separate translatable content from code.** Translation files should contain only text, not HTML markup or code logic. If formatting is needed within translations, use ICU MessageFormat rich text extensions or the i18n library's component interpolation features rather than embedding HTML tags in translation strings.
10. **Pseudo-localization for testing.** Use pseudo-localization (replacing characters with accented equivalents and padding strings) during development to identify hardcoded strings, text overflow issues, and concatenation problems without waiting for actual translations.

## Output Format
Complete i18n setup including library configuration, message extraction scripts, translation file structure (one JSON per locale), locale detection and switching logic, RTL CSS adjustments using logical properties, and formatter usage for dates, numbers, and plurals.

## Examples

### Example 1: Multi-Language E-Commerce Site
**Prompt:** "Add French and Arabic support to an existing English React e-commerce application"
Configure i18next with react-i18next. Extract all strings from components into en.json translation files organized by feature (cart.json, product.json, checkout.json). Set up ICU MessageFormat for product counts and price formatting. Configure Intl.NumberFormat with currency display for EUR and locale-appropriate decimal separators. Add dir="rtl" toggling for Arabic with CSS logical properties replacing all directional physical properties. Set up Crowdin integration with automated extraction and PR-based translation review.

## Advanced Techniques
- **Namespace splitting** — Split translations into feature-based namespaces (common, auth, checkout) that lazy-load with route code splitting, so users only download translations for the pages they visit
- **Pseudo-localization in CI** — Run pseudo-localization as a CI check that catches hardcoded strings, text truncation, and layout overflow before translations are even requested
- **Dynamic locale loading** — Load translation bundles on demand when the user switches language rather than bundling all locales upfront, reducing the initial JavaScript payload
- **ICU MessageFormat select for gender** — Use {gender, select, male {He} female {She} other {They}} for grammatically correct gender references across languages with complex gender agreement rules

## Common Mistakes
- Concatenating strings for translations ("Welcome " + name + ", you have " + count + " items") which breaks in languages with different word order and grammar rules
- Assuming all languages read left-to-right, then discovering that the entire layout is mirrored and broken when Arabic or Hebrew support is added
- Hardcoding date formats like "MM/DD/YYYY" which is incorrect for most of the world (most countries use DD/MM/YYYY or YYYY-MM-DD)
- Embedding HTML tags directly in translation strings, which forces translators to work around code and risks broken markup when tags are accidentally modified
- Treating pluralization as a simple "if count === 1 / else" check, which fails for languages with complex plural rules (Russian has 4 forms, Arabic has 6)
` },
  { id: 'dark-mode', name: 'Dark Mode Implementation', category: 'frontend', description: 'Implement dark mode with CSS custom properties, system preference detection, and smooth transitions.', tags: ['dark-mode', 'theming', 'css', 'user-preference'], downloads: 3450, badge: '', date: '2026-01-25', content: `---
name: Dark Mode Implementation
trigger: When implementing dark mode or theme switching
version: 1.0.0
---

# Dark Mode Implementation

## Purpose
Implement a polished dark mode that respects system preferences, transitions smoothly, and actually looks good — which requires far more than inverting colors. Dark mode reduces eye strain in low-light environments, saves battery on OLED screens, and is an expected feature of modern web applications. A proper implementation involves CSS custom properties for theming, system preference detection, user choice persistence, flash prevention on page load, and careful color design that accounts for contrast, depth, and imagery.

## When to Trigger
- Adding dark mode or theme switching to a new or existing web application
- Fixing flash-of-wrong-theme issues where the page briefly shows the wrong theme on load
- Implementing a design system with multiple themes beyond just light and dark
- Adjusting dark mode colors because the current implementation looks washed out or harsh

## Context Gathering
Before starting, check:
- Does the project use CSS custom properties already, or will the theming system need to be introduced from scratch
- Is there a CSS framework (Tailwind, MUI, Chakra) that has built-in dark mode support and conventions to follow
- Do images, illustrations, and SVG icons need dark-mode variants, or can they adapt with CSS filters
- Is server-side rendering involved, which complicates flash prevention since the server does not know the user's theme preference

## Core Rules

1. **CSS custom properties for theming.** Define semantic token variables (--color-bg, --color-text, --color-surface, --color-border, --color-primary) and toggle their values by applying a data-theme="dark" attribute or .dark class on the <html> element. This approach makes adding additional themes (high contrast, dim) trivial.
2. **Detect system preference.** Use the prefers-color-scheme media query to detect the operating system theme. Default to the system preference when no user override exists. Listen for changes with matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...) to update in real-time.
3. **Design dark-mode-first.** Dark mode is not inverted light mode. Use off-white text (#E0E0E0 to #F0F0F0) on dark gray backgrounds (#121212 to #1E1E1E), not pure white on pure black. Reduce shadow intensity, use subtle border lines for depth, and desaturate bright accent colors slightly.
4. **Persist user choice.** Save the user's theme preference to localStorage. Read and apply it before the first paint using a blocking script in <head> to prevent the flash of wrong theme. The script must run synchronously before the body renders.
5. **Smooth transitions.** Add transition: background-color 0.2s, color 0.2s to the body and major surface elements. Disable transitions during initial page load by adding a no-transition class that is removed after the first paint — this prevents an animation flash on load.
6. **Elevation through surface brightness.** In Material Design's dark theme model, higher-elevation surfaces are lighter. Use progressively lighter backgrounds (--color-surface-1, --color-surface-2, --color-surface-3) for cards, modals, and dropdowns that stack above the base layer.
7. **Image and media handling.** Reduce brightness and contrast on photographs with filter: brightness(0.9) contrast(0.95) in dark mode. Provide dark-mode variants of illustrations and diagrams using <picture> with media="(prefers-color-scheme: dark)". Ensure SVG icons use currentColor for automatic adaptation.
8. **Color contrast verification.** Re-check WCAG color contrast ratios (4.5:1 for normal text, 3:1 for large text) for all text/background combinations in dark mode. Dark mode often introduces new contrast failures, especially in subtle UI elements like placeholder text and disabled states.
9. **Theme toggle component.** Build a toggle that cycles between System, Light, and Dark options (not just a binary switch). Show the current mode with an icon (sun, moon, system). Place it in a consistent, discoverable location like the header or settings panel.
10. **SSR-compatible flash prevention.** For server-rendered applications, inject a <script> in the <head> that reads localStorage and sets the theme attribute before the body paints. Alternatively, use cookies to communicate the theme preference to the server so it can render the correct theme on the initial HTML response.

## Output Format
CSS custom property definitions for light and dark themes, theme toggle component with system/light/dark modes, localStorage persistence logic, blocking flash-prevention script for the document head, and transition declarations with initial-load guard.

## Examples

### Example 1: Next.js Dark Mode with System Detection
**Prompt:** "Add dark mode to a Next.js application with system preference detection and user override"
Create a ThemeProvider that reads from localStorage on mount (or cookies for SSR). Add a blocking script in the root layout <head> that sets data-theme on <html> before hydration. Define CSS custom properties in globals.css for both themes. Build a ThemeToggle component with three states (system, light, dark). Use matchMedia to listen for system preference changes when in "system" mode. Apply transition guards to prevent animation on initial load.

## Advanced Techniques
- **Multiple theme support** — Extend the two-theme system to support additional themes (dim, high-contrast, sepia) by adding more custom property sets that activate with different data-theme attribute values
- **Theme-aware syntax highlighting** — Use CSS custom properties in code blocks and syntax highlighters so code samples adapt to the current theme without maintaining separate highlight.js themes
- **Color scheme meta tag** — Set <meta name="color-scheme" content="dark light"> and the CSS color-scheme property so browser-native UI (scrollbars, form controls, dialogs) adapts to the current theme
- **Dark mode email and embeds** — Handle third-party embeds (iframes, social widgets) that have their own themes by passing theme parameters or applying CSS filters as a fallback

## Common Mistakes
- Using pure white (#FFFFFF) text on pure black (#000000) background, which creates excessive contrast that causes eye strain and halation (bright text blooming on dark screens)
- Forgetting to create dark-mode variants for images and illustrations, leaving bright white graphics that blast out of an otherwise dark interface
- Not preventing the flash of light theme on page load because the theme is applied in a useEffect that runs after the first paint rather than in a blocking head script
- Applying the same shadow depths from light mode to dark mode, where dark shadows on dark backgrounds are invisible and the UI loses all sense of depth
- Using a binary toggle (light/dark) without a "System" option, forcing users to manually update their preference when their OS switches between day and night modes
` },
  { id: 'bundle-optimization', name: 'Bundle Size Optimization', category: 'frontend', description: 'Reduce JavaScript bundle size with code splitting, tree shaking, lazy loading, and dependency analysis.', tags: ['bundle', 'performance', 'code-splitting', 'optimization'], downloads: 3780, badge: '', date: '2026-01-28', content: `---
name: Bundle Size Optimization
trigger: When optimizing JavaScript bundle size
version: 1.0.0
---

# Bundle Size Optimization

## Purpose
Reduce the amount of JavaScript shipped to users because every kilobyte directly impacts page load time, Time to Interactive, and Core Web Vitals — especially on mobile devices with limited bandwidth and CPU. Bundle optimization is a systematic process: measure what is large, understand why, and apply targeted techniques (code splitting, tree shaking, dependency replacement, lazy loading) to eliminate unnecessary bytes. Guessing at optimizations without measurement often targets the wrong code and wastes effort.

## When to Trigger
- Initial page load or Time to Interactive is slower than performance budgets require
- Bundle analyzer reveals unexpectedly large dependencies or duplicate packages
- Adding a new dependency and needing to evaluate its bundle cost before committing
- Preparing an application for production deployment and optimizing the build output

## Context Gathering
Before starting, check:
- What is the current total bundle size (compressed and uncompressed) and what is the performance budget target
- Which bundler is in use (webpack, Vite/Rollup, esbuild, Turbopack) since optimization techniques differ
- Has bundle analysis been run recently to identify the largest dependencies and chunks
- What is the target audience's typical network speed and device capability (3G mobile vs broadband desktop)

## Core Rules

1. **Measure first.** Use webpack-bundle-analyzer, source-map-explorer, or Vite's rollup-plugin-visualizer to generate a treemap of your bundle. Know exactly which packages and modules contribute the most bytes before attempting any optimization. Optimizing without measurement is guessing.
2. **Code split at route boundaries.** Lazy-load routes with React.lazy, Vue defineAsyncComponent, or framework-level splitting. Each page loads only its own code plus shared chunks. This ensures the homepage does not download code for the settings page.
3. **Tree shake aggressively.** Use ES module syntax (import/export) exclusively so bundlers can statically analyze and eliminate unused exports. Mark packages as sideEffect-free in package.json. Avoid barrel files (index.ts re-exporting everything) that prevent tree shaking by importing all modules regardless of what the consumer actually uses.
4. **Replace heavy dependencies.** Evaluate lightweight alternatives: date-fns or dayjs instead of moment.js (70KB savings), native fetch instead of axios (15KB savings), native Intl instead of numeral.js. Use bundlephobia.com or pkg-size.dev to check the bundle cost of any package before installing.
5. **Dynamic imports for heavy features.** Load chart libraries, rich text editors, PDF renderers, and syntax highlighters on demand with import(). Users who never open the chart feature should never download chart.js. Trigger the import when the user navigates to the feature or clicks a button.
6. **Analyze and deduplicate.** Check for duplicate packages in the bundle (different versions of the same library). Use npm dedupe or yarn dedupe to flatten the dependency tree. Configure bundler aliases to force a single version when safe.
7. **Externalize frameworks in micro-frontends.** When multiple bundles share React, Vue, or other large frameworks, load them from a shared CDN or Module Federation remote rather than bundling them into every micro-frontend. This eliminates the largest source of duplication in multi-bundle architectures.
8. **Compress with modern algorithms.** Enable Brotli compression (typically 15-20% smaller than gzip) on your CDN or server. Verify compression is active for JavaScript, CSS, and HTML responses. Uncompressed assets are the easiest performance win to miss.
9. **Set performance budgets in CI.** Use bundlesize, size-limit, or Lighthouse CI to set byte limits per bundle and fail the build when they are exceeded. Budgets prevent gradual bundle growth from unnoticed dependency additions.
10. **Monitor bundle size over time.** Track compressed bundle sizes in your CI pipeline or monitoring dashboard. A chart showing bundle size per release makes it immediately obvious when a commit adds unexpected weight and needs investigation.

## Output Format
Bundle analysis treemap showing the largest contributors, prioritized optimization plan with estimated byte savings for each change, implementation for code splitting and dependency replacements, and CI budget configuration.

## Examples

### Example 1: Reducing a 500KB React App Bundle
**Prompt:** "Our main bundle is 500KB gzipped — analyze and optimize it"
Run webpack-bundle-analyzer to generate the treemap. Identify that moment.js (70KB), lodash full build (25KB), and an unused icons library (40KB) are the largest contributors. Replace moment.js with date-fns tree-shakeable imports, replace lodash with lodash-es and import only used functions, remove the unused icons library, and add dynamic imports for the chart page that includes recharts (45KB). Expected savings: ~180KB gzipped, bringing the bundle to ~320KB.

## Advanced Techniques
- **Module/nomodule pattern** — Ship modern ES2020+ bundles to modern browsers (smaller, faster to parse) and a legacy ES5 bundle only to older browsers, avoiding the tax of transpilation for the majority of users
- **Granular chunking** — Configure splitChunks to create separate vendor chunks for large libraries (react-dom, d3) that change infrequently and cache independently from application code that changes often
- **Import cost IDE extension** — Install Import Cost for VS Code that shows the size of imported packages inline, making developers aware of bundle impact at the moment of import
- **Partial hydration** — Use frameworks that support partial hydration (Astro, Qwik) to ship zero JavaScript for static content and hydrate only interactive islands

## Common Mistakes
- Importing entire libraries when only one function is needed (import _ from 'lodash' instead of import debounce from 'lodash/debounce'), shipping hundreds of unused functions
- Using barrel files (index.ts that re-exports everything from a directory) which force the bundler to include every module in the directory even when only one is consumed
- Premature code splitting that creates dozens of tiny chunks (under 5KB) which add HTTP request overhead that outweighs the byte savings from splitting
- Not enabling Brotli or gzip compression on the server or CDN, serving uncompressed JavaScript that is 3-5x larger than necessary over the network
- Adding polyfills for features that all target browsers already support, shipping unnecessary compatibility code that increases parse and execution time
` },
  { id: 'core-web-vitals', name: 'Core Web Vitals Optimization', category: 'frontend', description: 'Optimize LCP, FID/INP, and CLS for excellent real-user performance and SEO rankings.', tags: ['performance', 'web-vitals', 'lcp', 'cls'], downloads: 4120, badge: 'popular', date: '2026-01-10', content: `---
name: Core Web Vitals Optimization
trigger: When optimizing Core Web Vitals or page performance
version: 1.0.0
---

# Core Web Vitals Optimization

## Purpose
Achieve consistently good Core Web Vitals scores — LCP under 2.5 seconds, INP under 200 milliseconds, and CLS under 0.1 — which directly impact both user experience and Google search rankings. Core Web Vitals measure what real users experience: how fast the page appears useful (LCP), how responsive it is to interaction (INP), and how visually stable it is during loading (CLS). Optimizing these metrics requires understanding the browser rendering pipeline, resource prioritization, and the difference between lab measurements and real-user field data.

## When to Trigger
- A page fails Core Web Vitals thresholds in Google Search Console or CrUX dashboard
- Running a performance audit before a major launch or redesign
- Debugging specific performance complaints like slow page loads, janky interactions, or content jumping around
- Establishing performance budgets and monitoring for a web application

## Context Gathering
Before starting, check:
- What are the current field (CrUX) and lab (Lighthouse) scores for each Core Web Vital, and which metric is the primary bottleneck
- What is the LCP element on each key page (hero image, heading text, video poster), since optimizing the wrong element wastes effort
- Which third-party scripts are loaded and what is their impact on main thread blocking time
- What is the server response time (TTFB), since slow servers make all other optimizations less effective

## Core Rules

1. **LCP: optimize the largest element.** Identify the LCP element (usually a hero image or heading) using Lighthouse or web-vitals attribution build. Preload the LCP image with <link rel="preload">. Add fetchpriority="high" to the LCP element. Inline critical CSS so the LCP element renders without waiting for external stylesheets. Server-side render above-the-fold content.
2. **INP: responsive to interaction.** Break JavaScript long tasks (over 50ms) into smaller chunks using scheduler.yield(), setTimeout(fn, 0), or requestIdleCallback. Apply CSS content-visibility: auto on off-screen content. Move expensive computations (sorting, filtering, parsing) to Web Workers. Profile with Chrome DevTools Performance panel to find the specific functions blocking the main thread.
3. **CLS: no layout shifts.** Set explicit width and height attributes on all images and videos. Use the aspect-ratio CSS property for responsive containers. Reserve space for ads, embeds, and dynamically loaded content. Never inject content above the user's current viewport position after initial render.
4. **Fonts without flash.** Use font-display: optional for maximum performance (no reflow, may not show custom font on slow connections) or font-display: swap with size-adjusted fallback fonts (@font-face with size-adjust, ascent-override, descent-override) to minimize layout shift. Preload only the 1-2 most critical font files.
5. **Measure real users.** Lab metrics (Lighthouse) test under synthetic conditions and do not reflect real user experience. Use the web-vitals JavaScript library to collect field metrics from actual users. Focus on the 75th percentile (p75) because that is what Google uses for ranking. CrUX data shows your real-world scores.
6. **Reduce server response time (TTFB).** Target TTFB under 800ms. Use a CDN for global distribution. Enable server-side caching for static and semi-static pages. Use streaming SSR to start sending HTML before the entire page is rendered. TTFB is the starting point for every other metric.
7. **Resource prioritization.** Use fetchpriority="high" on the LCP image and critical above-the-fold resources. Use fetchpriority="low" on non-critical resources. Defer non-essential JavaScript with defer or async attributes. Preconnect to critical third-party origins with <link rel="preconnect">.
8. **Third-party script management.** Audit all third-party scripts (analytics, ads, chat widgets, social embeds) and measure their main thread impact. Load non-critical scripts with async or defer. Use Partytown to move third-party scripts to a Web Worker. Set performance budgets for third-party JavaScript.
9. **Image optimization for LCP.** Serve images in modern formats (AVIF, WebP) at the correct size for the viewport. Use responsive images with srcset. Never lazy-load the LCP image — use loading="eager". Ensure the image request starts as early as possible without waiting for JavaScript.
10. **Continuous monitoring.** Set up real-user monitoring (RUM) with the web-vitals library or a service (SpeedCurve, Calibre, DebugBear). Alert when p75 metrics cross thresholds. Track scores over time per page to catch regressions. Integrate Lighthouse CI into your deployment pipeline.

## Output Format
Performance audit report identifying the specific bottleneck for each Core Web Vital per key page, with prioritized optimization steps, expected metric improvements, implementation details, and monitoring configuration.

## Examples

### Example 1: E-Commerce Product Page LCP Optimization
**Prompt:** "Our product pages have a 4.2s LCP in the field — diagnose and fix"
Run Lighthouse with the web-vitals attribution build to identify the LCP element (the product hero image). Diagnose that the image is loaded via a CSS background-image that does not start fetching until the CSS is parsed. Fix by switching to an <img> tag with fetchpriority="high", adding <link rel="preload" as="image" href="...">, serving AVIF format via <picture>, and inlining the critical CSS that styles the hero section. Also preconnect to the image CDN origin. Expected improvement: LCP from 4.2s to under 2.0s.

## Advanced Techniques
- **Speculation Rules API** — Use <script type="speculationrules"> to prefetch or prerender likely next navigations, making subsequent page loads nearly instant
- **Long Animation Frame (LoAF) API** — Use the LoAF API to identify specific scripts and functions causing long frames that worsen INP, providing more actionable data than generic long task attribution
- **CSS content-visibility for off-screen content** — Apply content-visibility: auto on sections below the fold to skip their rendering work during initial paint, improving both LCP and INP
- **Bfcache optimization** — Ensure pages are eligible for the back/forward cache by avoiding unload event listeners and Cache-Control: no-store, making back-navigation instant

## Common Mistakes
- Third-party scripts blocking the main thread for hundreds of milliseconds, destroying INP scores while providing analytics or chat features that could load asynchronously
- Serving images without width and height attributes, causing layout shifts that spike CLS every time an image loads and pushes content down
- Lazy loading above-the-fold content (especially the LCP element), which delays its loading until JavaScript executes and the Intersection Observer fires, significantly worsening LCP
- Optimizing only for Lighthouse lab scores while ignoring CrUX field data, since lab tests run on a fast machine with a consistent network that does not represent real user conditions
- Adding fetchpriority="high" to too many resources, which is equivalent to adding it to none because the browser cannot prioritize everything
` },
  { id: 'image-optimization', name: 'Image Optimization', category: 'frontend', description: 'Optimize web images with modern formats, responsive sizes, lazy loading, and CDN-based transformations.', tags: ['images', 'performance', 'webp', 'responsive'], downloads: 2890, badge: '', date: '2026-02-08', content: `---
name: Image Optimization
trigger: When optimizing images for web performance
version: 1.0.0
---

# Image Optimization

## Purpose
Serve the right image at the right size in the right format for every device and viewport, because images are typically the single largest contributor to page weight — often accounting for 50% or more of total bytes transferred. Proper image optimization directly improves Largest Contentful Paint (LCP), reduces bandwidth consumption, and eliminates layout shifts (CLS). The strategy spans format selection, responsive sizing, lazy loading, CDN-based transformation, and compression quality tuning to balance visual quality against file size.

## When to Trigger
- Building or auditing any page where images significantly impact load time
- Setting up an image pipeline for a content-heavy site (e-commerce, media, portfolio)
- Fixing Core Web Vitals issues related to LCP (slow hero images) or CLS (images without dimensions)
- Migrating from legacy image formats (JPEG, PNG) to modern formats (AVIF, WebP)

## Context Gathering
Before starting, check:
- What is the current image payload per page and what percentage of total page weight do images represent
- Is an image CDN already in use (Cloudinary, imgix, Vercel Image Optimization, Cloudflare Images) or are images served statically
- What are the most common viewport sizes and device pixel ratios for the target audience
- Are images user-uploaded (dynamic, unpredictable sizes) or editorial (controlled, known dimensions)

## Core Rules

1. **Modern formats.** Use AVIF as the primary format (50-60% smaller than JPEG at equivalent quality). WebP as the fallback (25-35% smaller than JPEG). Use the <picture> element with source elements ordered AVIF first, WebP second, JPEG last so the browser picks the best supported format.
2. **Responsive images.** Use srcset with width descriptors (image-400w.avif 400w, image-800w.avif 800w) and the sizes attribute to tell the browser which image to download based on the viewport width. This prevents downloading a 2000px image when the container is 400px wide.
3. **Lazy loading.** Add loading="lazy" to all below-the-fold images. Never lazy-load the LCP image — use loading="eager" and fetchpriority="high" on the hero image so it starts loading as early as possible in the resource priority queue.
4. **Image CDN for transforms.** Use an image CDN (Cloudinary, imgix, Vercel Image Optimization) that automatically serves the optimal format, size, and quality per request based on the Accept header and URL parameters. This eliminates the need to pre-generate multiple variants of every image.
5. **Right format for content type.** Use SVG for icons, logos, and simple illustrations (infinitely scalable, tiny file size). Use AVIF/WebP for photographs. Use PNG only when pixel-perfect transparency is required and AVIF is not supported. Use animated WebP or AVIF instead of GIF for better compression.
6. **Always specify dimensions.** Set width and height attributes on every <img> element so the browser can calculate the aspect ratio before the image loads and reserve the correct space. This prevents layout shift (CLS) when the image finishes loading.
7. **Quality tuning.** AVIF at quality 60-70 and WebP at quality 75-80 are usually visually indistinguishable from higher quality settings while being significantly smaller. Test quality levels with real images against your visual quality threshold. Over-compression creates visible artifacts, especially in gradients.
8. **Preload the LCP image.** Add <link rel="preload" as="image" href="hero.avif" type="image/avif"> for the above-the-fold hero image. Preloading starts the download before the HTML parser reaches the <img> tag, which can improve LCP by 200-500ms.
9. **Art direction with <picture>.** Use the <picture> element with media queries for different crop ratios at different viewport sizes. Show a wide landscape crop on desktop and a square or portrait crop on mobile rather than just scaling the same image down.
10. **Image decoding.** Add decoding="async" to non-critical images to allow the browser to decode them off the main thread. For the LCP image, use decoding="sync" to ensure it appears as soon as it is downloaded without an additional frame of delay.

## Output Format
Image optimization strategy document, responsive image markup with proper srcset/sizes/<picture> patterns, image CDN configuration, lazy loading implementation, and LCP image preload tags.

## Examples

### Example 1: Product Image Gallery Optimization
**Prompt:** "Optimize a product page with a hero image and a gallery of 8 product photos"
The hero image uses <picture> with AVIF and WebP sources, fetchpriority="high", loading="eager", and a <link rel="preload"> in the head. Gallery thumbnails use srcset with 200w, 400w, and 600w variants, loading="lazy", and decoding="async". Full-size gallery images load on-demand via dynamic import when the user opens the lightbox. All images have explicit width/height for CLS prevention. The image CDN auto-formats based on Accept headers.

## Advanced Techniques
- **Blur-up placeholder pattern** — Generate a tiny (20-pixel-wide) base64-encoded preview image inline in the HTML that displays immediately with a CSS blur filter, then crossfade to the full-resolution image when it loads
- **Content-aware cropping** — Use image CDN features like Cloudinary's gravity: auto or imgix's fit=crop&crop=faces to automatically focus on the most important part of the image when cropping for different aspect ratios
- **Client hints for automatic sizing** — Configure the server to read Sec-CH-Width and Sec-CH-DPR client hint headers and return the perfectly sized image without srcset, simplifying markup while maintaining optimal sizing
- **Image compression budgets** — Set per-image byte budgets (e.g., hero images under 100KB, thumbnails under 15KB) and automate quality adjustment in the build pipeline to meet them

## Common Mistakes
- Serving 4000px source images in 400px containers, wasting 90% of the bytes on pixels that are never displayed
- Using JPEG for icons, logos, and simple graphics that should be SVG, resulting in files 10-50x larger than necessary with worse quality at every scale
- Missing width and height attributes on images, causing Cumulative Layout Shift every time an image loads and pushes surrounding content
- Lazy loading the LCP hero image, which delays its loading until JavaScript executes and the Intersection Observer detects it in the viewport, adding hundreds of milliseconds to LCP
- Applying uniform compression quality to all images instead of tuning per image type — photographs tolerate lower quality than graphics with sharp edges and text
` },
  { id: 'form-validation', name: 'Form Validation Patterns', category: 'frontend', description: 'Build user-friendly form validation with real-time feedback, accessibility, and proper error presentation.', tags: ['forms', 'validation', 'ux', 'accessibility'], downloads: 3340, badge: '', date: '2026-01-30', content: `---
name: Form Validation Patterns
trigger: When implementing form validation
version: 1.0.0
---

# Form Validation Patterns

## Purpose
Validate forms in a way that actively helps users succeed rather than punishing their mistakes. Form validation directly impacts conversion rates, user satisfaction, and data quality. The best validation is invisible when the user does everything right, immediate when something is wrong, and always clear about what needs to change. Proper implementation requires balancing validation timing (when to check), error presentation (how to communicate), accessibility (screen reader announcements), and the client/server validation split.

## When to Trigger
- Building any form that collects user input (registration, checkout, settings, search filters)
- Improving an existing form's validation UX after user complaints about confusing error messages
- Implementing complex validation logic with cross-field dependencies or async server checks
- Making form validation accessible to screen reader and keyboard users

## Context Gathering
Before starting, check:
- What form library does the project use (React Hook Form, Formik, VeeValidate, Angular Reactive Forms) or is validation handled manually
- What validation schema library is in use or preferred (Zod, Yup, Joi, Valibot) for defining validation rules
- Are there existing form design patterns and error message conventions in the project's design system
- Does validation require async server checks (username availability, address verification, coupon code validation)

## Core Rules

1. **Validate on blur, re-validate on change.** Do not validate while the user is actively typing — it creates an annoying experience of constant error flashing. Validate when the field loses focus (blur). After an error is shown, re-validate on every keystroke so the error clears the instant the input becomes valid.
2. **Error messages say how to fix it.** "Email is required" is acceptable. "Enter a valid email address (e.g., name@example.com)" is better. Never communicate an error with only a red border or icon — always provide text that explains what is wrong and how to fix it. Error messages are help text, not punishment.
3. **Accessible error handling.** Associate each error message with its field using aria-describedby. Set aria-invalid="true" on fields with errors. Add error text to an aria-live="polite" region so screen readers announce new errors without requiring the user to tab to the field. Identify required fields with both visual indicators and aria-required="true".
4. **Client + server validation.** Client-side validation provides instant UX feedback. Server-side validation provides security and data integrity — never trust the client. Both must enforce the same rules. When server validation catches errors the client missed, surface them inline next to the relevant fields.
5. **Use a form library.** React Hook Form, Formik (React), VeeValidate (Vue), Angular Reactive Forms — these handle dirty/touched tracking, submission state, validation timing, and field registration. They eliminate dozens of useState calls and manual event handling. Do not reinvent form state management.
6. **Schema-based validation.** Define validation rules with Zod, Yup, or Valibot schemas. Share the same schema between client and server for guaranteed consistency. Schema validation is declarative, composable, and type-safe — it produces TypeScript types automatically.
7. **Cross-field validation.** Validate fields that depend on each other (password confirmation, date ranges, conditional required fields) at the form level, not the field level. Display cross-field errors near the relevant fields or in a summary section. Use Zod's refine() or superRefine() for complex cross-field rules.
8. **Async validation with debounce.** For checks that require server calls (username availability, email uniqueness, address verification), debounce the validation by 300-500ms. Show a loading indicator while checking. Cancel pending requests when the input changes.
9. **Preserve user input on error.** Never clear form fields when validation fails. Users should only need to fix the specific error, not re-enter everything. After server-side validation failure, repopulate all fields with the submitted values.
10. **Submit button state.** Disable the submit button during submission and show a loading indicator. Re-enable on completion or error. For forms with multiple validation errors, scroll to and focus the first errored field on submission to guide the user to the problem.

## Output Format
Form component with validation schema (Zod/Yup), field-level error display associated via aria-describedby, aria-invalid and aria-live attributes for screen readers, blur/change validation timing, and submit handling with loading state.

## Examples

### Example 1: Registration Form with Async Validation
**Prompt:** "Build a registration form with email, username, and password validation"
Use React Hook Form with a Zod schema that validates email format, username length (3-20 characters, alphanumeric), and password strength (8+ characters, uppercase, number, special character). Username validation includes a debounced async check against the server for availability. Each field validates on blur and re-validates on change after an error appears. Error messages are specific: "Username must be at least 3 characters" not "Invalid username." The submit button shows a spinner during registration and disables to prevent double submission.

## Advanced Techniques
- **Inline success indicators** — Show a green checkmark or subtle success state when a field passes validation, especially for complex fields like passwords, giving users positive feedback alongside error feedback
- **Progressive disclosure for complex forms** — Break long forms into steps with validation per step. Only show step 2 when step 1 is valid. Save progress between steps so users do not lose work.
- **Autofill-aware validation** — Detect browser autofill (check for the :-webkit-autofill pseudo-class) and validate autofilled fields on form focus rather than waiting for blur, since users often autofill and immediately submit
- **Error summary for long forms** — Display a summary of all errors at the top of long forms with anchor links to each errored field, especially after server-side validation returns multiple errors at once

## Common Mistakes
- Validating on every keystroke, which shows errors before the user has finished typing and creates a frustrating red-flash experience that makes users feel they are doing everything wrong
- Clearing the entire form when validation fails, forcing users to re-enter data they already typed correctly — this is a surefire way to lose users on checkout flows
- Using red asterisks as the only indicator of required fields without text labels, which is inaccessible to colorblind users and screen readers and ambiguous to everyone else
- Running only client-side validation without server-side validation, which allows malicious users to bypass all checks by disabling JavaScript or modifying requests directly
- Showing all errors at once on page load before the user has interacted with any field, creating an overwhelming wall of red that discourages engagement
` },
  { id: 'drag-and-drop', name: 'Drag and Drop UI', category: 'frontend', description: 'Implement accessible drag and drop with proper visual feedback, keyboard alternatives, and touch support.', tags: ['drag-drop', 'dnd', 'interaction', 'ui'], downloads: 2230, badge: '', date: '2026-02-25', content: `---
name: Drag and Drop UI
trigger: When implementing drag and drop functionality
version: 1.0.0
---

# Drag and Drop UI

## Purpose
Build drag and drop interfaces that work reliably across mouse, touch, and keyboard input while providing clear visual feedback and accessible alternatives for assistive technology users. Drag and drop is one of the most complex interaction patterns in web development — it involves pointer tracking, hit testing, scroll management, animation, state management, and accessibility concerns simultaneously. Using a well-tested library and following established UX patterns prevents the many subtle bugs that appear with custom implementations.

## When to Trigger
- Implementing sortable lists, kanban boards, or any UI where users rearrange items
- Building file drop zones for upload interfaces
- Creating drag-based layout builders, dashboard widget placement, or form builders
- Adding reorder functionality to settings panels, playlists, or priority queues

## Context Gathering
Before starting, check:
- What framework is the project using, since library choices differ (dnd-kit for React, Vue.Draggable for Vue, SortableJS for vanilla)
- Does the drag and drop need to work across multiple containers (kanban) or within a single list (reorder)
- Are touch devices a primary use case, requiring careful scroll interference prevention
- Does the application need to support drag and drop of external content (files from desktop, text from other apps)

## Core Rules

1. **Use a library.** Use dnd-kit (React), @hello-pangea/dnd (React), SortableJS (vanilla/any framework), or Vue.Draggable (Vue). The native HTML Drag and Drop API is inconsistent across browsers, does not support touch, provides minimal visual feedback, and makes accessible implementation extremely difficult.
2. **Visual feedback at every stage.** Show a grab cursor on the drag handle during hover. Animate the item lifting on drag start. Highlight valid drop zones during drag. Show a placeholder in the original position. Preview the item at the drop position. Animate settling into place on drop. Continuous visual feedback prevents user confusion.
3. **Keyboard alternative.** Every drag operation must be fully achievable with keyboard. Space to pick up, arrow keys to move position, Space to drop in the new position, Escape to cancel and return to original position. This is not optional — it is an accessibility requirement.
4. **Touch support.** Use a long press (200-300ms) to initiate drag on touch devices, distinguishing drag intent from scroll intent. Prevent the drag from interfering with page scrolling. Implement auto-scroll when the user drags near the container edges.
5. **Announce to screen readers.** Use an aria-live="assertive" region to announce every stage: "Item [name] picked up, position 2 of 5", "Item [name] moved, now position 3 of 5", "Item [name] dropped, final position 3 of 5", "Reorder cancelled, item returned to position 2 of 5."
6. **Drag handle for compound items.** When list items contain interactive elements (buttons, links, inputs), use an explicit drag handle (a grip icon) instead of making the entire item draggable. This prevents accidental drags when users try to click buttons within the item.
7. **Optimistic reorder with undo.** Apply the reorder visually and update local state immediately on drop. Sync to the server in the background. If the server rejects the change, revert to the previous order with a toast notification and undo option.
8. **Collision detection strategy.** Configure the collision detection algorithm based on the layout. Use closest-center for grid layouts. Use closest-corner or rectangle-intersection for list layouts. The wrong collision algorithm creates confusing behavior where items do not swap at the expected position.
9. **Scroll containers.** When the sortable list is inside a scrollable container, implement auto-scroll that activates when the drag cursor is within 50px of the container edge. Adjust scroll speed based on proximity to the edge. Support nested scroll containers.
10. **Performance with large lists.** Combine drag and drop with virtualization for lists with 100+ items. Only render visible items plus a small overscan. Libraries like dnd-kit support virtualized lists with custom sensors.

## Output Format
Drag and drop implementation with sortable items, drag handles, visual feedback animations, keyboard interaction handlers, aria-live announcements, auto-scroll configuration, and server synchronization logic.

## Examples

### Example 1: Kanban Board with Multi-Container Drag
**Prompt:** "Build a kanban board where tasks can be dragged between columns and reordered within columns"
Use dnd-kit with the DndContext provider, SortableContext per column, and useSortable on each task card. Configure collision detection with closestCorners for cross-container accuracy. Each column is a DroppableContainer. Drag overlay shows a semi-transparent copy of the task card. Auto-scroll activates near column edges. Keyboard users press Space to pick up a task, arrow keys to move between columns and positions, and Space to drop. Aria-live announces column transitions: "Task moved from To Do to In Progress."

## Advanced Techniques
- **Multi-select drag** — Allow users to select multiple items (Ctrl/Cmd+click) and drag them as a group, showing a count badge on the drag overlay and animating all selected items into their new positions on drop
- **Drag constraints and snap** — Apply movement constraints (horizontal only, vertical only, within bounds) and snap-to-grid behavior for layout builders and dashboard widget placement
- **Drag sensors for different inputs** — Configure pointer, keyboard, and touch sensors with different activation constraints (delay, distance threshold) to distinguish intentional drags from accidental pointer movements
- **Undo history for drag operations** — Maintain an undo stack of drag operations so users can Ctrl+Z to reverse accidental reorders, especially important for complex arrangements

## Common Mistakes
- Implementing drag and drop as the only way to reorder items without providing keyboard-accessible up/down buttons, making the feature unusable for keyboard and screen reader users
- Showing no visual indicator for valid drop zones during a drag, leaving users guessing where they can drop the item
- Breaking scroll behavior on mobile by intercepting touch events too aggressively, preventing users from scrolling past a draggable list
- Not debouncing reorder network requests, sending a server update on every intermediate position during a drag instead of only on drop
- Forgetting to handle the case where the drag is cancelled (Escape key, dropping outside valid zones), leaving the UI in an inconsistent state
` },
  { id: 'virtual-scrolling', name: 'Virtual Scrolling & Windowing', category: 'frontend', description: 'Render large lists and tables efficiently using virtualization — only mount visible items.', tags: ['virtualization', 'performance', 'lists', 'windowing'], downloads: 2670, badge: '', date: '2026-02-12', content: `---
name: Virtual Scrolling & Windowing
trigger: When rendering large lists or tables
version: 1.0.0
---

# Virtual Scrolling & Windowing

## Purpose
Render lists and tables containing thousands or millions of items without overwhelming the browser's DOM. Virtualization (also called windowing) keeps only the visible items plus a small overscan buffer mounted in the DOM at any time, recycling DOM nodes as the user scrolls. Without virtualization, a list of 10,000 items creates 10,000 DOM nodes that consume memory, slow down style recalculation, and make the page unresponsive. Virtualization is the critical technique for any data-heavy interface — chat logs, activity feeds, large tables, file browsers, or log viewers.

## When to Trigger
- Rendering lists or tables with more than 100-200 items where scrolling performance degrades
- Building data-heavy interfaces like admin dashboards, log viewers, or chat applications
- Displaying search results, file directories, or product catalogs that may contain thousands of entries
- Combining infinite scroll with large accumulated item counts

## Context Gathering
Before starting, check:
- Are list items fixed height (simpler, faster) or variable height (requires measurement and caching)
- Is the list vertical, horizontal, or a grid — each layout requires different virtualization configuration
- Does the list need to support dynamic content loading (infinite scroll) in addition to virtualization
- Are there accessibility requirements for keyboard navigation and screen reader announcements within the virtualized list

## Core Rules

1. **Use a virtualization library.** Use @tanstack/virtual (framework-agnostic), react-window or react-virtuoso (React), vue-virtual-scroller (Vue), or Angular CDK virtual scroll (Angular). Do not build virtualization from scratch — the edge cases (variable heights, resize handling, scroll momentum, sticky headers, RTL) are numerous and subtle.
2. **Fixed vs variable height.** Fixed-height items are significantly simpler and more performant because the library can calculate positions mathematically without measuring DOM elements. Variable-height items require measuring each item after render and caching the measurement. Always start with fixed heights if the design allows it.
3. **Overscan for smooth scrolling.** Render 5-10 extra items above and below the visible viewport. This buffer prevents blank flashes during fast scrolling because items are already mounted before they scroll into view. Too much overscan defeats the purpose; too little creates visual gaps.
4. **Keyboard navigation.** Arrow keys must move focus between items and scroll the list to keep the focused item visible. Tab should move into and out of the list as a single stop (roving tabindex pattern). Never break the logical focus order even though items are being recycled and repositioned.
5. **Search and scroll-to.** Implement scroll-to-index functionality for search results, anchor links, and programmatic navigation. The user should be able to jump to any item in the list instantly. Provide a custom in-list search UI since browser Ctrl+F cannot find items that are not in the DOM.
6. **Sticky headers in virtual lists.** If the list has section headers (alphabetical groupings, date separators), pin them to the top of the scroll container as the user scrolls past them. @tanstack/virtual supports sticky items, or implement with a separate fixed-position header element that updates based on scroll position.
7. **Dynamic item loading.** Combine virtualization with infinite scroll by detecting when the user scrolls near the end of the loaded data and triggering the next page fetch. Keep virtualization active as the total item count grows — the DOM should never contain more items than the viewport plus overscan regardless of total list size.
8. **Window vs container scrolling.** Decide whether the list scrolls within a fixed-height container or uses the browser window as the scroll container. Window scrolling feels more natural on mobile and works with the URL scroll position, but container scrolling allows multiple scrollable areas on the same page.
9. **Resize handling.** Recalculate item measurements and visible range when the container or window resizes. Use ResizeObserver on the scroll container. For variable-height items, invalidate cached measurements when content changes (e.g., text wrapping differently at a new width).
10. **Horizontal and grid virtualization.** Apply the same principles to horizontal lists (image carousels, timelines) and grids (photo galleries, product grids). Grid virtualization must track both row and column positions. Use the library's grid mode or combine row virtualization with column virtualization.

## Output Format
Virtualized list or table component with proper item sizing (fixed or measured), overscan configuration, keyboard navigation handlers, scroll-to-index API, and integration with data fetching for dynamic loading.

## Examples

### Example 1: Chat Application Message List
**Prompt:** "Build a chat message list that handles 50,000+ messages with smooth scrolling"
Use @tanstack/virtual with variable-height items since messages vary in length. Measure each message after initial render and cache the height. Set overscan to 10. Implement scroll-to-bottom for new messages with smooth scrolling. Add scroll-to-index for message search results. Load older messages when the user scrolls to the top (reverse infinite scroll). Pin date separator headers as sticky elements. Keep the scroll position stable when new messages are prepended above the viewport.

## Advanced Techniques
- **Reverse scroll direction** — For chat-style UIs where new items appear at the bottom, anchor the scroll position to the bottom and load older items when scrolling up, maintaining stable scroll position when items are prepended
- **Cell-level virtualization** — For large grids (spreadsheet-like), virtualize both rows and columns so only visible cells are rendered, enabling grids with thousands of rows and hundreds of columns
- **Placeholder items during measurement** — For variable-height items, render a placeholder with an estimated height first, measure the actual rendered height, then update the layout in a single animation frame to prevent layout thrashing
- **Scroll position persistence** — Save the scroll offset or the first visible item index to URL state or session storage so the user returns to the same position after navigation or page refresh

## Common Mistakes
- Rendering 10,000+ DOM nodes in a non-virtualized list, causing multi-second style recalculation pauses and unresponsive scrolling
- Not providing a loading indicator at the bottom of an infinite scroll list, leaving users uncertain whether more items are loading or the list has ended
- Breaking browser Ctrl+F search without providing a custom in-list search UI, making it impossible for users to find specific items in a long list
- Setting overscan too low (0-1), which causes visible blank space flashing during normal scrolling, or too high (50+), which negates the performance benefit of virtualization
- Forgetting to handle the case where item content changes height dynamically (accordion expansion, image load, text content update), causing misaligned items and scroll jumps
` },
  { id: 'micro-frontends', name: 'Micro-Frontend Architecture', category: 'frontend', description: 'Build micro-frontends with Module Federation, single-spa, or iframe-based composition for team autonomy.', tags: ['micro-frontends', 'architecture', 'module-federation', 'scaling'], downloads: 1890, badge: 'new', date: '2026-03-20', content: `---
name: Micro-Frontend Architecture
trigger: When designing micro-frontend architecture
version: 1.0.0
---

# Micro-Frontend Architecture

## Purpose
Enable multiple autonomous teams to build, test, and deploy frontend features independently without coordinating releases, sharing a single codebase, or blocking each other. Micro-frontends apply microservice principles to the UI layer — each team owns a vertical slice of the product (checkout, search, profile) and ships it on their own schedule. This architecture is justified for organizations with 3+ frontend teams where deployment independence outweighs the complexity cost. For smaller teams, a well-structured monolith is simpler and more efficient.

## When to Trigger
- Multiple teams need to work on the same user-facing application without coordinating deployments
- A monolithic frontend has grown so large that build times, merge conflicts, and release coordination have become bottlenecks
- The organization is adopting a vertical team structure where each team owns a full feature from API to UI
- Migrating from a legacy frontend incrementally by wrapping new micro-frontends alongside the existing application

## Context Gathering
Before starting, check:
- How many teams will contribute micro-frontends, and does the organizational structure justify the added complexity
- What composition strategy aligns with the deployment infrastructure (Module Federation needs webpack/rspack, native federation supports Vite)
- Is there an existing design system or component library, and how will it be shared and versioned across micro-frontends
- What is the performance budget for the total application, and how will it be allocated across micro-frontends

## Core Rules

1. **Choose the right composition.** Build-time composition (npm packages) for shared libraries with coordinated versions. Runtime composition (Module Federation, native federation) for independent deployments where each team deploys without rebuilding others. Server-side composition (edge-side includes, Tailor) for content-heavy pages where the server assembles fragments.
2. **Shared design system.** All micro-frontends must use the same component library to maintain visual consistency. Version the design system independently with semantic versioning. Breaking changes require coordinated upgrades with a migration window, not instant adoption.
3. **Communication via events.** Use CustomEvent on the window or a shared event bus for cross-microfrontend communication. Never import code directly between micro-frontends — this creates coupling that defeats independent deployment. Define a typed event contract that all teams agree on.
4. **Shared nothing architecture.** Each micro-frontend owns its state, routing segment, API calls, and data fetching. Share only the component library, authentication token, and routing shell. The less shared, the more independent each team can be.
5. **Performance budget per team.** Assign each micro-frontend a bundle size budget (e.g., 150KB gzipped). Monitor budgets in CI. One team's dependency bloat should not degrade the performance of the entire application. Shared framework code counts against a shared budget.
6. **Framework singleton strategy.** Ensure only one copy of React (or Vue, Angular) loads at runtime. Use Module Federation's shared configuration with singleton: true and strictVersion: false. Running multiple framework instances causes subtle bugs, doubles memory usage, and breaks context propagation.
7. **Routing ownership.** The application shell owns the top-level router and delegates route segments to micro-frontends. Each micro-frontend manages its own sub-routes. Route boundaries are the natural seam between micro-frontends. Define the route contract explicitly.
8. **Independent CI/CD pipelines.** Each micro-frontend has its own repository (or monorepo package), build pipeline, test suite, and deployment process. A change in one micro-frontend should not trigger builds or deployments of others. Use semantic versioning and contract tests at integration points.
9. **Graceful degradation.** If one micro-frontend fails to load, the rest of the application must remain functional. Wrap each micro-frontend mount point in an error boundary with a fallback UI. Implement timeout and retry logic for dynamic imports.
10. **Team autonomy with contracts.** Define clear contracts between micro-frontends: shared events, URL parameters, authentication interface, and component library version range. Within these contracts, teams have full autonomy over technology choices, state management, and internal architecture.

## Output Format
Architecture diagram showing composition strategy, routing ownership, shared dependencies, communication protocol, performance budget allocation, and CI/CD pipeline structure for each micro-frontend.

## Examples

### Example 1: E-Commerce Platform with Module Federation
**Prompt:** "Design a micro-frontend architecture for an e-commerce site with separate teams for product catalog, checkout, and user account"
The application shell (host) provides the header, footer, authentication context, and top-level router. Product catalog is a remote micro-frontend that owns /products/* routes. Checkout is a remote that owns /cart and /checkout/* routes. User account is a remote for /account/* routes. All share React as a singleton, the design system as a shared package, and communicate cart state via CustomEvent on the window. Each team deploys independently via Module Federation with webpack. The shell gracefully handles remote loading failures.

## Advanced Techniques
- **Native Federation for Vite projects** — Use @softarc/native-federation or vite-plugin-federation for Module Federation-like capabilities in Vite-based projects, enabling runtime composition without webpack
- **Contract testing at boundaries** — Use Pact or similar contract testing tools to verify that the event contracts and shared interfaces between micro-frontends remain compatible across independent deployments
- **Incremental migration from monolith** — Wrap the legacy monolith in an application shell and gradually extract features into micro-frontends, running old and new code side-by-side with route-based switching
- **Shared state via URL** — Use URL search parameters as a universal, framework-agnostic communication channel between micro-frontends for state like selected filters, search queries, and active tabs

## Common Mistakes
- Sharing global state (Redux store, context) across micro-frontends, which creates tight coupling that prevents independent deployment and turns the micro-frontend architecture into a distributed monolith
- Running multiple versions of React simultaneously because Module Federation shared configuration was not set up correctly, resulting in doubled bundle size and broken hooks/context
- Adopting micro-frontends for a single small team, introducing unnecessary complexity (service mesh, federation config, contract management) that a simple monolith handles trivially
- Not defining clear ownership boundaries, resulting in micro-frontends that depend on each other's internal APIs and cannot be deployed independently
- Ignoring the cumulative performance impact of multiple micro-frontends each adding their own dependencies, exceeding the total performance budget without any single team being over their allocation
` },
  { id: 'storybook-components', name: 'Storybook Component Development', category: 'frontend', description: 'Build component libraries with Storybook — stories, controls, docs, visual testing, and design system integration.', tags: ['storybook', 'components', 'documentation', 'testing'], downloads: 3120, badge: '', date: '2026-02-18', content: `---
name: Storybook Component Development
trigger: When building a component library with Storybook
version: 1.0.0
---

# Storybook Component Development

## Purpose
Develop, document, and test UI components in isolation using Storybook, the industry-standard tool for component-driven development. Storybook enables developers to build components outside of the application context, verify every visual state, generate interactive documentation, and run visual regression tests. A well-maintained Storybook serves as the single source of truth for a design system — showing exactly how components look and behave in every state, theme, and viewport size.

## When to Trigger
- Building a component library or design system that multiple teams or projects consume
- Developing complex components that have many visual states (default, hover, loading, error, empty, disabled)
- Setting up visual regression testing to catch unintended visual changes in pull requests
- Creating interactive documentation for components so designers and developers share a common reference

## Context Gathering
Before starting, check:
- Which version of Storybook is in use (v7 vs v8), since the configuration format and features differ significantly
- What framework integration is needed (React, Vue, Angular, Svelte, Web Components)
- Is there an existing Storybook configuration with global decorators, themes, or viewports already set up
- Does the team use visual regression testing (Chromatic, Percy, Playwright visual comparisons) that integrates with Storybook

## Core Rules

1. **One story per state.** Create separate stories for each visual state: Default, Hover, Loading, Error, Empty, Disabled, WithLongContent. Name stories clearly so they serve as documentation. A component with 8 stories is more useful than one story with 8 toggled args.
2. **Args for interactivity.** Use args and controls so viewers can manipulate props in the Storybook UI without writing code. This enables designers to explore the component's full range and developers to test edge cases. Document prop types with TypeScript for accurate control generation.
3. **Autodocs for documentation.** Use the autodocs tag to automatically generate docs pages from stories, JSDoc comments, and TypeScript types. Add markdown content with MDX for usage guidelines, accessibility notes, and design rationale. Autodocs are the component's living specification.
4. **Decorators for context.** Use decorators to wrap stories in required providers (theme, i18n, router, query client). Apply global decorators in .storybook/preview.ts for app-level context. Use story-level decorators for component-specific wrappers like layout containers.
5. **Visual regression testing.** Connect Storybook to Chromatic, Percy, or run Playwright visual comparisons against Storybook stories. Every pull request generates visual diffs of changed components, catching unintended visual regressions before they reach production.
6. **Interaction tests.** Use Storybook's play function to write interaction tests directly in stories. Simulate user actions (click, type, hover) and assert on the resulting state. These tests run in the browser and can verify complex interactive behavior like form submission flows.
7. **Viewport and theme matrix.** Create stories that show the component at different viewport sizes (mobile, tablet, desktop) and in different themes (light, dark, high-contrast). Use Storybook's viewports and globals to configure these dimensions.
8. **Mock data and API handlers.** Use MSW (Mock Service Worker) addon or static mock data for stories that depend on API data. Stories must never hit real APIs because they need to be deterministic, fast, and work offline.
9. **Component composition stories.** Beyond individual component stories, create composition stories that show how components work together in realistic layouts (a form with inputs, validation, and submit button; a card grid with pagination). These demonstrate integration patterns.
10. **Accessibility addon.** Enable the @storybook/addon-a11y addon that runs axe-core checks on every story. Accessibility violations appear in the Storybook panel alongside the component preview. This catches WCAG issues during development before they reach review.

## Output Format
Story file (ComponentName.stories.tsx) with meta configuration, multiple stories covering all visual states, args for interactive controls, play functions for interaction tests, and autodocs tag for documentation generation.

## Examples

### Example 1: Button Component Stories
**Prompt:** "Create comprehensive Storybook stories for a Button component with variants and sizes"
Define meta with component, title, args defaults, and autodocs tag. Create stories: Default, Primary, Secondary, Ghost, Destructive (variants), Small, Medium, Large (sizes), Loading (with spinner), Disabled, WithIcon, IconOnly, FullWidth. Add a play function to the Default story that clicks the button and verifies the onClick handler fires. Add dark mode and mobile viewport stories. Configure the a11y addon to verify color contrast for each variant.

## Advanced Techniques
- **Storybook test runner in CI** — Use @storybook/test-runner to execute all play functions and accessibility checks in CI, ensuring stories do not break and components remain accessible across commits
- **Design token integration** — Display the design tokens used by each component in the Storybook docs panel, bridging the gap between design specifications and implementation
- **Figma plugin integration** — Use the Storybook Connect plugin for Figma to link Figma design components to their Storybook implementations, enabling designers to verify that code matches designs
- **Custom addons for project needs** — Build custom Storybook addons for project-specific needs like locale switching, feature flag toggling, or user role simulation that affect component rendering

## Common Mistakes
- Creating stories that depend on external APIs or databases, which makes them slow, flaky, and broken when the API is down or returns different data
- Writing one mega-story with many args instead of individual named stories per state, which makes visual regression testing less useful and the story list harder to browse
- Forgetting dark mode stories, so dark mode bugs are not caught until production when the component library renders incorrectly with an inverted color scheme
- Not maintaining Storybook stories when components change, allowing the documentation to drift from the actual implementation and become untrustworthy
- Skipping interaction tests in stories because "it works in the app," missing the opportunity to have deterministic, isolated tests that are faster and more reliable than full integration tests
` },
  { id: 'data-tables', name: 'Data Table Component', category: 'frontend', description: 'Build powerful data tables with sorting, filtering, pagination, column resizing, and virtual scrolling.', tags: ['table', 'data-grid', 'sorting', 'filtering'], downloads: 3670, badge: '', date: '2026-01-14', content: `---
name: Data Table Component
trigger: When building a data table or data grid
version: 1.0.0
---

# Data Table Component

## Purpose
Build powerful, accessible data tables that handle large datasets with sorting, filtering, pagination, column resizing, row selection, and responsive behavior. Data tables are one of the most complex UI components in frontend development because they must handle diverse data types, user interaction patterns, and accessibility requirements simultaneously. Using a headless table library like TanStack Table provides the logic layer (sorting, filtering, pagination, grouping) while giving you full control over the visual presentation and custom cell rendering.

## When to Trigger
- Displaying tabular data from APIs with sorting, filtering, and pagination requirements
- Building admin dashboards, CRM interfaces, or any data-heavy back-office application
- Replacing a basic HTML table with an interactive, feature-rich data grid
- Implementing server-side table operations for datasets too large to load into the browser

## Context Gathering
Before starting, check:
- How large is the dataset — under 1,000 rows can be handled client-side; over 10,000 rows requires server-side pagination and sorting
- What features are needed beyond basic display: sorting, filtering, grouping, row selection, column resizing, inline editing, column pinning
- Does the table need to be responsive, and what is the mobile experience expectation (hidden columns, card layout, horizontal scroll)
- Is there an existing table component in the project's design system or a preferred headless table library

## Core Rules

1. **Use TanStack Table.** TanStack Table is the headless standard for table logic — it handles sorting, filtering, pagination, grouping, row selection, column ordering, and column pinning without prescribing any UI. You control the rendering with your own components and styles. It is type-safe with TypeScript generics.
2. **Server-side for large datasets.** If the dataset exceeds 10,000 rows, implement server-side pagination, sorting, and filtering. Send page, pageSize, sortBy, and filter parameters as query parameters. The server returns only the current page of data plus total count metadata. Client-side processing of large datasets causes browser freezes.
3. **Column configuration.** Define columns as objects with accessor functions (or string keys), header labels, cell renderers, and feature flags (sortable, filterable, resizable, pinnable). Use TypeScript generics to ensure type safety between row data and accessor functions.
4. **Responsive design.** Hide less-important columns on small screens with a column visibility toggle. Alternatively, switch to a card layout or stacked layout on mobile where each row becomes a card with label-value pairs. Horizontal scrolling is acceptable for data-dense tables but should not be the only mobile strategy.
5. **Keyboard navigation.** Implement arrow key navigation between cells, Enter to activate edit mode, Escape to cancel editing, Tab to move to the next interactive element. Table headers must include aria-sort="ascending|descending|none" to communicate sort state to screen readers.
6. **Column filtering UI.** Provide filter UIs appropriate to the data type: text input for strings, number range for numeric columns, date picker for date columns, multi-select for enum/category columns. Show active filters clearly with a way to clear individual filters and all filters at once.
7. **Row selection patterns.** Implement checkbox-based row selection with a header checkbox for select-all. Support Shift+click for range selection. Show a bulk action toolbar when rows are selected. Track selection by row ID, not index, so selection persists across sorting and pagination.
8. **Column resizing and reordering.** Allow users to resize columns by dragging column borders. Support column reordering via drag-and-drop. Persist column widths and order in localStorage or user preferences so customizations survive page reloads.
9. **Loading and empty states.** Show skeleton rows during initial data fetch and overlay during subsequent fetches (sort/filter changes). Display a meaningful empty state when no data matches the current filters, with a suggestion to adjust filters or a call to action.
10. **Export functionality.** Provide CSV and/or Excel export for the current filtered/sorted view. For server-side tables, the export should request all matching rows (not just the current page) and generate the file client-side or trigger a server-side export job for very large datasets.

## Output Format
Table component with TanStack Table configuration, column definitions with type-safe accessors, sorting/filtering/pagination handlers, responsive behavior, keyboard navigation, row selection, and loading/empty states.

## Examples

### Example 1: Admin User Management Table
**Prompt:** "Build a user management table with sorting, filtering, pagination, and bulk actions"
Configure TanStack Table with columns for name, email, role (filterable dropdown), status (active/inactive badge), last login (date-sorted), and actions (edit/delete buttons). Implement server-side pagination with page size selector (10/25/50/100). Add a text search filter that searches across name and email server-side. Row selection with checkboxes enables bulk actions (activate, deactivate, delete) shown in a toolbar that appears when rows are selected. Column headers show sort indicators and click to toggle ascending/descending/none.

## Advanced Techniques
- **Virtualized rows for medium datasets** — For tables with 1,000-10,000 rows where client-side data is feasible, combine TanStack Table with TanStack Virtual to render only visible rows while keeping full client-side sorting and filtering
- **Column pinning** — Pin important columns (ID, name, actions) to the left or right edges so they remain visible when the user horizontally scrolls through many columns
- **Grouped rows with aggregation** — Group rows by a column value (department, category) with expandable groups and show aggregate values (count, sum, average) in the group header rows
- **Inline cell editing** — Make cells editable on double-click with input controls appropriate to the data type, validating changes and saving via optimistic API mutation

## Common Mistakes
- Loading the entire dataset into browser memory for large tables, causing multi-second freezes during sorting and filtering when the dataset exceeds a few thousand rows
- Building a custom table implementation from scratch when TanStack Table handles all the complex logic (multi-column sort, nested filters, pagination math) with a tested, type-safe API
- Showing no loading indicator during data fetching, leaving users staring at stale data or an empty table without knowing whether the application is working
- Forgetting accessible table markup (proper th elements, aria-sort on sortable headers, caption or aria-label on the table), making the data inaccessible to screen reader users
- Not providing an empty state with guidance when filters return zero results, leaving users confused about whether there is truly no data or the filters are too restrictive
` },
  { id: 'rich-text-editor', name: 'Rich Text Editor Integration', category: 'frontend', description: 'Integrate rich text editors — TipTap, ProseMirror, Slate, or Lexical — with proper content handling.', tags: ['editor', 'rich-text', 'wysiwyg', 'content'], downloads: 2010, badge: '', date: '2026-03-05', content: `---
name: Rich Text Editor Integration
trigger: When adding a rich text editor to an application
version: 1.0.0
---

# Rich Text Editor Integration

## Purpose
Integrate a rich text editor that is reliable, extensible, and produces clean structured output rather than raw HTML. Rich text editing is one of the hardest problems in frontend development because it involves contenteditable (a notoriously inconsistent browser API), custom document models, input handling across platforms, and sanitization to prevent XSS attacks. Choosing the right editor framework and configuring it properly — with a strict schema, appropriate toolbar, and clean serialization — prevents data corruption, security vulnerabilities, and unmaintainable code.

## When to Trigger
- Adding a rich text or WYSIWYG editor to an application (CMS, blog platform, email composer, note-taking app)
- Replacing a basic textarea with structured content editing capabilities
- Implementing collaborative real-time editing features
- Migrating from one editor library to another or upgrading a legacy editor integration

## Context Gathering
Before starting, check:
- What content types are needed (basic formatting, headings, lists, images, tables, embeds, code blocks, mentions)
- Is real-time collaborative editing required now or in the future, since this significantly constrains the editor choice
- What is the content storage format (JSON document tree, HTML, Markdown) and where is content rendered (same app, email, mobile app, PDF)
- What is the expected content volume and editor performance requirement (short comments vs long-form articles vs full documents)

## Core Rules

1. **Choose based on needs.** TipTap (built on ProseMirror) for structured content with a rich extension ecosystem. Slate for highly custom document models where you need full control. Lexical for performance-critical editors and Meta ecosystem integration. Quill for simple, quick-to-implement editing with fewer customization needs.
2. **Schema-defined content.** Define exactly which block types (paragraph, heading, list, image) and inline marks (bold, italic, link) are allowed in the editor schema. The schema rejects content that does not conform, preventing XSS injection, pasted garbage, and data quality degradation. The schema is the editor's type system.
3. **Separate content from rendering.** Store content as a JSON document tree (ProseMirror JSON, Lexical state, Slate value), not raw HTML. Render the document to HTML, React components, or any other format on output. This separation enables multi-format export (HTML for web, plain text for email, Markdown for documentation) and makes content migration safer.
4. **Toolbar follows selection.** Use a floating toolbar that appears at the text selection for inline formatting (bold, italic, link). Use a fixed toolbar for block-level operations in heavy editing contexts. Show only contextually relevant options — do not show table formatting when the cursor is outside a table.
5. **Collaborative editing considerations.** If real-time collaboration is needed, choose an editor with CRDT support from the start (TipTap with Yjs, Lexical with collaboration plugin). Retrofitting collaboration onto an editor that does not support it is practically impossible. CRDTs handle conflict resolution automatically.
6. **Input rules and shortcuts.** Configure Markdown-style input rules (# for heading, ** for bold, - for list) that transform typed patterns into formatted content. These shortcuts make experienced users significantly faster. Also support standard keyboard shortcuts (Ctrl+B for bold, Ctrl+K for link).
7. **Paste handling.** Configure paste handling to strip unwanted formatting from pasted content (especially from Word and Google Docs, which paste deeply nested HTML with inline styles). Map pasted elements to your schema, discarding anything that does not fit.
8. **Image and media handling.** Implement image upload with drag-and-drop, paste from clipboard, and file picker. Upload to your storage backend and insert the URL into the document. Show upload progress inline. For videos and embeds, use oEmbed or a whitelist of allowed sources.
9. **Mention and autocomplete.** For @mention functionality, implement a plugin that detects the trigger character, shows a suggestion popup, and inserts a structured mention node. Mentions should store both the display name and a stable ID so they resolve correctly even if the referenced entity is renamed.
10. **Content sanitization on output.** Even with a schema-controlled editor, sanitize HTML output before rendering with DOMPurify or a server-side sanitizer. The editor schema prevents most injection, but defense in depth is essential for user-generated content.

## Output Format
Editor integration with library setup, schema/extension configuration, toolbar component, content serialization/deserialization, image upload handler, and paste handling rules.

## Examples

### Example 1: Blog Post Editor with TipTap
**Prompt:** "Build a blog post editor with headings, lists, images, code blocks, and link embedding"
Configure TipTap with extensions: StarterKit (basic formatting), Heading (levels 2-4), Image (with upload handler), CodeBlockLowlight (syntax highlighting), Link (with URL validation), Placeholder. Create a floating toolbar for inline marks and a slash command menu (/) for block insertion. Store content as TipTap JSON. Implement a serialize function that converts to HTML for the blog frontend and plain text for RSS feeds. Paste handling strips Word formatting while preserving semantic structure.

## Advanced Techniques
- **Slash command menu** — Implement a "/" command trigger that opens a searchable menu of block types (heading, image, code, table, divider), matching the Notion-style editing pattern that users increasingly expect
- **Custom node views** — Build complex embedded content (interactive polls, code sandboxes, math equations) as custom node views with their own React/Vue components rendered inside the editor content
- **Version history** — Store snapshots of the document state at save points and implement a diff viewer that highlights changes between versions, enabling undo-to-version and change review workflows
- **AI writing assistance** — Integrate an AI completion endpoint that generates text suggestions based on the current document context, triggered by a keyboard shortcut or toolbar button

## Common Mistakes
- Storing raw HTML from the editor directly in the database without sanitization, creating XSS vulnerabilities that allow injected scripts to execute when the content is rendered for other users
- Using contenteditable directly without an editor framework, leading to a maintenance nightmare of browser inconsistency bugs, cursor management issues, and format corruption that multiplies across browser versions
- Building a custom rich text editor from scratch instead of using an established framework, underestimating the thousands of edge cases in content editing that TipTap, Slate, and Lexical have already solved
- Not defining a content schema, allowing users to paste arbitrary HTML with deeply nested structures and inline styles that corrupt the document model and break rendering
- Ignoring paste handling from Microsoft Word and Google Docs, which inject dozens of invisible span elements, inline styles, and proprietary markup that degrades content quality
` },
  { id: 'search-autocomplete', name: 'Search & Autocomplete UI', category: 'frontend', description: 'Build fast, accessible search with debounced input, keyboard navigation, and highlighted results.', tags: ['search', 'autocomplete', 'combobox', 'ux'], downloads: 2890, badge: '', date: '2026-02-22', content: `---
name: Search & Autocomplete UI
trigger: When building search or autocomplete functionality
version: 1.0.0
---

# Search & Autocomplete UI

## Purpose
Build search interfaces that are fast, accessible, and help users find what they need with minimal effort. Search is often the primary navigation method for content-heavy applications, and autocomplete transforms it from a query-and-wait experience into an interactive, guided discovery process. A well-implemented search combines debounced API calls, keyboard navigation, ARIA combobox semantics, highlighted matches, and contextual suggestions to create an experience that feels instant and intelligent.

## When to Trigger
- Adding search functionality to a website, application, or content platform
- Building autocomplete, typeahead, or command palette components
- Improving an existing search UI with keyboard navigation, accessibility, or better suggestion logic
- Implementing global search (Cmd+K) or contextual search within specific sections

## Context Gathering
Before starting, check:
- Is search powered by a dedicated search service (Algolia, Meilisearch, Elasticsearch) or a simple database query
- What is the expected result count and latency — this determines whether results can be shown as-you-type or need a separate results page
- Does the search need to handle multiple content types (products, articles, users) with different display formats
- Are there existing command palette libraries (cmdk, kbar) in use or preferred

## Core Rules

1. **Debounce input.** Wait 200-300ms after the user stops typing before sending a search request. Cancel pending requests when new input arrives using AbortController. This prevents flooding the server with requests for every keystroke and ensures only the final query is processed.
2. **Keyboard navigation.** Arrow keys navigate through results, Enter selects the highlighted result, Escape closes the dropdown. The highlighted result must be visually distinct and tracked with aria-activedescendant on the input element. Home/End jump to the first/last result.
3. **ARIA combobox pattern.** Apply role="combobox" and aria-expanded on the input, role="listbox" on the results container, and role="option" on each result item. Set aria-autocomplete="list" on the input and aria-activedescendant pointing to the currently highlighted option's ID. This enables screen readers to announce results as the user navigates.
4. **Highlight matching text.** Bold or highlight the portion of each result that matches the query. This helps users scan results visually and confirms that the search matched what they intended. Use a mark element or span with a highlight class around matching segments.
5. **Recent and popular suggestions.** When the input is focused but empty, show recent searches (from localStorage) and popular/trending queries. This cold-starts the search experience, helping users who are browsing rather than looking for something specific.
6. **Loading and empty states.** Show a subtle loading indicator (spinner in the input or skeleton results) while fetching. When no results match, display a helpful empty state with alternative suggestions or a prompt to broaden the search. Never show an empty dropdown with no explanation.
7. **Multi-category results.** Group results by type (Products, Articles, Users) with section headers in the dropdown. Allow keyboard navigation across categories. Show a "View all [type] results" link at the end of each category for deeper exploration.
8. **Command palette integration.** For global search, implement a Cmd+K / Ctrl+K shortcut that opens a centered command palette with search. Include both search results and quick actions (navigate to settings, create new item, toggle theme) for power-user productivity.
9. **Search analytics.** Track what users search for, which results they click, and what searches return zero results. Zero-result queries reveal content gaps. Low-click queries reveal relevance problems. This data drives search improvements.
10. **Mobile-optimized search.** On mobile, expand the search input to full-width when focused. Show results in a full-screen overlay rather than a small dropdown. Use inputmode="search" for the appropriate mobile keyboard. Handle the virtual keyboard's impact on viewport height.

## Output Format
Search component with debounced input, results listbox with keyboard navigation, ARIA combobox attributes, match highlighting, recent/popular suggestions, loading/empty states, and mobile-responsive layout.

## Examples

### Example 1: E-Commerce Product Search
**Prompt:** "Build a product search with autocomplete, category suggestions, and recent searches"
Create a combobox component with a debounced input (250ms) connected to an Algolia search index. Show recent searches on focus (stored in localStorage, max 5). As the user types, display results grouped by category (Products with thumbnail/price, Categories with item counts, Brands). Highlight matching text in each result. Arrow keys navigate across all sections. Enter navigates to the selected result. Escape closes and restores the previous query. Mobile view opens a full-screen search overlay.

## Advanced Techniques
- **Instant search with faceted filtering** — Combine the search input with facet filters (category, price range, brand) that update results in real-time, using Algolia InstantSearch or Meilisearch for sub-50ms response times
- **Fuzzy matching and typo tolerance** — Configure the search backend to handle typos, plurals, and synonyms so "iphon" matches "iPhone" and "laptop bag" matches "notebook case"
- **Search result previews** — Show a preview panel alongside the results list that displays more detail (product image, description, price) for the currently highlighted result without requiring a click
- **Voice search** — Add a microphone button that uses the Web Speech API to capture voice input and populate the search field, expanding search accessibility for users who prefer voice input

## Common Mistakes
- Searching on every keystroke without debouncing, sending dozens of API requests per second that overwhelm the server and potentially incur search-as-a-service costs
- Not implementing keyboard navigation in the results dropdown, making the search unusable for keyboard users who must tab through every result or give up
- Showing a dropdown that covers important page content without providing a way to dismiss it (Escape key, click outside, clear button), trapping users in the search context
- Not cancelling pending search requests when the input changes, causing race conditions where an older slow query overwrites newer fast query results
- Forgetting to handle the empty search state when the input is focused but empty, showing either nothing or a confusing loading spinner instead of helpful suggestions
` },
  { id: 'error-boundaries', name: 'Error Boundary Patterns', category: 'frontend', description: 'Implement React error boundaries with graceful fallbacks, error reporting, and recovery mechanisms.', tags: ['error-handling', 'react', 'resilience', 'boundaries'], downloads: 2340, badge: '', date: '2026-02-28', content: `---
name: Error Boundary Patterns
trigger: When implementing error boundaries in React
version: 1.0.0
---

# Error Boundary Patterns

## Purpose
Prevent a single component error from crashing the entire React application by catching rendering errors at strategic boundaries and displaying helpful fallback UIs that enable recovery. Without error boundaries, any unhandled exception during rendering unmounts the entire component tree, leaving users with a blank white screen and no way to recover. Properly placed error boundaries isolate failures to the smallest possible section, report errors to monitoring services, and give users clear paths to retry or navigate away.

## When to Trigger
- Setting up error handling architecture for a new React application
- A component crash is causing the entire page to go blank instead of showing a fallback
- Implementing error recovery patterns (retry, navigate away, reset state) for unreliable data sources
- Integrating error boundaries with Suspense boundaries for async data fetching

## Context Gathering
Before starting, check:
- What error tracking service is in use (Sentry, Bugsnag, Datadog, LogRocket) and how should errors be reported
- Are there existing error boundary components in the project or a preferred library (react-error-boundary)
- Which sections of the UI are independent enough to have their own error boundaries
- Is the project using React Suspense for data fetching, which needs paired error boundaries

## Core Rules

1. **Granular boundaries.** Do not wrap the entire app in a single error boundary. Place error boundaries around each independent section — sidebar, main content area, individual widgets, modals, and third-party integrations. When the weather widget crashes, the rest of the dashboard should continue working.
2. **Useful fallback UI.** Show the user what went wrong in plain language, provide a retry button that resets the error boundary and re-renders the component, and offer a link to navigate away or contact support. "Something went wrong" with no actions is not helpful. The fallback must match the visual design of the application.
3. **Report errors.** Send every caught error to your error tracking service (Sentry, Bugsnag) with the component stack trace, user context (ID, route, recent actions), and the error boundary location. This data is essential for diagnosing production issues that are impossible to reproduce locally.
4. **Reset on navigation.** Reset error boundaries when the route changes so users do not get permanently stuck on an error screen. Use key={location.pathname} on the error boundary component or use react-error-boundary's resetKeys prop tied to navigation state. The error may be specific to the previous route's data.
5. **Suspense + Error Boundary together.** Wrap async components (data fetching with Suspense) in both a Suspense boundary (for the loading state) and an Error Boundary (for the error state). They are complementary — Suspense handles the pending state, Error Boundary handles the rejected state.
6. **Use react-error-boundary library.** The react-error-boundary package provides a flexible ErrorBoundary component with fallbackRender, onError, onReset, and resetKeys props. It eliminates the need to write class components manually and provides hooks (useErrorBoundary) for imperative error throwing.
7. **Defensive fallback rendering.** Ensure fallback UIs are extremely simple and cannot throw errors themselves. A fallback that crashes creates an infinite error loop. Use only basic HTML elements, inline styles, and static content in fallbacks — no complex components, no data fetching, no hooks.
8. **Handle async errors explicitly.** Error boundaries only catch synchronous errors during rendering. Errors in event handlers, setTimeout callbacks, and async functions must be caught with try/catch and either handled locally or re-thrown via useErrorBoundary() hook to trigger the nearest error boundary.
9. **Error boundary hierarchy.** Create a hierarchy of boundaries: a root boundary with a full-page error screen as the last resort, section boundaries with section-specific fallbacks, and component boundaries for particularly unreliable features. Each level provides a more specific fallback.
10. **User-recoverable errors vs fatal errors.** Distinguish between errors that the user can recover from (retry a failed API call, navigate away and come back) and truly fatal errors (corrupted state, missing critical data). Show different fallback UIs: retry buttons for recoverable errors, "refresh the page" for fatal ones.

## Output Format
ErrorBoundary component with configurable fallback UI (retry button, error description, navigation link), error reporting integration, route-based reset logic, and integration pattern showing Suspense + ErrorBoundary wrapping.

## Examples

### Example 1: Dashboard with Section-Level Boundaries
**Prompt:** "Set up error boundaries for a dashboard with analytics chart, recent orders, and notifications sections"
Wrap each section (AnalyticsChart, RecentOrders, Notifications) in its own ErrorBoundary with a section-specific fallback that shows a "Failed to load [section name]" message and a retry button. The retry resets the error boundary and its Suspense boundary, triggering a fresh data fetch. The root layout has a top-level error boundary with a full-page fallback. Each boundary reports to Sentry with the section name as context. Boundaries reset when the route changes.

## Advanced Techniques
- **Error boundary with retry counter** — Track the number of retries and show an escalated message ("This section keeps failing — please contact support") after 3 failed attempts instead of letting users retry infinitely
- **Partial degradation with feature flags** — When a non-critical section fails repeatedly, hide it entirely and log a warning rather than showing a permanent error state that clutters the UI
- **Error boundary testing** — Write tests that intentionally throw errors in wrapped components to verify that the fallback renders correctly, the error is reported, and the retry mechanism works
- **Server component error boundaries** — In Next.js App Router, use error.tsx files which function as error boundaries for server component rendering failures, showing a recovery UI specific to that route segment

## Common Mistakes
- Wrapping the entire application in one giant error boundary, so any component error anywhere crashes the entire UI to a single error screen instead of isolating the failure
- Creating fallback UIs that use complex components which can themselves throw errors, causing an infinite crash loop where the error boundary keeps catching and re-throwing
- Silently catching errors without reporting them to an error tracking service, making it impossible to know about and fix production crashes that users experience
- Not resetting error boundaries on route changes, so users who navigate away from the page that caused the error and come back are permanently stuck on the fallback screen
- Expecting error boundaries to catch errors in event handlers, setTimeout, or async functions — they only catch synchronous rendering errors, so async failures need explicit try/catch handling
` },
  { id: 'toast-notifications', name: 'Toast & Notification System', category: 'frontend', description: 'Build an accessible notification system with proper stacking, timing, and screen reader announcements.', tags: ['toast', 'notifications', 'alerts', 'ux'], downloads: 2120, badge: '', date: '2026-03-08', content: `---
name: Toast & Notification System
trigger: When building a toast or notification system
version: 1.0.0
---

# Toast & Notification System

## Purpose
Build a non-blocking notification system that provides feedback messages (success confirmations, error alerts, informational updates) without interrupting the user's workflow. Toasts are the standard pattern for ephemeral feedback that does not require user decision-making. A well-implemented toast system handles accessible announcements for screen readers, manages stacking and queuing, auto-dismisses appropriately by severity, and provides action buttons (undo, retry, view) when the notification is actionable. Getting toast behavior wrong creates either invisible feedback or overwhelming notification spam.

## When to Trigger
- Building a notification/feedback system for a web application
- Adding success/error/warning messages after user actions (save, delete, submit, copy)
- Implementing undo patterns for destructive actions using toasts instead of confirmation dialogs
- Fixing accessibility issues where screen readers do not announce dynamic feedback messages

## Context Gathering
Before starting, check:
- Is there an existing toast library in the project (react-hot-toast, sonner, react-toastify, vue-toastification) or should one be built from scratch
- Where are toasts positioned in the application design system, and does the position conflict with floating action buttons or other fixed UI elements
- What types of feedback need toasts versus inline messages, dialogs, or banner notifications
- Does the application need a notification center (persistent list of past notifications) in addition to ephemeral toasts

## Core Rules

1. **Use aria-live regions.** Toasts must be announced to screen readers. Create a persistent aria-live="polite" container in the DOM on page load for informational toasts, and use role="alert" for error toasts that need immediate announcement. Never create and destroy aria-live regions per toast — screen readers ignore dynamically created live regions.
2. **Auto-dismiss with exceptions.** Success toasts auto-dismiss after 3-5 seconds. Warning toasts auto-dismiss after 5-8 seconds. Error toasts persist until the user dismisses them because the user may need to read and act on the error message. Toasts with action buttons (undo, retry) must persist long enough for the user to read and click.
3. **Stack management.** Display a maximum of 3-5 toasts simultaneously. New toasts push older ones. When the maximum is reached, the oldest toast auto-dismisses to make room. Animate toasts entering and exiting the stack with slide and fade transitions.
4. **Consistent positioning.** Choose one position and use it throughout the application. Bottom-right is standard for general notifications. Top-center works for form validation feedback. Ensure the position does not overlap with floating action buttons, chat widgets, or cookie banners.
5. **Undo pattern.** For destructive actions (delete item, archive conversation, remove member), show a toast with an undo button instead of a confirmation dialog. This is faster (the action happens immediately), less disruptive (no modal to dismiss), and reversible (undo within the timeout window).
6. **Pause on hover.** When the user hovers over a toast, pause the auto-dismiss timer. Resume when the mouse leaves. This gives users time to read longer messages or click action buttons without the toast disappearing underneath their cursor.
7. **Toast variants.** Define clear visual variants: success (green/checkmark), error (red/X), warning (yellow/triangle), info (blue/info icon). Each variant has consistent iconography, color, and default behavior (auto-dismiss vs persist). Include a custom variant for special cases.
8. **Deduplicate identical toasts.** If the same toast message is triggered multiple times in quick succession (e.g., rapid save clicks), show a single toast with an optional count badge rather than stacking duplicates. This prevents toast spam from repeated actions.
9. **Programmatic API.** Provide a simple imperative API: toast.success("Saved"), toast.error("Failed to save"), toast.promise(saveData(), { loading, success, error }). The promise variant automatically shows loading, success, or error states. Support both imperative calls and declarative components.
10. **Swipe to dismiss on mobile.** On touch devices, allow users to swipe toasts away. Use touch gesture detection with a velocity threshold to distinguish intentional dismissal from accidental touches. This is more natural than tapping a small X button on mobile.

## Output Format
Toast provider component (wrapping the app), useToast hook or toast function for triggering toasts, Toast component with success/error/warning/info variants, aria-live container for screen reader announcements, and stack management with animation.

## Examples

### Example 1: CRUD Application Feedback
**Prompt:** "Add toast notifications for all CRUD operations in a task management app"
Wrap the app in a ToastProvider. On successful create: toast.success("Task created"). On update: toast.success("Task updated"). On delete: toast.success("Task deleted", { action: { label: "Undo", onClick: undoDelete } }) with a 5-second undo window. On error: toast.error("Failed to save — please try again", { duration: Infinity }) that persists until dismissed. On bulk operations: toast.promise(bulkUpdate(), { loading: "Updating 12 tasks...", success: "12 tasks updated", error: "Some tasks failed to update" }).

## Advanced Techniques
- **Toast promise pattern** — Use toast.promise() that automatically transitions through loading, success, and error states based on a promise resolution, providing a single-call pattern for async operation feedback
- **Rich toast content** — Support toasts with custom JSX content including thumbnails, progress bars, or multi-line descriptions for complex notifications like file upload progress or incoming messages
- **Notification center integration** — Persist dismissed toasts in a notification center (bell icon with count badge) so users can review past notifications they may have missed
- **Toast grouping** — Group related toasts (5 files uploaded, 3 errors importing) into a single expandable toast rather than spawning separate toasts for each item in a batch operation

## Common Mistakes
- Using toasts for critical errors that require user attention and action, when an inline error message or alert dialog would be more appropriate and harder to miss
- Showing too many simultaneous toasts that stack beyond the screen edge, overwhelming users and covering interactive content
- Positioning toasts over important interactive elements (submit buttons, navigation) without a way to dismiss them, blocking user actions
- Creating a new aria-live region for each toast that appears, which screen readers ignore because they were not present in the DOM when the page loaded
- Setting all toast types to auto-dismiss including error toasts, which disappear before the user has time to read and understand the error message
` },
  { id: 'modal-dialog', name: 'Modal & Dialog Patterns', category: 'frontend', description: 'Build accessible modal dialogs with focus trapping, scroll locking, and proper escape handling.', tags: ['modal', 'dialog', 'overlay', 'accessibility'], downloads: 2780, badge: '', date: '2026-02-03', content: `---
name: Modal & Dialog Patterns
trigger: When implementing modal dialogs or overlays
version: 1.0.0
---

# Modal & Dialog Patterns

## Purpose
Build modal dialogs that are accessible, handle focus correctly, and do not trap users in an unusable state. Modals are one of the most common and most frequently misimplemented UI patterns — incorrect focus management makes them invisible to screen readers, missing scroll locks allow background interaction, and poor dismiss patterns leave users stuck. The native HTML <dialog> element solves most of these problems automatically, and understanding when to use a modal versus an inline pattern prevents unnecessary interruptions in the user flow.

## When to Trigger
- Implementing confirmation dialogs, forms in overlays, detail views, or any content that temporarily takes over the screen
- Fixing accessibility issues with existing modal implementations (focus trapping, screen reader announcements, keyboard dismissal)
- Choosing between a modal dialog and an inline expansion, bottom sheet, or page navigation for new UI flows
- Building a reusable dialog component for a design system

## Context Gathering
Before starting, check:
- Does the project already have a dialog component or use a headless UI library (Radix Dialog, Headless UI Dialog, Ark UI) that handles accessibility
- Can the native <dialog> element be used, or does the project need to support older browsers without full dialog support
- Is the dialog for a simple confirmation, a complex multi-step form, or a full-page takeover on mobile
- Are there nested dialog scenarios that need to be handled (dialog opening another dialog)

## Core Rules

1. **Use native <dialog>.** The HTML <dialog> element provides built-in focus trapping, Escape key dismissal, backdrop via ::backdrop pseudo-element, and top-layer rendering that avoids z-index issues. Call .showModal() for modal behavior. This eliminates most of the custom code that dialog libraries exist to provide.
2. **Focus management.** On open, focus the first interactive element inside the dialog (or the dialog itself if there are no interactive elements). On close, return focus to the element that triggered the dialog. This focus round-trip is critical for keyboard users who need to know where they are after the dialog closes.
3. **Scroll lock.** Prevent background page scrolling when the dialog is open by setting overflow: hidden on the body. Restore the original overflow on close. Compensate for the scrollbar width disappearance (which causes a layout shift) by adding equivalent padding-right to the body.
4. **Dismiss patterns.** The Escape key must always close the dialog. Clicking the backdrop should close non-critical dialogs (confirmations, informational) but should NOT close dialogs where the user might lose work (forms with unsaved changes). Always provide a visible close button (X) in the top-right corner.
5. **ARIA labeling.** Set aria-labelledby pointing to the dialog's heading element. Set aria-describedby pointing to the dialog's description text if present. The <dialog> element automatically has role="dialog". These attributes are what screen readers use to announce the dialog's purpose when it opens.
6. **Prevent background interaction.** The dialog's inert behavior (automatically applied by <dialog> showModal()) prevents interaction with elements behind the dialog. For custom dialog implementations, apply the inert attribute to the main content container. Users must not be able to tab to or click on elements behind the modal.
7. **Animation patterns.** Animate the dialog opening with opacity and transform (scale from 0.95 to 1). Animate closing with the reverse. Use the CSS @starting-style rule or the dialog element's open attribute for enter animations. For exit animations, listen for the close event and delay DOM removal.
8. **Mobile bottom sheet variant.** On mobile viewports, transform the dialog into a bottom sheet that slides up from the bottom with drag-to-dismiss. Bottom sheets feel more natural on mobile and are easier to reach with one hand. Use a consistent breakpoint to switch between centered modal (desktop) and bottom sheet (mobile).
9. **Multi-step flows within a dialog.** Instead of opening nested dialogs (which is a usability anti-pattern), implement multi-step flows within a single dialog. Show step indicators, enable back navigation, and manage form state across steps. Only one dialog should be open at a time.
10. **Unsaved changes guard.** When a dialog contains a form with unsaved changes, intercept the close action (Escape, backdrop click, X button) and show a confirmation prompt before discarding changes. This prevents accidental data loss and builds user trust.

## Output Format
Dialog component with trigger button, focus management (initial focus and return focus), scroll lock with scrollbar compensation, ARIA labeling, backdrop click and Escape key handlers, open/close animations, and mobile-responsive bottom sheet variant.

## Examples

### Example 1: Form Dialog with Unsaved Changes Guard
**Prompt:** "Build an edit profile dialog that warns about unsaved changes before closing"
Create a dialog component that opens with showModal() and focuses the first input field. Track form dirty state with React Hook Form. When the user presses Escape, clicks the backdrop, or clicks the X button while the form is dirty, show an inline confirmation: "You have unsaved changes. Discard?" with Discard and Keep Editing buttons. On successful save, close the dialog and return focus to the trigger button. On mobile, render as a bottom sheet with drag-to-dismiss that also respects the unsaved changes guard.

## Advanced Techniques
- **Dialog with command palette** — Combine the dialog pattern with a command palette (Cmd+K) that opens a dialog with a search input, showing recent actions and searchable commands
- **Stacked dialogs with context** — When a dialog legitimately needs to open another (e.g., a confirmation when closing a form dialog), use a dialog stack manager that handles focus return across the chain
- **View Transitions for dialog content** — Use the View Transitions API to animate content changes within a dialog (step transitions, tab switches) for smoother multi-step flows
- **Popover vs dialog decision tree** — Use the Popover API (popover attribute) for lightweight, non-modal overlays (tooltips, dropdowns, date pickers) and reserve <dialog> for content that genuinely requires modal attention

## Common Mistakes
- Nesting modals (a dialog opening another dialog), which creates confusing focus management, multiple backdrops, and a disorienting user experience — use multi-step flows within a single dialog instead
- Using modals for simple confirmations or information display that could be handled inline (accordion expansion, inline form, tooltip), adding unnecessary interaction friction
- Losing the user's focus position when the dialog closes because focus is not returned to the trigger element, leaving keyboard users stranded at the top of the page or at an arbitrary position
- Not implementing scroll lock, allowing users to scroll and interact with content behind the modal, which causes confusion about which layer is active
- Forgetting to test with screen readers, which announce the dialog differently across NVDA, JAWS, and VoiceOver — some require explicit role and label attributes that the native <dialog> does not always provide automatically
` },
  { id: 'chart-components', name: 'Chart & Data Visualization', category: 'frontend', description: 'Build interactive charts with D3, Chart.js, Recharts, or Visx — choosing the right library and patterns.', tags: ['charts', 'visualization', 'd3', 'graphs'], downloads: 2450, badge: '', date: '2026-02-16', content: `---
name: Chart & Data Visualization
trigger: When building charts or data visualizations
version: 1.0.0
---

# Chart & Data Visualization

## Purpose
Create effective data visualizations that communicate insights clearly and enable users to explore data interactively. The right chart type, library choice, and interaction patterns transform raw numbers into understanding, while poor choices obscure data, mislead viewers, or create inaccessible experiences. Data visualization spans a spectrum from simple metric displays to complex interactive dashboards, and the technical approach must match both the data complexity and the audience's needs.

## When to Trigger
- Building dashboards, analytics pages, or reporting interfaces that display quantitative data
- Adding charts, graphs, or data visualizations to an existing application
- Choosing between chart libraries for a new project based on customization needs and bundle size
- Making existing data visualizations responsive, accessible, or interactive

## Context Gathering
Before starting, check:
- What type of data is being visualized (time series, categorical, geographic, hierarchical, relational) and what insight should the visualization communicate
- How much customization is needed — standard chart types (Chart.js, Recharts) or fully custom visualizations (D3, Visx)
- What is the data volume — dozens of points can use simple rendering, thousands need canvas or WebGL, real-time data needs streaming updates
- Does the audience include screen reader users or colorblind users who need accessible alternatives to visual charts

## Core Rules

1. **Chart type matches data.** Line charts for trends over time. Bar charts for comparisons between categories. Scatter plots for correlations between variables. Area charts for cumulative totals. Pie/donut charts only for parts-of-whole with fewer than 6 segments. Choosing the wrong chart type actively misleads the viewer.
2. **Choose the right library.** Chart.js and Recharts for standard chart types with minimal configuration (fast to implement, limited customization). D3.js for fully custom, complex, or novel visualizations (maximum flexibility, steep learning curve). Visx for the React + D3 hybrid approach. Observable Plot for quick exploratory charts.
3. **Responsive charts.** Use ResizeObserver to detect container size changes and redraw the chart. Respond to the container width, not the window width, so charts work correctly in resizable panels and responsive layouts. Simplify charts on small screens by reducing labels, hiding legends, and showing fewer data points.
4. **Accessible charts.** Provide a data table as an alternative to every visual chart (use a visually hidden but screen-reader-accessible table or a toggle to switch between chart and table view). Add aria-label to the SVG container. Use meaningful colors with sufficient contrast and do not rely on color alone — add patterns, direct labels, or data point shapes.
5. **Interaction patterns.** Show tooltips on hover (desktop) and tap (mobile) with formatted data values. Support click-to-drill-down for hierarchical data. Implement zoom and pan for dense datasets. Legend items toggle series visibility on click. Crosshairs help users align values across multiple charts.
6. **Color palette design.** Use a carefully designed color palette that works for colorblind users (avoid red-green pairs). Use sequential palettes (light to dark) for ordered data and categorical palettes (distinct hues) for unrelated categories. Limit to 6-8 colors before the palette becomes indistinguishable.
7. **Axis and label formatting.** Format axis labels with appropriate units, abbreviations (1K, 1M), and decimal precision. Rotate or stagger labels to prevent overlap. Include axis titles that state the unit of measurement. Use Intl.NumberFormat and Intl.DateTimeFormat for locale-aware formatting.
8. **Animation with purpose.** Animate chart transitions when data changes (bars growing, lines drawing) to help users track what changed. Keep animation duration to 300-500ms. Disable animation on prefers-reduced-motion. Never animate the initial render if it delays data visibility.
9. **Canvas for large datasets.** Switch from SVG to Canvas (or WebGL) rendering when datasets exceed 1,000 data points. SVG creates a DOM node per data point, which degrades performance. Canvas renders pixels directly and handles tens of thousands of points smoothly.
10. **Real-time data updates.** For live dashboards, use requestAnimationFrame to batch chart updates. Buffer incoming data points and update the chart at a fixed interval (e.g., every 1 second) rather than on every data event. Smooth transitions between data states prevent jarring visual jumps.

## Output Format
Chart component with data binding, responsive ResizeObserver-based sizing, tooltip configuration, accessible SVG attributes with data table alternative, color palette, axis formatting, and interaction handlers.

## Examples

### Example 1: Revenue Dashboard with Multiple Charts
**Prompt:** "Build a revenue dashboard showing monthly revenue trend, top products bar chart, and revenue distribution donut"
Create three chart components: a Line chart for monthly revenue (12 months, hover tooltip showing formatted currency, responsive x-axis labels), a horizontal Bar chart for top 10 products (sorted by revenue, direct value labels on bars), and a Donut chart for revenue by category (max 6 segments, percentage labels, legend). All charts use Recharts with a shared color palette. Each chart has a ResponsiveContainer wrapper and a toggle to switch to an accessible data table view.

## Advanced Techniques
- **Linked brushing** — When the user selects a range on one chart (time range brush), all other charts on the dashboard filter to the same selection, enabling cross-chart data exploration
- **Annotation layers** — Overlay reference lines, threshold bands, and text annotations on charts to highlight targets, anomalies, or significant events in the data
- **Server-side chart rendering** — Use libraries like Puppeteer or sharp to render charts on the server for email reports, PDF exports, and social media preview images where client-side JavaScript is not available
- **Progressive data loading** — For charts with millions of data points, use level-of-detail techniques that show aggregated data when zoomed out and load full-resolution data as the user zooms in

## Common Mistakes
- Using 3D chart effects (3D bars, 3D pie) which distort data perception by adding perspective that makes values appear larger or smaller than they actually are
- Cramming too many data series into a single chart, creating a confusing tangle of lines or bars that no one can interpret — split into multiple focused charts instead
- Omitting axis labels, units, and legends, forcing viewers to guess what the values represent and what each color or line means
- Using SVG rendering for datasets with thousands of data points, which creates a massive DOM that slows down the entire page
- Not providing any accessible alternative to visual charts, making the data completely inaccessible to screen reader users and users who cannot perceive the visual representation
` },
  { id: 'file-upload', name: 'File Upload Component', category: 'frontend', description: 'Build robust file upload UIs with drag-and-drop, progress tracking, validation, and chunked uploads.', tags: ['upload', 'files', 'drag-drop', 'progress'], downloads: 2670, badge: '', date: '2026-03-10', content: `---
name: File Upload Component
trigger: When building a file upload interface
version: 1.0.0
---

# File Upload Component

## Purpose
Build a reliable, user-friendly file upload experience that handles the full lifecycle — file selection (click or drag-and-drop), client-side validation, upload progress tracking, error handling, and retry logic. File upload is deceptively complex because it involves browser File API interaction, network progress tracking, server coordination, and edge cases like large files, slow connections, browser navigation during upload, and partial failure in multi-file uploads. A robust implementation prevents data loss, provides continuous feedback, and handles every failure mode gracefully.

## When to Trigger
- Building any interface where users upload files (documents, images, videos, CSVs, attachments)
- Adding drag-and-drop file upload to an existing file input
- Implementing large file upload with chunking and resume capability
- Improving an existing upload UI with progress tracking, validation, or preview

## Context Gathering
Before starting, check:
- What file types, sizes, and counts are allowed by the server-side upload endpoint
- Does the server support chunked/resumable uploads (tus protocol, S3 multipart) or only single-request uploads
- Are uploaded files going to cloud storage (S3, GCS, Azure Blob) via signed URLs, or to the application server directly
- Does the upload need to support image previews, video thumbnails, or document type icons in the queue UI

## Core Rules

1. **Drag-and-drop zone.** Create a large, clearly labeled drop area with a dashed border and instructional text. Show visual feedback (background color change, border highlight) on dragenter/dragover. Handle the dragenter/dragleave counter pattern to prevent flickering when dragging over child elements. Accept dropped files and trigger the upload flow.
2. **Validate before upload.** Check file type (MIME type and extension), size (per file and total), and count (maximum number of files) client-side before uploading. Show immediate, specific errors for invalid files ("Image must be under 5MB — this file is 12MB"). Reject files immediately rather than wasting bandwidth on uploads that the server will reject.
3. **Progress indicator.** Show individual upload progress per file using XMLHttpRequest's onprogress event or the fetch API with ReadableStream. Display a progress bar with percentage and transferred/total bytes. Show overall progress for multi-file uploads. Update progress smoothly to avoid jumpy progress bars.
4. **Chunked upload for large files.** Break files larger than 5-10MB into chunks and upload them sequentially or in parallel. Use the tus protocol or S3 multipart upload for standardized chunked uploads. Track which chunks have been uploaded successfully and resume from the last successful chunk on failure.
5. **Preview before upload.** Show image thumbnails (generated client-side with URL.createObjectURL or FileReader), file names, file sizes, and file type icons. Allow users to remove files from the queue before upload starts. For non-image files, show an appropriate icon based on MIME type.
6. **Cancel and retry.** Provide a cancel button for each in-progress upload that aborts the XMLHttpRequest or fetch call via AbortController. For failed uploads, show a retry button that re-attempts the upload without requiring the user to re-select the file. Track failed files separately from successful ones.
7. **Server integration patterns.** For cloud storage uploads, generate signed URLs on the server and upload directly from the browser to S3/GCS, avoiding the application server as a bottleneck. For application server uploads, use multipart/form-data with proper content type headers. Return the uploaded file URL or ID for client-side reference.
8. **Paste from clipboard.** Support pasting images from the clipboard (Ctrl+V) by listening to the paste event and extracting image files from clipboardData.files. This is especially useful for screenshot workflows where users capture and paste directly.
9. **Upload state persistence.** If the user navigates away during upload, warn them with a beforeunload handler. For critical uploads (document submission), consider queuing with Background Sync API or saving to IndexedDB for retry. Never silently lose upload progress.
10. **Accessibility.** Make the drop zone keyboard-accessible with tabindex and a visible focus indicator. Trigger the file input on Enter or Space. Announce upload progress and completion to screen readers via aria-live. Label the file input with descriptive text including accepted types and size limits.

## Output Format
Upload component with drag-and-drop zone, file input trigger button, validation feedback, file queue with previews and remove buttons, per-file progress bars with cancel and retry buttons, overall progress indicator, and success/error states.

## Examples

### Example 1: Image Gallery Upload
**Prompt:** "Build an image upload component for a gallery with drag-and-drop, previews, and bulk upload"
Create a drop zone that accepts JPEG, PNG, and WebP files up to 10MB each, maximum 20 files. On file selection (drop or click), show a grid of thumbnails generated with URL.createObjectURL. Each thumbnail has a remove button, file name, and size. Upload button starts parallel uploads (4 concurrent) to S3 via signed URLs. Each thumbnail shows an individual progress overlay. Failed uploads show a red indicator with retry button. Successfully uploaded images show a green checkmark. Overall progress bar shows "12 of 20 uploaded" with estimated time remaining.

## Advanced Techniques
- **Direct-to-cloud upload with signed URLs** — Generate pre-signed S3 or GCS upload URLs server-side and upload directly from the browser to cloud storage, eliminating the application server as a bottleneck and enabling much larger files
- **Image compression before upload** — Use the browser's Canvas API or a library like browser-image-compression to resize and compress images before upload, reducing upload time and storage costs without requiring the user to prepare images
- **Upload queue management** — Implement a queue that limits concurrent uploads (3-5 at a time), processes files in order, pauses/resumes the queue, and provides batch-level progress and completion callbacks
- **Tus resumable protocol** — Use the tus protocol (tus.io) for resumable uploads that survive network interruptions, browser crashes, and even device restarts by persisting upload progress on the server

## Common Mistakes
- Not setting file size limits on the client side, allowing users to attempt uploading gigabyte-sized files that the server will reject after a long upload, wasting time and bandwidth
- Losing upload progress when the user accidentally navigates away from the page, because no beforeunload warning or progress persistence was implemented
- Not providing a cancel button for in-progress uploads, forcing users to reload the page to stop an upload they started accidentally or for the wrong file
- Using a tiny, hard-to-target drop zone instead of a large, prominent area, making drag-and-drop frustrating especially on laptops with trackpads
- Not handling the dragenter/dragleave counter pattern correctly, causing the drop zone highlight to flicker rapidly as the user drags over child elements within the zone
` },
  { id: 'skeleton-loading', name: 'Skeleton Loading States', category: 'frontend', description: 'Design skeleton screens that reduce perceived load time and improve user experience during data fetching.', tags: ['skeleton', 'loading', 'perceived-performance', 'ux'], downloads: 2230, badge: '', date: '2026-03-12', content: `---
name: Skeleton Loading States
trigger: When implementing loading states for data-driven UI
version: 1.0.0
---

# Skeleton Loading States

## Purpose
Show skeleton screens during data loading to reduce perceived load time and give users an immediate preview of the content layout before data arrives. Research shows that skeleton screens make wait times feel 10-20% shorter compared to spinners because they set expectations about what content is coming and create a sense of progressive completion. Skeletons are the standard loading pattern for content areas in modern applications, replacing generic spinners that provide no information about the upcoming content structure.

## When to Trigger
- Implementing loading states for any data-driven UI section (lists, cards, profiles, feeds, dashboards)
- Replacing existing spinner-based loading indicators with content-aware skeleton screens
- Building reusable loading components for a design system
- Optimizing perceived performance when actual data fetching speed cannot be further improved

## Context Gathering
Before starting, check:
- What is the layout structure of the content being loaded, so skeletons can accurately mirror it
- Does the framework or UI library have built-in skeleton components (MUI Skeleton, Chakra Skeleton, shadcn/ui Skeleton)
- Is the loading time typically under 200ms (skip skeleton, show content directly) or over 200ms (show skeleton)
- Are there multiple independent loading sections on the page that should show skeletons independently

## Core Rules

1. **Match the content layout.** Skeletons must mirror the exact shape, position, and approximate dimensions of the real content. Use rounded rectangles for text lines, circles for avatars, rectangles for images, and appropriately sized blocks for buttons and badges. A skeleton that does not match the content causes a jarring layout jump when data loads.
2. **Animate subtly.** Apply a shimmer animation (gradient moving left to right) or a pulse animation (opacity cycling) to signal that content is loading. Static gray boxes look broken, not loading. Keep the animation subtle — no distracting effects. The gradient shimmer is the industry standard.
3. **Show immediately.** Display skeletons as soon as the component mounts, with zero delay. Do not show a spinner first and then switch to a skeleton. Do not add an artificial delay before showing the skeleton. The purpose is to fill the space instantly so the page never looks empty.
4. **Transition smoothly.** Fade or crossfade from skeleton to real content using a CSS transition on opacity. The skeleton and content must occupy exactly the same space so there is no layout jump. If the content is slightly different in size than the skeleton, use a smooth height transition.
5. **Don't block interaction.** Navigation, headers, and other non-dependent UI must remain fully interactive while skeletons are showing. Only the section that is actively loading should display a skeleton. The user should be able to navigate away or interact with other page sections.
6. **Minimum display time.** If data loads in under 200ms, skip the skeleton entirely and show the content directly. A skeleton that flashes for a split second is more distracting than no skeleton at all. Use a delay or transition to ensure skeletons display for at least 200ms if they appear at all.
7. **Skeleton as component API.** Build skeleton variants as a prop or companion component for each content component. CardSkeleton alongside Card, ListItemSkeleton alongside ListItem. This keeps skeletons in sync with their content counterparts and makes loading states a first-class part of the component API.
8. **Vary skeleton line widths.** For text content skeletons, use varying line widths (100%, 80%, 60%) for consecutive lines to approximate the visual rhythm of real text paragraphs. Uniform full-width lines look artificial and do not set accurate expectations.
9. **Responsive skeletons.** Skeletons must be responsive, matching the content layout at every viewport size. If the content switches from a grid to a list on mobile, the skeleton must too. Use the same responsive CSS as the content component.
10. **Skeleton for Suspense boundaries.** In React applications using Suspense, skeleton components are the ideal fallback prop. Place them in loading.tsx (Next.js) or as Suspense fallback props. This creates a seamless loading experience that is architecturally integrated with the data fetching pattern.

## Output Format
Skeleton component(s) that mirror the content layout with appropriate shapes, shimmer animation CSS, smooth fade transition to real content, minimum display time logic, and responsive layout matching.

## Examples

### Example 1: Social Feed Skeleton
**Prompt:** "Create a skeleton for a social media post card with avatar, author name, timestamp, text content, and image"
Build a PostSkeleton component with: a circle skeleton (40px) for the avatar, a short rectangle (120px wide) for the author name, a tiny rectangle (60px) for the timestamp, 3 text line skeletons with varying widths (100%, 90%, 70%) for the post content, and a large rectangle (aspect-ratio: 16/9) for the image placeholder. Apply a shimmer animation using a CSS gradient moving left-to-right over 1.5s on infinite loop. Show 3-5 PostSkeleton instances in the feed. Crossfade to real PostCard components when data arrives.

## Advanced Techniques
- **Content-aware skeleton generation** — Dynamically generate skeletons from the component's prop types or expected data shape, automatically creating the right number and type of placeholder elements
- **Skeleton from actual component** — Use CSS filters (grayscale, blur) or a special rendering mode to turn the real component into its own skeleton by replacing data with placeholder blocks, ensuring perfect layout matching
- **Progressive skeleton refinement** — Show a basic skeleton immediately, then refine it as partial data arrives (show the real header while the body is still loading), creating a progressive loading experience
- **Staggered skeleton animation** — Offset the shimmer animation start time for each skeleton instance in a list so they pulse in sequence rather than simultaneously, creating a more organic loading feel

## Common Mistakes
- Showing skeletons for data that loads in under 200ms, creating a distracting flash of gray content that disappears before the user can even register it
- Using skeleton shapes that do not match the actual content layout, causing a jarring jump when the real content replaces the skeleton with different dimensions and structure
- Using generic spinners instead of content-aware skeletons for content areas like feeds, cards, and profiles where the content structure is known in advance
- Blocking all page interaction while skeletons are showing, preventing users from navigating away or interacting with already-loaded sections of the page
- Not making skeletons responsive, so the skeleton shows a desktop layout on mobile while the actual content renders in a mobile-appropriate layout
` },
  { id: 'angular-patterns', name: 'Angular Modern Patterns', category: 'frontend', description: 'Build Angular applications with signals, standalone components, new control flow, and RxJS best practices.', tags: ['angular', 'signals', 'standalone', 'rxjs'], downloads: 2780, badge: '', date: '2026-02-26', content: `---
name: Angular Modern Patterns
trigger: When building Angular applications
version: 1.0.0
---

# Angular Modern Patterns

## Purpose
Build modern Angular (17+) applications using the latest patterns — signals for reactivity, standalone components without NgModules, the new built-in control flow syntax, and the inject() function for dependency injection. Angular has undergone a major simplification in recent versions, and using modern patterns produces applications that are significantly less boilerplate-heavy, more performant with fine-grained reactivity, and easier for new developers to understand. The combination of signals (for synchronous state) and RxJS (for async streams) provides a comprehensive reactivity system.

## When to Trigger
- Starting a new Angular application with Angular 17 or later
- Migrating an existing Angular application from NgModules to standalone components
- Converting RxJS-heavy synchronous state management to signals
- Implementing new features using modern Angular control flow and dependency injection patterns

## Context Gathering
Before starting, check:
- What version of Angular is the project using, since signals, standalone, and new control flow have different minimum version requirements
- Is the project still using NgModules, or has it migrated to standalone components
- Does the project use NGRX, NGXS, or another state management library that may have signal-based integrations
- Are there existing patterns for HTTP calls, error handling, and loading states that new code should follow

## Core Rules

1. **Standalone components.** No NgModules needed for new code. Set standalone: true and import dependencies (other components, directives, pipes) directly in the component's imports array. This makes dependency management explicit and eliminates the indirection of module declarations.
2. **Signals for reactivity.** Use signal() for reactive state, computed() for derived values, and effect() for side effects that run when dependencies change. Signals provide fine-grained reactivity that is simpler than RxJS for synchronous state and enables zoneless change detection.
3. **New control flow.** Use @if, @for, @switch, @defer in templates instead of *ngIf, *ngFor, *ngSwitch. The @for block requires a track expression that replaces trackBy functions. @defer enables lazy loading of template sections with built-in loading and error states.
4. **RxJS for async streams.** Keep RxJS for HTTP calls (HttpClient returns Observables), WebSockets, form value changes, and event streams where operators like debounceTime, switchMap, and combineLatest add value. Use toSignal() to bridge observables to signals for template consumption.
5. **Inject instead of constructor DI.** Use the inject() function for dependency injection instead of constructor parameters. inject() works in standalone components, functions, and guards — not just classes. It produces cleaner code and is easier to refactor.
6. **Zoneless change detection.** Signals enable opt-in zoneless change detection (provideExperimentalZonelessChangeDetection) which eliminates zone.js and its performance overhead. Components update only when their signal dependencies change, not on every async event.
7. **@defer for lazy loading.** Use the @defer block to lazy-load heavy template sections (charts, editors, data tables) with declarative triggers: @defer (on viewport) for scroll-triggered loading, @defer (on interaction) for click-triggered loading. Include @loading and @error blocks.
8. **Typed reactive forms.** Use FormGroup, FormControl, and FormArray with TypeScript generics for type-safe form values. Use nonNullable: true option for controls that should not reset to null. Typed forms catch value access errors at compile time.
9. **Functional guards and resolvers.** Use plain functions with inject() for route guards and resolvers instead of class-based implementations. Functional guards are more concise and composable.
10. **takeUntilDestroyed for subscriptions.** Use takeUntilDestroyed() from @angular/core/rxjs-interop to automatically unsubscribe from observables when the component is destroyed. This replaces manual unsubscription logic and Subject-based takeUntil patterns.

## Output Format
Angular standalone components with signal-based state management, new control flow syntax, inject()-based dependency injection, typed reactive forms, and RxJS with toSignal() bridge for async data.

## Examples

### Example 1: Product List with Filtering
**Prompt:** "Build a product list component with search filtering and API data fetching"
Create a standalone ProductListComponent. Use inject(HttpClient) for data fetching. Store the search query as a signal(). Use toSignal() to convert the HTTP observable to a signal. Create a computed() that filters products based on the search signal. Use @for with track by product.id in the template. Use @if for empty state. Use @defer (on viewport) for product images. The search input uses a model signal for two-way binding.

## Advanced Techniques
- **Signal store with NGRX signals** — Use @ngrx/signals (signalStore) for feature-level state management with signal-based selectors, computed state, and effects that integrate naturally with Angular's signal system
- **Resource API for data fetching** — Use Angular's experimental resource() and rxResource() APIs for declarative data fetching that produces signals for value, loading, and error states
- **View transitions** — Use Angular's withViewTransitions() router feature to enable smooth page transitions with the View Transitions API, automatically coordinating animations between route changes
- **Signal inputs and model signals** — Use input() and model() signal-based APIs for component inputs that are signals by default, enabling computed derivations without explicit change detection

## Common Mistakes
- Continuing to use NgModules for new code when standalone components are available, adding unnecessary indirection and boilerplate
- Using RxJS with BehaviorSubjects for simple synchronous state (boolean flags, counter values, form field values) when signals are simpler, more performant, and produce less code
- Manually subscribing to observables without takeUntilDestroyed() or the async pipe, causing memory leaks from subscriptions that outlive the component
- Using *ngIf and *ngFor structural directives in new code instead of the built-in @if and @for control flow blocks, missing the performance benefits of the track expression and @defer integration
- Not tracking items in @for loops (or using a non-unique track expression), causing Angular to destroy and recreate all DOM elements on every change instead of efficiently updating only the changed items
` },
  { id: 'astro-framework', name: 'Astro Content Sites', category: 'frontend', description: 'Build fast content-focused sites with Astro — islands architecture, content collections, and zero-JS by default.', tags: ['astro', 'islands', 'content', 'static'], downloads: 2010, badge: 'new', date: '2026-03-25', content: `---
name: Astro Content Sites
trigger: When building content-focused websites with Astro
version: 1.0.0
---

# Astro Content Sites

## Purpose
Build lightning-fast content-focused websites with Astro's unique zero-JavaScript-by-default approach, which ships only the HTML and CSS users need and hydrates interactive components on demand through its islands architecture. Astro is purpose-built for content sites (blogs, documentation, marketing pages, portfolios, e-commerce catalogs) where the majority of content is static. By eliminating unnecessary JavaScript at the architecture level, Astro produces sites that are significantly faster than equivalent React or Vue applications, while still supporting any UI framework for interactive islands where JavaScript is genuinely needed.

## When to Trigger
- Building content-heavy websites (blogs, documentation sites, marketing pages, portfolios, knowledge bases)
- Creating a static site or hybrid site that needs some server-rendered dynamic pages
- Migrating from a JavaScript-heavy framework to a content-optimized approach for better performance
- Building a site that needs components from multiple frameworks (React, Vue, Svelte) on the same page

## Context Gathering
Before starting, check:
- Is the site primarily content-focused (Astro excels) or highly interactive application-like (consider Next.js, Nuxt, SvelteKit instead)
- What deployment target is planned (static hosting, Node.js server, edge runtime) since this determines the adapter needed
- Which UI framework(s) will be used for interactive islands, and are there existing components to reuse
- Does the site need a CMS integration (Strapi, Contentful, Sanity) or will content live as Markdown/MDX in the repository

## Core Rules

1. **Zero JS by default.** Astro components (.astro files) render to pure HTML on the server with no client-side JavaScript. This is not an optimization — it is the default. JavaScript is only included when you explicitly add a client directive to an island. This means the browser downloads, parses, and executes dramatically less JavaScript.
2. **Islands architecture.** Use client:load (hydrate immediately on page load), client:idle (hydrate when the browser is idle), client:visible (hydrate when scrolled into view), and client:media (hydrate at media query match) to control exactly when each interactive component becomes active. Each island is independently hydrated with its own JavaScript bundle.
3. **Content collections.** Use the src/content/ directory with Zod schemas for validated, type-safe content. Define collection schemas in config.ts to enforce frontmatter structure. Query collections with getCollection() and getEntry(). This provides type safety, validation, and excellent developer experience for content management.
4. **Bring your framework.** Use React, Vue, Svelte, Solid, Preact, or Lit components within Astro pages. Mix frameworks on the same page if needed. Each framework's renderer is loaded only for the islands that use it. This enables reusing existing component libraries and choosing the best framework for each interactive section.
5. **Static by default, dynamic when needed.** Astro pre-renders all pages to static HTML at build time by default. Use output: 'hybrid' to make specific routes server-rendered while keeping the rest static. Use output: 'server' for fully server-rendered applications. Choose the rendering mode per route based on how dynamic the content is.
6. **Astro components for static content.** Write layouts, headers, footers, navigation, and content sections as .astro components. They use an HTML-like template syntax with a frontmatter script section. Do not use React/Vue for content that has no interactivity — Astro components are faster and simpler.
7. **View Transitions.** Enable Astro's built-in View Transitions API integration with <ViewTransitions /> in the head. This provides smooth page-to-page animations with minimal configuration. Use transition:name and transition:animate attributes for element-level control.
8. **Image optimization.** Use Astro's built-in <Image> component for automatic format conversion (AVIF, WebP), responsive sizing, and lazy loading. The Image component processes images at build time for static sites, producing optimized output without a runtime image service.
9. **MDX for rich content.** Use MDX (.mdx files) for content that needs embedded interactive components. Import React/Vue/Svelte components directly into MDX content. MDX is ideal for documentation sites and blog posts that need interactive examples, diagrams, or embedded demos.
10. **Adapter-based deployment.** Install the appropriate adapter for your deployment target: @astrojs/node for Node.js servers, @astrojs/vercel for Vercel, @astrojs/cloudflare for Cloudflare Workers, or @astrojs/netlify for Netlify. Each adapter handles the platform-specific build output and runtime configuration.

## Output Format
Astro project structure with src/pages/ for routes, src/layouts/ for page layouts, src/components/ for reusable UI, src/content/ for content collections with Zod schemas, and interactive islands with appropriate client directives.

## Examples

### Example 1: Documentation Site with Interactive Examples
**Prompt:** "Build a documentation site with MDX content, sidebar navigation, and interactive code playgrounds"
Create an Astro project with a content collection for docs/ with a Zod schema validating title, description, section, and order fields. Use a DocsLayout.astro with sidebar navigation generated from getCollection('docs') sorted by section and order. Render MDX content with Astro's built-in MDX support. Embed React-based CodePlayground components as islands with client:visible so they only hydrate when scrolled into view. Add View Transitions for smooth navigation between docs pages. Generate a search index at build time for client-side search.

## Advanced Techniques
- **Astro DB for dynamic data** — Use Astro DB (libSQL-based) for server-rendered pages that need a lightweight database for comments, likes, or user-generated content without an external database service
- **Middleware for auth and redirects** — Use Astro middleware (src/middleware.ts) for authentication checks, locale detection, and redirects that run before every page render
- **Incremental builds** — Configure content collection invalidation so only changed content pages rebuild, reducing build times for large sites from minutes to seconds
- **Custom integrations** — Build Astro integrations that hook into the build lifecycle for tasks like generating sitemaps, RSS feeds, Open Graph images, or custom search indexes at build time

## Common Mistakes
- Adding client:load to every interactive component instead of using client:idle or client:visible, which ships and executes all JavaScript immediately and defeats Astro's zero-JS-by-default advantage
- Using React or Vue components for purely static content (headers, footers, cards) when Astro components would produce the same HTML output with zero JavaScript overhead
- Ignoring content collections for blog and documentation sites, manually managing Markdown files without schema validation or type-safe queries, missing out on Astro's best content management features
- Not configuring image optimization and serving unoptimized images from the public directory, missing the build-time processing that Astro's Image component provides
- Treating Astro as a SPA framework and building highly interactive, state-heavy applications when Astro is optimized for content-focused sites with limited interactivity
` },
  { id: 'canvas-webgl', name: 'Canvas & WebGL Graphics', category: 'frontend', description: 'Build 2D canvas games, data visualizations, and 3D WebGL scenes with proper rendering and animation loops.', tags: ['canvas', 'webgl', '2d', '3d', 'graphics'], downloads: 1560, badge: '', date: '2026-03-18', content: `---
name: Canvas & WebGL Graphics
trigger: When building canvas-based graphics or WebGL scenes
version: 1.0.0
---

# Canvas & WebGL Graphics

## Purpose
Build performant 2D and 3D graphics for the web using the Canvas API for 2D rendering and WebGL (via Three.js, Babylon.js, or raw shaders) for 3D scenes. Canvas graphics are essential for games, data visualizations that exceed SVG performance limits, image editing tools, creative coding, and 3D product configurators. Understanding the rendering pipeline, animation loops, GPU memory management, and performance optimization is critical because graphics code that works with 10 objects often breaks catastrophically with 10,000.

## When to Trigger
- Building browser-based games, simulations, or interactive creative experiences
- Creating data visualizations with thousands of data points where SVG performance degrades
- Implementing 3D product viewers, room configurators, or architectural visualizations
- Building image or video editing tools that manipulate pixel data directly

## Context Gathering
Before starting, check:
- Is the project 2D (Canvas 2D API) or 3D (WebGL/Three.js), since the rendering approach is fundamentally different
- What is the target frame rate (30fps for non-interactive, 60fps for interactive, 120fps for VR)
- What devices and browsers must be supported, since WebGL2 support varies and mobile GPUs have significant limitations
- Is the rendering static (render once) or animated (continuous render loop), and does it need to be interactive (mouse/touch/keyboard input)

## Core Rules

1. **Animation loop with requestAnimationFrame.** Use requestAnimationFrame for smooth 60fps animation. Calculate delta time (elapsed time since last frame) and use it for all movement and physics calculations. This ensures frame-rate independent behavior — the animation looks the same on 30fps and 120fps displays.
2. **Offscreen canvas for heavy work.** Use OffscreenCanvas transferred to a Web Worker for computationally intensive rendering that would otherwise block the main thread. This keeps the UI responsive while complex graphics render in parallel. OffscreenCanvas is supported in all modern browsers.
3. **Three.js for 3D.** Use Three.js (or Babylon.js, R3F) instead of writing raw WebGL shaders unless you need custom GPU computation or maximum control. Three.js handles the camera matrix, lighting models, material systems, shadow maps, and the entire render pipeline. Raw WebGL is to Three.js as assembly is to JavaScript.
4. **Pixel ratio awareness.** Multiply canvas width and height attributes by window.devicePixelRatio for sharp rendering on retina and HiDPI displays. Set the CSS width/height separately to the logical size. Without this, canvas content appears blurry on high-DPI screens. Cap the ratio at 2 for mobile performance.
5. **Cleanup resources.** Dispose Three.js geometries, materials, textures, and render targets when they are no longer needed. Call geometry.dispose(), material.dispose(), and texture.dispose() explicitly. GPU memory leaks are invisible in JavaScript memory profilers and cause crashes after extended use.
6. **Object pooling in render loops.** Never allocate new objects (new Vector3(), new Color()) inside the render loop. Pre-allocate reusable objects outside the loop and reuse them. Object creation inside a 60fps loop creates thousands of objects per second that trigger garbage collection pauses (jank).
7. **Instanced rendering for many objects.** When rendering hundreds or thousands of similar objects (particles, trees, buildings), use InstancedMesh or instanced buffer geometry. Instancing sends one draw call to the GPU instead of one per object, providing orders-of-magnitude performance improvement.
8. **Texture management.** Use power-of-two texture dimensions (512x512, 1024x1024) for optimal GPU performance. Compress textures with KTX2/Basis for smaller downloads. Use texture atlases to combine multiple small textures into one, reducing draw calls. Dispose textures that are no longer visible.
9. **Interaction via raycasting.** For mouse and touch interaction in 3D scenes, use Three.js Raycaster to cast a ray from the camera through the mouse position and detect intersected objects. Debounce raycasting on mousemove since it is expensive. For 2D canvas, use mathematical hit testing.
10. **Performance profiling.** Use Chrome DevTools Performance panel to identify long frames. Use the stats.js library to display FPS, frame time, and memory usage during development. Use WebGL Inspector or Spector.js to analyze draw calls, shader programs, and texture usage.

## Output Format
Canvas or WebGL setup with requestAnimationFrame render loop, delta-time-based animation, devicePixelRatio handling, input event handlers, resource cleanup, and performance monitoring.

## Examples

### Example 1: 3D Product Configurator
**Prompt:** "Build a 3D shoe configurator where users can change colors and materials of different parts"
Set up a Three.js scene with OrbitControls for rotation and zoom. Load the shoe model with GLTFLoader. Identify named meshes (sole, upper, laces, logo) and store references. Create a material palette with PBR materials (MeshStandardMaterial with roughness, metalness, normalMap). When the user clicks a mesh (Raycaster), highlight it and show a color/material picker. Applying a selection clones the material and updates the color/map. Use environment mapping (HDR) for realistic reflections. Add anti-aliasing and tone mapping for visual quality. Dispose old materials when replaced.

## Advanced Techniques
- **React Three Fiber for declarative 3D** — Use R3F (@react-three/fiber) to build Three.js scenes using React component syntax with hooks for animation, events, and state management, making 3D code composable and testable
- **GPU compute with compute shaders** — Use WebGPU compute shaders or GPGPU techniques (rendering to textures) for physics simulations, particle systems, and image processing that run entirely on the GPU
- **Level of detail (LOD)** — Use Three.js LOD to swap between high-poly and low-poly models based on camera distance, maintaining visual quality up close while reducing GPU load for distant objects
- **Post-processing pipeline** — Add post-processing effects (bloom, ambient occlusion, depth of field, anti-aliasing) using Three.js EffectComposer to achieve cinematic rendering quality in the browser

## Common Mistakes
- Rendering canvas graphics on retina displays without multiplying by devicePixelRatio, producing blurry output that looks significantly worse than native resolution
- Allocating new objects (vectors, matrices, colors) inside the requestAnimationFrame render loop, creating garbage collection pressure that causes periodic frame drops and jank
- Forgetting to dispose Three.js geometries, materials, and textures when removing objects from the scene, causing GPU memory leaks that eventually crash the browser tab
- Not calculating delta time for animation, causing movement speed to vary with frame rate — animations run twice as fast on 120Hz displays and half as fast on 30Hz displays
- Loading uncompressed, full-resolution textures for 3D scenes, consuming excessive GPU memory and bandwidth when KTX2-compressed textures would be 75% smaller
` },
  { id: 'svg-manipulation', name: 'SVG Manipulation & Animation', category: 'frontend', description: 'Create and animate SVGs for icons, illustrations, charts, and interactive graphics.', tags: ['svg', 'animation', 'icons', 'graphics'], downloads: 1890, badge: '', date: '2026-03-02', content: `---
name: SVG Manipulation & Animation
trigger: When working with SVG graphics or animations
version: 1.0.0
---

# SVG Manipulation & Animation

## Purpose
Use SVG for scalable, accessible, and animatable graphics that look sharp at any resolution and any screen density. SVG is the right format for icons, logos, illustrations, data visualization overlays, interactive diagrams, and animations that need to respond to user interaction or adapt to different sizes. Understanding SVG's coordinate system, CSS styling capabilities, animation techniques, and optimization is essential for building modern web interfaces that include vector graphics — which is virtually all of them.

## When to Trigger
- Building an icon system with inline SVG sprites or component-based icons
- Creating animated illustrations, loading indicators, or interactive diagrams
- Adding vector graphics to a website that need to be styled, themed, or interactive
- Optimizing SVG assets for file size and rendering performance

## Context Gathering
Before starting, check:
- Are SVGs used as inline elements (need styling/interaction), background images (decorative only), or img sources (static display)
- Does the project have an existing icon system (SVG sprite sheet, React icon components, icon font) that dictates how new SVGs should be added
- What animation complexity is needed — CSS transitions for simple state changes, CSS keyframes for sequences, or GSAP/Framer Motion for complex timelines
- What SVG optimization is in place (SVGO in the build pipeline, manual optimization, none)

## Core Rules

1. **Inline SVG for interaction.** Inline SVGs directly in the HTML or JSX so they can be styled with CSS, animated, and made interactive with event handlers. Using <img src="file.svg"> prevents all CSS styling, JavaScript interaction, and dynamic color changes. Inline is essential for icons that need to match text color via currentColor.
2. **viewBox for scaling.** Always set the viewBox attribute to define the SVG coordinate system. Omit width and height attributes for fluid scaling controlled by CSS. viewBox="0 0 24 24" means the SVG content is drawn in a 24x24 coordinate space, but CSS determines the rendered pixel size.
3. **CSS animations for simple motion.** Animate SVG properties (fill, stroke, stroke-dashoffset, transform, opacity) with CSS transitions and @keyframes. CSS animation is simpler, more performant, and better supported than SMIL (deprecated) for straightforward motion like hover effects, loading spinners, and entrance animations.
4. **GSAP for complex animation.** Use GSAP (GreenSock) for timeline-based SVG animations with precise sequencing, staggering, morphing between shapes, and path-following motion. GSAP handles cross-browser SVG transform quirks that CSS alone does not manage consistently.
5. **Optimize SVG files.** Run SVGO (as a build step or CLI tool) to remove editor metadata, simplify path data, merge overlapping elements, and minimize file size. Inline only small SVGs (under 1-2KB); use external files or sprite sheets for large or complex SVGs.
6. **Icon system with currentColor.** Build icon components that use fill="currentColor" or stroke="currentColor" so icons automatically inherit the text color of their parent element. This enables a single icon SVG to work in light mode, dark mode, and any color context without modification.
7. **SVG sprites for performance.** For sites with many icons, use an SVG sprite sheet (a hidden SVG with <symbol> elements) referenced via <use href="#icon-name">. This loads all icons in a single request and avoids duplicating SVG code across the page.
8. **Accessible SVG.** Add role="img" and aria-label="description" on meaningful SVGs. Use role="presentation" or aria-hidden="true" on decorative SVGs. For complex diagrams, add a <title> and <desc> inside the SVG element for screen reader context.
9. **Stroke animation technique.** Create drawing animations using stroke-dasharray and stroke-dashoffset. Set dasharray to the path length, dashoffset to the full length, and animate dashoffset to 0. This creates the effect of a line being drawn. Use getTotalLength() to calculate path length.
10. **SVG filters for effects.** Use SVG <filter> elements for blur, drop shadow, glow, noise, and displacement effects that CSS filters cannot achieve. Define filters in a hidden SVG <defs> section and reference them with filter="url(#filter-id)" from any SVG or HTML element.

## Output Format
Optimized SVG markup with proper viewBox, accessible labels (role, aria-label, title/desc), currentColor for theme compatibility, CSS animation declarations, and SVGO configuration for build optimization.

## Examples

### Example 1: Animated Logo with Drawing Effect
**Prompt:** "Create an SVG logo animation that draws itself on page load"
Design the logo as paths with no fill, only strokes. Use JavaScript to call getTotalLength() on each path and set stroke-dasharray and stroke-dashoffset to the path length. Stagger CSS keyframe animations on each path that transition stroke-dashoffset from the full length to 0, creating a sequential drawing effect. After the drawing completes, fade in the fill colors. Wrap in prefers-reduced-motion: no-preference media query with a static version fallback. Total animation duration: 2 seconds with 100ms stagger between paths.

## Advanced Techniques
- **SVG morphing** — Use GSAP MorphSVG or flubber to smoothly morph between two different SVG shapes by interpolating path data, creating fluid shape transitions for icons, illustrations, or data visualization
- **SVG pattern fills** — Use <pattern> elements to create repeating fills (stripes, dots, crosshatch) for data visualization that communicates information without relying on color alone, improving accessibility for colorblind users
- **clipPath and mask for reveal effects** — Use SVG <clipPath> and <mask> elements to create reveal animations, image masks, and creative visual effects that CSS clipping alone cannot achieve
- **SVG text on path** — Use <textPath> to flow text along an SVG path for curved headings, circular text, and decorative typography that adapts to the SVG coordinate system

## Common Mistakes
- Including huge SVG files with unnecessary metadata, comments, and editor-specific attributes (data-name, inkscape:label) that bloat file size without visual benefit
- Embedding text in SVGs without providing proper fallbacks, causing missing text when custom fonts are not available or when the SVG is used as an image
- Using SMIL animations (<animate>, <animateTransform>) which are deprecated in some browsers and have inconsistent support — use CSS animations or GSAP instead
- Not setting viewBox on SVGs, which prevents them from scaling properly and causes them to either clip or display at a fixed size regardless of the container
- Using SVGs for photographic images or raster content where AVIF/WebP would be dramatically smaller and more appropriate
` },
  { id: 'client-side-routing', name: 'Client-Side Routing', category: 'frontend', description: 'Implement client-side routing with code splitting, route guards, transitions, and scroll restoration.', tags: ['routing', 'spa', 'navigation', 'history-api'], downloads: 2340, badge: '', date: '2026-02-07', content: `---
name: Client-Side Routing
trigger: When implementing client-side routing
version: 1.0.0
---

# Client-Side Routing

## Purpose
Build smooth, fast, and reliable navigation in single-page applications by correctly handling route matching, code splitting, authentication guards, scroll behavior, and URL state synchronization. Client-side routing replaces full page reloads with instant in-app navigation, but it introduces complexity around the browser History API, focus management, loading states, and SEO. Getting routing wrong breaks the back button, leaks protected content, loses scroll position, and creates URLs that cannot be shared or bookmarked — all of which destroy the user experience.

## When to Trigger
- Setting up routing for a new single-page application
- Adding authentication guards, role-based access, or route-level permissions
- Implementing code splitting to lazy-load route components
- Fixing issues with scroll restoration, back button behavior, or URL state synchronization

## Context Gathering
Before starting, check:
- Which framework router is in use (React Router, Vue Router, Angular Router, TanStack Router) and what version
- Are routes statically defined or dynamically generated from data (CMS pages, user-generated content)
- What authentication/authorization system is in place, and which routes need protection
- Does the application need server-side rendering where routing must work on both server and client

## Core Rules

1. **Lazy load route components.** Use React.lazy (React), defineAsyncComponent (Vue), loadChildren (Angular), or dynamic import() to lazy-load route components. Each route loads only its own code on demand. This is the single most impactful code splitting strategy because route boundaries naturally represent independent features.
2. **Route guards for auth.** Check authentication and authorization before rendering protected routes. Redirect to the login page with the intended destination preserved (returnUrl=/dashboard) if unauthorized. Never flash protected content before the guard redirects — use a loading state or server-side redirect.
3. **Scroll restoration.** Scroll to the top of the page on forward navigation. Restore the previous scroll position on back/forward (popstate) navigation. Use React Router's ScrollRestoration component, Vue Router's scrollBehavior option, or manual scroll management tied to navigation events.
4. **Handle 404s.** Define a catch-all route that matches any unrecognized path and renders a helpful 404 page. The 404 page should offer search, popular links, and a home button. Never silently redirect unknown routes to the home page — users and search engines need explicit 404 signals.
5. **URL as source of truth.** Synchronize filters, pagination, sort order, search queries, selected tabs, and other view state to URL search parameters. This makes the application state bookmarkable, shareable, and preserved on page refresh. Use libraries like nuqs, use-query-params, or framework-native search param hooks.
6. **Navigation loading states.** Show a progress bar or loading indicator during lazy route loading to prevent the app from appearing frozen. React Suspense with a fallback, Vue Router's loading state, or a global progress bar (NProgress) all solve this. Never leave the user looking at a stale page while the new route loads.
7. **Deep linking support.** Every meaningful application state should have a unique URL that can be directly navigated to. When a user refreshes the page or shares the URL, the application should reconstruct the exact same view. Deep linking is the fundamental contract of the web.
8. **Route transitions.** Animate transitions between routes using the View Transitions API, React Transition Group, or Vue Transition. Keep transitions fast (200-300ms) and respect prefers-reduced-motion. Exit animations on the old route should not block navigation.
9. **Nested routes for layouts.** Use nested route definitions to express layout hierarchy. A dashboard layout wraps all dashboard sub-routes. An auth layout wraps login/register. Nested routes prevent layout re-mounting on sibling navigation and make the route structure match the visual hierarchy.
10. **SEO for client-side routes.** For public-facing routes that need search engine indexing, use SSR, SSG, or pre-rendering. Client-side-only routes are invisible to crawlers that do not execute JavaScript. Add proper <title>, meta description, and canonical URL per route using a head management library (react-helmet, @vueuse/head).

## Output Format
Router configuration with lazy-loaded route components, authentication guards, nested layouts, scroll restoration, 404 catch-all route, URL search parameter synchronization, and navigation loading indicators.

## Examples

### Example 1: SaaS Dashboard Routing
**Prompt:** "Set up routing for a SaaS app with public pages, auth flow, and protected dashboard"
Define three route groups: public (/, /pricing, /about — static, SEO-optimized), auth (/login, /register, /forgot-password — redirect to dashboard if already authenticated), and dashboard (/dashboard/*, protected by auth guard). The dashboard uses a nested layout with sidebar navigation. Each dashboard sub-route is lazy-loaded. The auth guard checks the auth token and redirects to /login?returnUrl=[current path] if missing. Scroll restoration resets to top on navigation and restores on back. A global NProgress bar shows during lazy route loading.

## Advanced Techniques
- **Type-safe routing** — Use TanStack Router or typesafe-routes to get compile-time type checking for route parameters, search params, and link construction, preventing broken links from typos
- **Optimistic route prefetching** — Prefetch route code and data on link hover (200ms delay) so the route loads instantly when the user clicks, using router prefetch APIs or custom Intersection Observer logic
- **Route-based data loading** — Colocate data fetching with route definitions (React Router loaders, TanStack Router loaders) so data fetching starts in parallel with code loading, not after the component mounts
- **File-system routing** — Use file-system-based routing conventions (Next.js, Nuxt, SvelteKit, TanStack Router with file-based routes) to eliminate manual route configuration and make the route structure visible from the directory tree

## Common Mistakes
- Loading all route component code upfront in a single bundle, so the initial page load includes JavaScript for every route the user might never visit
- Breaking the back button by using programmatic navigation (router.replace) instead of router.push, or by implementing custom history management that conflicts with the browser's History API
- Creating client-side redirects for SEO-critical pages instead of using server-side redirects, causing search engines to index the wrong URL or miss the content entirely
- Flashing protected content before the auth guard kicks in because the guard check is asynchronous and the component renders before the check completes
- Not preserving URL search parameters during navigation, so filters, pagination state, and search queries are lost when the user navigates to a sub-route and returns
` },
  { id: 'websocket-ui', name: 'Real-Time UI Updates', category: 'frontend', description: 'Build real-time UIs with WebSocket, SSE, or polling — handling optimistic updates and conflict resolution.', tags: ['real-time', 'websocket', 'sse', 'live-updates'], downloads: 2120, badge: '', date: '2026-02-13', content: `---
name: Real-Time UI Updates
trigger: When building real-time or live-updating interfaces
version: 1.0.0
---

# Real-Time UI Updates

## Purpose
Build user interfaces that update in real-time as server-side data changes, providing live experiences for chat, collaboration, notifications, dashboards, and activity feeds. Real-time UI involves choosing the right transport layer (WebSocket, Server-Sent Events, or polling), implementing optimistic updates for instant-feeling interactions, merging remote state changes without overwriting local edits, and handling connection lifecycle (connect, disconnect, reconnect) gracefully. The technical challenge is keeping the client and server in sync while maintaining responsive UI performance.

## When to Trigger
- Building chat applications, collaborative editing tools, or multiplayer features
- Adding live notifications, activity feeds, or real-time dashboard updates
- Implementing optimistic updates where user actions need to appear instant while syncing in the background
- Handling WebSocket connection lifecycle, reconnection, and offline message queuing

## Context Gathering
Before starting, check:
- Is the communication bidirectional (WebSocket) or server-to-client only (SSE), since this determines the transport technology
- What real-time service or library is in use (Socket.IO, Pusher, Ably, Supabase Realtime, raw WebSocket)
- How critical is message delivery — can messages be lost (live dashboard) or must every message be delivered (chat, transactions)
- How frequently do updates arrive, and can the UI handle the update rate without performance degradation

## Core Rules

1. **Choose the right transport.** WebSocket for bidirectional real-time communication (chat, collaboration, gaming). Server-Sent Events (SSE) for server-to-client streams (notifications, live feeds, stock prices). Long polling only as a fallback for environments that block WebSocket and SSE. Each transport has different connection costs, browser limits, and proxy compatibility.
2. **Optimistic updates.** Show the change in the UI immediately when the user acts, then sync with the server in the background. Revert to the previous state on failure. This makes the UI feel instant even with network latency. TanStack Query's onMutate/onError pattern handles this cleanly.
3. **Merge remote updates.** When server state arrives, merge it with local state rather than overwriting. Do not overwrite the user's in-progress edits with stale server data. Implement a conflict resolution strategy: last-write-wins for simple cases, operational transformation or CRDTs for collaborative editing.
4. **Connection state indicator.** Display a connected/disconnected/reconnecting indicator in the UI. Queue outgoing messages when offline and replay them on reconnection. Show a "Reconnecting..." banner with a manual retry button if auto-reconnection fails.
5. **Rate limit UI updates.** Batch rapid incoming updates using requestAnimationFrame or a debounced state setter. If the server sends 100 updates per second, do not trigger 100 re-renders. Collect updates and apply them in the next animation frame.
6. **Automatic reconnection.** Implement exponential backoff reconnection (1s, 2s, 4s, 8s, max 30s) when the connection drops. Reset the backoff timer on successful reconnection. Resume subscriptions and replay missed messages after reconnecting. Use the navigator.onLine event as an additional signal.
7. **Presence tracking.** For collaborative features, track which users are currently connected and what they are doing (viewing a document, typing a message). Use heartbeat pings to detect stale connections. Display presence indicators (green dots, "typing..." indicators, cursor positions).
8. **Message ordering and deduplication.** Real-time messages can arrive out of order or be duplicated (especially after reconnection). Use sequence numbers or timestamps to sort messages. Use message IDs to deduplicate. Display a "catching up..." state while backfilling missed messages.
9. **Subscription management.** Subscribe to relevant channels or topics and unsubscribe when the component unmounts or the user navigates away. Leaked subscriptions waste server resources and deliver updates to components that no longer exist. Use cleanup functions in useEffect or onUnmounted.
10. **Graceful degradation.** If the real-time connection cannot be established (corporate firewalls, network restrictions), fall back to polling with a longer interval. The application should be fully functional without real-time updates — they enhance the experience but should not be required for core functionality.

## Output Format
Real-time connection manager with automatic reconnection, state synchronization service with optimistic update and rollback logic, message batching for UI performance, connection state indicator component, and subscription lifecycle management.

## Examples

### Example 1: Team Chat Application
**Prompt:** "Build a real-time chat interface with typing indicators, presence, and offline message queuing"
Establish a WebSocket connection with automatic reconnection using exponential backoff. Subscribe to the current channel's message stream. Show new messages instantly with optimistic sending (display immediately, mark as "sending", update to "sent" on server confirmation). Track typing state: send typing events on keystroke, debounce the "stopped typing" event by 2 seconds. Display online/offline presence dots next to user names using heartbeat-based tracking. Queue messages typed while offline in IndexedDB and send them in order on reconnection. Batch incoming messages at 60fps to prevent UI jank during high-traffic channels.

## Advanced Techniques
- **Multiplexed WebSocket connections** — Use a single WebSocket connection for multiple channels/topics with message routing, avoiding per-channel connection limits and reducing resource usage
- **CRDT-based state synchronization** — Use Conflict-free Replicated Data Types (Yjs, Automerge) for collaborative features where multiple users edit the same data simultaneously without conflict resolution logic
- **Server-Sent Events with HTTP/2** — Leverage HTTP/2 multiplexing to run many SSE connections over a single TCP connection, avoiding the 6-connection-per-origin limit that affects HTTP/1.1 SSE
- **Real-time cursor positions** — Broadcast cursor positions at 10-15fps using a throttled WebSocket channel, rendering remote cursors with smooth interpolation between received positions

## Common Mistakes
- Re-rendering the entire UI (full list, full page) on every incoming real-time update instead of surgically updating only the changed element, causing performance degradation under high message rates
- Not implementing offline handling, so messages typed during a brief disconnection are silently lost instead of being queued and sent on reconnection
- Losing message history during reconnection because the client does not request missed messages between the last received message and the current state
- Opening a new WebSocket connection for every component or route instead of sharing a single connection across the application, exhausting connection limits
- Not implementing heartbeat/ping-pong to detect zombie connections where the network dropped but the WebSocket close event was never fired
` },
  { id: 'infinite-scroll', name: 'Infinite Scroll Implementation', category: 'frontend', description: 'Build infinite scroll with Intersection Observer, proper loading states, and back-button preservation.', tags: ['infinite-scroll', 'pagination', 'performance', 'ux'], downloads: 2450, badge: '', date: '2026-02-23', content: `---
name: Infinite Scroll Implementation
trigger: When implementing infinite scroll or load-more patterns
version: 1.0.0
---

# Infinite Scroll Implementation

## Purpose
Load content progressively as the user scrolls, creating a seamless browsing experience for feeds, search results, product listings, and any content where the total size is unknown or very large. Infinite scroll is more engaging than traditional pagination for content browsing but introduces significant complexity around loading states, error handling, back-button navigation, footer accessibility, and performance with large accumulated item counts. A robust implementation handles every edge case: network failures, slow connections, position restoration, and graceful endpoint detection.

## When to Trigger
- Implementing content feeds (social media, news, activity logs) where continuous scrolling is the natural interaction pattern
- Adding progressive loading to search results or product listings
- Replacing traditional pagination with a more fluid browsing experience
- Combining infinite loading with virtualization for very large lists

## Context Gathering
Before starting, check:
- Does the API support cursor-based or offset-based pagination, and what is the page size
- Is the total item count known (can show "showing X of Y") or unknown (open-ended feed)
- Should the user be able to return to the exact scroll position after navigating to a detail page and pressing back
- How many total items might accumulate — will virtualization be needed to prevent DOM overload

## Core Rules

1. **Intersection Observer.** Use IntersectionObserver on a sentinel element positioned near the bottom of the loaded content. When the sentinel becomes visible (intersects the viewport), trigger the next page load. This is dramatically more performant than scroll event listeners, which fire on every scroll frame and require manual throttling.
2. **Loading and end states.** Show a spinner or skeleton row during page fetch. Display a clear "No more items" message when all data has been loaded. Handle fetch errors with a "Failed to load — Retry" button that re-triggers the same page request. Never leave the user with no feedback about what is happening.
3. **URL and scroll position.** Sync the current page number or cursor to URL search parameters. On back-navigation (popstate), restore both the loaded items and the scroll position. This requires caching loaded data (in memory, sessionStorage, or TanStack Query cache) and using ScrollRestoration.
4. **Virtual scrolling for large lists.** When the accumulated item count exceeds 500-1000 items, combine infinite scroll with virtualization so only visible items are in the DOM. Without virtualization, the DOM grows with every loaded page, eventually degrading performance and increasing memory usage.
5. **Provide a manual alternative.** Include a "Load More" button alongside automatic infinite scroll for users who prefer explicit control. Some users dislike content loading unexpectedly, and keyboard/screen reader users may find automatic loading confusing. The button also serves as a fallback if Intersection Observer fails.
6. **Footer accessibility.** Ensure users can reach the page footer. If infinite scroll triggers before the footer becomes visible, users are trapped in an endless loading loop. Place the sentinel element above the footer, or provide a "Skip to footer" link. This is a critical usability issue on sites with important footer content.
7. **Cursor-based pagination.** Use cursor-based pagination (load items after this cursor) rather than offset-based pagination (load page 5) when possible. Cursor pagination is stable when items are added or removed from the list, while offset pagination skips or duplicates items when the underlying data changes between page fetches.
8. **Prefetch the next page.** Start fetching the next page before the user reaches the sentinel element. Trigger prefetch when the user is within 2-3 viewport heights of the sentinel. This makes loading feel instant because data arrives before the user scrolls to the loading indicator.
9. **Deduplication.** When items are added to the list from new page loads, deduplicate by ID. Real-time updates, data changes, and race conditions can cause the same item to appear in multiple page responses. Maintaining a Set of loaded IDs prevents visual duplicates.
10. **Bidirectional infinite scroll.** For chat-style interfaces and timelines, support loading older items when scrolling up and newer items when scrolling down. Maintain scroll position stability when items are prepended above the viewport — the viewport should not jump when old items load.

## Output Format
Infinite scroll hook or component with IntersectionObserver-based sentinel, loading/error/end states, "Load More" button alternative, URL parameter synchronization, scroll position restoration, and optional virtualization integration.

## Examples

### Example 1: Product Search Results with Infinite Scroll
**Prompt:** "Build infinite scroll for product search results with filter preservation and back-button support"
Use IntersectionObserver on a sentinel div positioned 3 rows from the bottom of the product grid. Each page loads 24 products from the API using cursor-based pagination. Sync the cursor to URL search params alongside active filters. Cache loaded pages in TanStack Query so back-navigation reconstructs the list from cache without re-fetching. Show skeleton product cards during loading. Display "Showing X products" count and "No more results" at the end. Provide a "Load More" button above the sentinel for manual control. After 500 accumulated items, enable @tanstack/virtual for virtualized rendering.

## Advanced Techniques
- **Optimistic prepending** — For feeds with real-time updates, prepend new items to the top of the list without disrupting the user's scroll position, using scroll anchoring or manual scroll offset adjustment
- **Page-based URL for SEO** — For search engines, map infinite scroll pages to discrete /page/1, /page/2 URLs with rel="next"/rel="prev" link headers, so crawlers can index all content even though users experience infinite scroll
- **Skeleton prefetching animation** — Show skeleton placeholders for the next page immediately when the sentinel is triggered, then crossfade to real content when data arrives, creating a seamless visual flow
- **Pull-to-refresh integration** — On mobile, combine infinite scroll with pull-to-refresh at the top to load the newest items, creating a complete mobile feed experience

## Common Mistakes
- Using scroll event listeners instead of IntersectionObserver, which fires on every scroll frame, requires manual throttling, causes layout thrashing from scrollTop reads, and degrades performance
- Making it impossible to reach the page footer because infinite scroll triggers before the footer is visible, creating an infinite loading trap that hides important content like legal links and contact information
- Losing scroll position and loaded items on back-navigation, forcing the user to scroll through hundreds of items again after viewing a detail page
- Not providing any loading indicator during page fetches, leaving users confused about whether more content is coming or the list has ended
- Accumulating thousands of DOM nodes from loaded pages without virtualization, causing progressive performance degradation that makes the page unusable after extended scrolling
` },
  { id: 'design-tokens', name: 'Design Tokens Implementation', category: 'frontend', description: 'Implement design tokens — from Figma to code — with CSS custom properties and theme generation.', tags: ['design-tokens', 'theming', 'css-variables', 'design-system'], downloads: 1890, badge: '', date: '2026-03-22', content: `---
name: Design Tokens Implementation
trigger: When implementing design tokens or theme systems
version: 1.0.0
---

# Design Tokens Implementation

## Purpose
Bridge the gap between design and development by implementing design tokens — the single source of truth for visual design decisions (colors, spacing, typography, shadows, borders, motion) that are expressed in a platform-agnostic format and transformed into CSS custom properties, JavaScript constants, iOS values, and Android resources. Design tokens ensure visual consistency across all platforms and make theme switching (light/dark, brand variants) a matter of changing token values rather than rewriting styles. When design tokens are properly implemented, a designer changing a color in Figma can automatically propagate that change to every platform.

## When to Trigger
- Setting up a design system or component library that needs a consistent theming foundation
- Implementing multi-theme support (light, dark, high-contrast, brand variants)
- Establishing a Figma-to-code pipeline that keeps design and implementation in sync
- Refactoring hard-coded color values, spacing, and typography into a centralized token system

## Context Gathering
Before starting, check:
- Does the design team use Figma Tokens, Tokens Studio, or another plugin that exports tokens in a structured format
- What platforms consume the tokens (web CSS, React Native, iOS, Android, email) since each needs different output formats
- Is there an existing CSS variable or theming system that needs to be migrated to a formal token structure
- What build tool or token transformer will generate platform outputs (Style Dictionary, Cobalt UI, custom scripts)

## Core Rules

1. **Token hierarchy.** Define three levels: global tokens (blue-500, space-4) are the raw palette values. Semantic tokens (color-primary, space-padding-md) assign meaning to global tokens. Component tokens (button-bg, card-border-radius) reference semantic tokens for specific component usage. Only semantic and component tokens should appear in component code.
2. **CSS custom properties as runtime.** Use CSS custom properties (--color-primary: var(--blue-500)) so tokens can be changed at runtime for theming without any build step. The browser resolves variable references, enabling theme switching by changing custom property values on a parent element.
3. **Sync from Figma.** Use Tokens Studio for Figma (or Figma Variables) to define tokens in the design tool. Export to JSON, transform with Style Dictionary, and generate CSS, JavaScript, iOS, and Android outputs. Automate this pipeline in CI so token changes flow from design to code via pull requests.
4. **Naming convention.** Use a consistent, hierarchical naming pattern: category-property-variant-state. Examples: color-bg-surface-hover, space-padding-lg, font-size-heading-1, shadow-elevation-md. Consistent naming makes tokens discoverable, predictable, and self-documenting.
5. **Type scale with custom properties.** Define --font-size-xs through --font-size-3xl with paired --line-height values. Use rem units so font sizes respect the user's browser font size preference (accessibility). Include --font-weight and --letter-spacing tokens for complete typographic control.
6. **Spacing scale.** Define a consistent spacing scale based on a base unit (4px or 8px): --space-1: 0.25rem, --space-2: 0.5rem, --space-4: 1rem, etc. Use these tokens for all margins, paddings, and gaps. A consistent spacing scale creates visual rhythm and eliminates arbitrary pixel values.
7. **Color with opacity variants.** Define colors in a format that supports opacity manipulation. Use HSL (--color-primary-hsl: 220 90% 56%) or OKLCH and combine with alpha: hsl(var(--color-primary-hsl) / 0.5). This enables creating hover states, disabled states, and overlays from a single token.
8. **Motion tokens.** Define tokens for animation durations (--duration-fast: 150ms, --duration-normal: 300ms) and easing functions (--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)). Motion tokens ensure consistent animation feel across the application and make it easy to adjust globally.
9. **Token documentation.** Generate token documentation automatically from the token definition files. Show each token's value, visual preview (color swatch, spacing box), usage guidelines, and which theme variants exist. This documentation is the contract between designers and developers.
10. **Token validation in CI.** Run automated checks that verify: no hard-coded values in component code (only token references), no references to undefined tokens, no unused tokens that add bloat, and all required token categories have values for every theme. This prevents token system degradation.

## Output Format
Token definition files (JSON or YAML), Style Dictionary configuration, generated CSS custom property outputs for each theme, JavaScript/TypeScript token exports, theme switching mechanism, and token documentation page.

## Examples

### Example 1: Multi-Brand Theme System
**Prompt:** "Set up design tokens that support a white-label product with 3 different brand themes"
Define global tokens for the complete color palette, spacing scale, and typography in a base JSON file. Create three semantic token sets (brand-a.json, brand-b.json, brand-c.json) that map semantic names (color-primary, color-cta, color-bg-surface) to different global tokens per brand. Configure Style Dictionary to generate CSS custom property files per brand. At runtime, load the appropriate brand CSS file based on a configuration value. Component code references only semantic tokens (--color-primary) and automatically adapts to whichever brand theme is active.

## Advanced Techniques
- **Token composition** — Use Style Dictionary's value referencing to compose complex tokens from simpler ones: --shadow-card: var(--shadow-offset) var(--shadow-blur) var(--color-shadow), enabling systematic shadow, gradient, and border tokens
- **Figma Variables integration** — Use Figma's native Variables feature to define tokens that map directly to modes (light/dark, brand/default), exporting them via the Figma REST API for automatic synchronization
- **Design token linting** — Use stylelint rules or custom ESLint rules to prevent hard-coded values in CSS and component code, forcing all visual values to come from the token system
- **Adaptive tokens with container queries** — Create tokens that change value based on container size using @container queries, enabling density-responsive components that adjust spacing and typography based on available space

## Common Mistakes
- Hard-coding color values, spacing, and font sizes directly in component CSS instead of using token references, making theme changes impossible without a project-wide find-and-replace
- Creating tokens for every conceivable value (token bloat), resulting in hundreds of tokens that are difficult to discover and maintain when simpler token composition would suffice
- Allowing design tokens in Figma to drift out of sync with code tokens, so designers and developers reference different values for the same concept
- Skipping the semantic token layer and referencing global tokens (--blue-500) directly in components, which means changing the brand color requires finding and updating every component instead of one semantic mapping
- Not including motion and shadow tokens in the system, leaving animation timing and elevation as inconsistent hard-coded values across the application
` },
  { id: 'component-library-publishing', name: 'Component Library Publishing', category: 'frontend', description: 'Build and publish a React/Vue/Angular component library with proper bundling, tree shaking, and documentation.', tags: ['component-library', 'npm', 'bundling', 'publishing'], downloads: 1670, badge: 'new', date: '2026-04-01', content: `---
name: Component Library Publishing
trigger: When publishing a UI component library
version: 1.0.0
---

# Component Library Publishing

## Purpose
Build and publish a UI component library that is easy to install, fully tree-shakeable, well-documented, and seamless to consume for other teams and projects. A properly published component library requires careful attention to module formats (ESM and CJS), package.json exports configuration, peer dependency management, CSS delivery strategy, TypeScript type generation, and versioning discipline. Getting the package configuration wrong results in libraries that cannot be tree-shaken (importing one button ships the entire library), break in certain bundlers, include duplicate framework copies, or lack discoverable documentation.

## When to Trigger
- Publishing a shared component library to npm (public or private registry) for use across teams or projects
- Setting up the build and packaging configuration for a new design system
- Fixing tree-shaking, bundle size, or import issues with an existing published component library
- Migrating a component library's build tooling or package.json configuration to modern standards

## Context Gathering
Before starting, check:
- What framework do the components target (React, Vue, Angular, Web Components, framework-agnostic)
- What build tool will compile the library (tsup, Vite library mode, Rollup, unbuild, esbuild)
- Will the library be published to the public npm registry, a private registry (Artifactory, GitHub Packages), or consumed as a monorepo package
- What CSS strategy is used (CSS Modules, Tailwind, CSS-in-JS, plain CSS) since this affects how styles are shipped and consumed

## Core Rules

1. **ESM and CJS dual output.** Build both ES module and CommonJS formats. Configure the package.json exports field to map "import" to ESM and "require" to CJS. ESM enables tree shaking in modern bundlers; CJS provides compatibility with older tools, Jest, and Node.js require().
2. **Individual component exports.** Ensure import { Button } from 'your-lib' only bundles the Button component, not the entire library. Use package.json exports with subpath exports: "exports": { "./Button": "./dist/Button.js" }. Avoid barrel files (index.ts exporting everything) that force bundlers to include all components.
3. **Peer dependencies.** List React, Vue, or Angular as peerDependencies, not dependencies. This prevents consumers from bundling duplicate copies of the framework. Specify a version range (peerDependencies: { "react": "^18.0.0 || ^19.0.0" }) to support multiple framework versions.
4. **CSS strategy.** Ship CSS separately as importable files (import 'your-lib/styles.css'), use CSS-in-JS that tree-shakes with components, or generate CSS per component for granular loading. Document exactly how consumers should import styles. Support custom theming via CSS custom properties.
5. **Comprehensive documentation.** Deploy Storybook for interactive component examples and visual testing. Include a README with installation, quick start, and basic usage. Auto-generate TypeScript API documentation. Maintain a CHANGELOG.md following Keep a Changelog format. Tag releases in git.
6. **TypeScript types.** Generate .d.ts declaration files alongside the compiled JavaScript. Configure "types" or "typesVersions" in package.json. Ensure types are accurate and include JSDoc comments for IDE hover documentation. Types are a critical part of the library's developer experience.
7. **Semantic versioning discipline.** Follow semver strictly: patch for bug fixes, minor for new features and non-breaking additions, major for breaking changes. Use changesets or conventional commits to automate version determination. Breaking changes without a major version bump will break consumer builds.
8. **Build with tsup or Vite library mode.** Use tsup (esbuild-based, zero-config) or Vite library mode (Rollup-based) for building the library. Configure external dependencies to exclude React/Vue from the bundle. Generate source maps for debugging. Keep the build configuration minimal and well-documented.
9. **Test the published package.** Before publishing, use npm pack to create a tarball and test it in a real consumer project. Verify that imports resolve, types work, tree shaking eliminates unused components, and CSS loads correctly. Automated publish dry-runs in CI prevent broken releases.
10. **Monorepo support.** If the library is developed in a monorepo (Turborepo, Nx, pnpm workspaces), configure workspace protocols and ensure the built output is used by consumer packages, not the source TypeScript. Test both the local development workflow and the published package consumption.

## Output Format
Package configuration with build tool setup (tsup/Vite), package.json with exports field, peer dependencies, TypeScript declaration generation, CSS shipping strategy, Storybook deployment, and npm publish workflow.

## Examples

### Example 1: React Component Library with Tailwind
**Prompt:** "Set up a React component library with Tailwind CSS for publishing to npm"
Configure tsup to build ESM and CJS outputs with external React. Generate .d.ts files with tsc. Use Tailwind CSS with a prefixed configuration (tw-prefix) to avoid conflicts with consumer projects. Export a pre-built CSS file that consumers import once. Configure package.json with "exports" mapping each component to its individual file. Set React 18+ as a peer dependency. Add Storybook with Chromatic for visual testing. Set up changesets for automated versioning and npm publish via GitHub Actions. Test the tarball with npm pack in a Next.js consumer project.

## Advanced Techniques
- **Subpath imports for CSS-per-component** — Configure package.json exports with subpath patterns ("./Button": { "import": "./dist/Button.js", "style": "./dist/Button.css" }) so consumers can import CSS only for components they actually use
- **Provenance attestation** — Publish with --provenance flag to link the npm package to its source commit and CI build, providing cryptographic verification that the package was built from the public source code
- **Bundlewatch in CI** — Monitor the per-component bundle size in CI and fail the build when any component exceeds its size budget, preventing accidental dependency additions that bloat the library
- **Canary releases** — Publish canary versions (1.2.3-canary.4) from feature branches so consumers can test upcoming changes before they are officially released, reducing the risk of breaking changes

## Common Mistakes
- Bundling React, Vue, or other framework packages inside the library instead of listing them as peer dependencies, causing consumers to load two copies of the framework with context propagation bugs
- Publishing a library that cannot be tree-shaken because all components are re-exported from a single index.js barrel file, so importing one button includes every component in the bundle
- Making breaking API changes in a minor or patch version, silently breaking consumer builds that expected the semver contract to be honored
- Not generating TypeScript declaration files or generating them incorrectly, degrading the developer experience for TypeScript consumers who get no type checking or autocomplete
- Forgetting to test the actual published package (npm pack) in a real consumer project, discovering import resolution issues, missing files, or CSS loading problems only after consumers report them
` },
  { id: 'font-loading', name: 'Web Font Loading Strategy', category: 'frontend', description: 'Load web fonts without layout shifts, invisible text, or performance penalties using modern loading strategies.', tags: ['fonts', 'performance', 'loading', 'typography'], downloads: 1780, badge: '', date: '2026-03-14', content: `---
name: Web Font Loading Strategy
trigger: When optimizing web font loading
version: 1.0.0
---

# Web Font Loading Strategy

## Purpose
Load custom web fonts without blocking page rendering, causing invisible text (FOIT), creating layout shifts from font swapping (FOUT), or penalizing Core Web Vitals scores. Fonts are render-blocking resources by default — the browser waits for them before painting text, which can leave users staring at blank areas for seconds on slow connections. A proper font loading strategy balances visual quality (displaying the intended font) against performance (showing text immediately) using font-display strategies, preloading, size-adjusted fallbacks, subsetting, and self-hosting.

## When to Trigger
- Adding custom fonts to a website or changing the font loading configuration
- Fixing layout shift (CLS) caused by font swapping between fallback and custom fonts
- Optimizing page load performance where fonts are a significant blocking resource
- Reducing external resource dependencies by self-hosting fonts

## Context Gathering
Before starting, check:
- How many font families, weights, and styles are used across the site, and which are critical for above-the-fold content
- Are fonts currently loaded from Google Fonts, Adobe Fonts, or another CDN, or are they self-hosted
- What is the current CLS impact of font loading (measure with web-vitals or Lighthouse)
- Does the site serve audiences with non-Latin character sets (CJK, Arabic, Devanagari) that require larger font files

## Core Rules

1. **font-display: swap or optional.** swap shows the fallback font immediately and swaps to the custom font when it loads — this may cause a visible reflow (FOUT) but ensures text is always readable. optional shows a brief invisible period (~100ms) and gives up if the font has not loaded — no reflow, but the custom font may not appear on slow connections. Choose based on priorities.
2. **Preload critical fonts.** Add <link rel="preload" as="font" type="font/woff2" crossorigin href="font.woff2"> for the 1-2 most-used font files (primary body font, primary heading font). Preloading starts the font download early in the page load before the CSS is parsed. Do not preload every weight — only the critical ones used above the fold.
3. **Size-adjusted fallbacks.** Use @font-face with size-adjust, ascent-override, descent-override, and line-gap-override on the fallback font to match the custom font's metrics as closely as possible. This minimizes the layout shift when the custom font swaps in because the text occupies approximately the same space with both fonts.
4. **Subset fonts.** Use unicode-range in @font-face to load only the character sets needed for the page language. English sites need only the Latin subset. Use tools like glyphhanger or pyftsubset to create minimal subsets. Google Fonts text= parameter creates per-request subsets.
5. **Self-host for performance.** Download font files from Google Fonts or other CDNs and serve them from your own domain. This eliminates a DNS lookup, TLS handshake, and external dependency. Serve only woff2 format — it has universal browser support and the best compression.
6. **Limit font variations.** Load only the weights and styles actually used in the design. If the site uses Regular (400) and Bold (700), do not load Light (300), Medium (500), Semibold (600), and Black (900). Each font file adds network requests and bytes.
7. **Variable fonts for multiple weights.** When multiple weights of the same family are needed, use a variable font file that contains all weights in a single file. One variable font file is often smaller than two or three individual weight files and enables unlimited intermediate weights.
8. **Preconnect to external font origins.** If using external font services (Google Fonts, Adobe Fonts), add <link rel="preconnect" href="https://fonts.googleapis.com"> and <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin> to start the DNS+TLS handshake early.
9. **Inline critical font CSS.** Inline the @font-face declarations for critical fonts in the <head> instead of loading them via an external stylesheet. This eliminates one round trip (fetch CSS, then fetch font) and reduces the font loading delay.
10. **Font loading API for control.** Use the CSS Font Loading API (document.fonts.load, document.fonts.ready) for programmatic control. This enables scenarios like: load fonts in a Web Worker, apply a class when fonts are ready, or implement custom loading indicators for font-dependent content.

## Output Format
@font-face declarations with font-display strategy, preload link tags for critical fonts, size-adjusted fallback font declarations, self-hosting setup, and unicode-range subsetting configuration.

## Examples

### Example 1: Brand Font with Zero Layout Shift
**Prompt:** "Load our brand font (Inter) with zero layout shift on a content-heavy marketing site"
Self-host Inter Regular (400) and Bold (700) in woff2 format. Use font-display: optional so the font loads without causing any layout shift — if it does not arrive in time, the fallback displays for the entire page view and Inter loads for subsequent navigations from the browser cache. Create a size-adjusted fallback: @font-face { font-family: 'Inter Fallback'; src: local('Arial'); size-adjust: 107%; ascent-override: 90%; descent-override: 22%; }. Preload only Inter-Regular.woff2 as the most critical weight. Inline the @font-face CSS in the <head>.

## Advanced Techniques
- **Font loading priority tiers** — Load critical fonts (body, headings) with preload, secondary fonts (code, accent) with normal priority, and decorative fonts with lazy loading tied to component visibility
- **Font metrics override tool** — Use the Fontaine library or Next.js built-in font optimization to automatically calculate size-adjust, ascent-override, and descent-override values that match your custom font to its fallback
- **Service worker font caching** — Cache font files in a service worker with CacheFirst strategy and long TTL so fonts load instantly on repeat visits, even offline
- **next/font automatic optimization** — In Next.js projects, use next/font which automatically self-hosts, subsets, preloads, and generates size-adjusted fallbacks for Google Fonts and local fonts with zero configuration

## Common Mistakes
- Loading 10+ font weights and styles upfront when the design only uses 2-3, wasting bandwidth on font files that affect zero elements on the page
- Using font-display: block which makes text invisible for up to 3 seconds while the font loads, leaving users staring at blank space on slow connections
- Loading fonts from external CDNs like Google Fonts without <link rel="preconnect"> tags, adding 200-500ms of DNS and TLS overhead before the font download even begins
- Not using size-adjusted fallback fonts, causing visible layout shift (CLS) when the custom font swaps in and every line of text reflows to different line breaks
- Loading full character set fonts (including Cyrillic, Greek, Vietnamese) for sites that only display English text, downloading 3-5x more font data than necessary
` },
  { id: 'responsive-design', name: 'Responsive Design Patterns', category: 'frontend', description: 'Build responsive layouts with fluid typography, container queries, and mobile-first progressive enhancement.', tags: ['responsive', 'mobile-first', 'container-queries', 'fluid'], downloads: 3890, badge: '', date: '2026-01-06', content: `---
name: Responsive Design Patterns
trigger: When building responsive layouts
version: 1.0.0
---

# Responsive Design Patterns

## Purpose
Build layouts that work beautifully and functionally from the smallest mobile screens to ultrawide monitors, using modern CSS features that minimize the need for breakpoint-specific code. Responsive design is not just about fitting content on different screens — it is about providing the best possible user experience at every viewport size by adapting layout, typography, spacing, and interactions to the available space. Modern CSS (container queries, fluid typography, intrinsic sizing, subgrid) has dramatically reduced the amount of media-query-driven responsive code needed, enabling components that adapt automatically based on their content and container.

## When to Trigger
- Building new layouts that must work across mobile, tablet, desktop, and large screens
- Converting a desktop-only design to a responsive layout
- Implementing component-level responsiveness using container queries
- Refactoring media-query-heavy CSS to use modern intrinsic layout techniques

## Context Gathering
Before starting, check:
- What are the most common viewport sizes and device types for the target audience (analytics data)
- Does the project use a CSS framework (Tailwind, Bootstrap) that provides its own responsive utilities and breakpoints
- Are components used in varying contexts (full-width, sidebar, modal) where container queries would be more appropriate than viewport queries
- Does the design provide mobile-specific layouts, or does the responsive behavior need to be inferred from the desktop design

## Core Rules

1. **Mobile-first.** Write base styles for the mobile layout. Add complexity progressively with min-width media queries for larger screens. Mobile is the baseline design, not an afterthought where content is hidden or squeezed. This approach ensures the smallest screens work correctly and larger screens enhance the experience.
2. **Fluid typography.** Use clamp(1rem, 2.5vw, 1.5rem) for font sizes that scale smoothly between a minimum and maximum, eliminating the need for typography-specific media queries. The font size adjusts proportionally to the viewport width within the defined bounds. Apply the same pattern to spacing, margins, and paddings.
3. **Container queries.** Use @container for component-level responsiveness. Components respond to their container width rather than the viewport width, making them truly reusable in any context — a card component adapts correctly whether it is in a full-width section, a sidebar, or a modal without any viewport-specific code.
4. **Intrinsic layouts.** Use min(), max(), clamp(), fit-content(), and minmax() with CSS Grid and Flexbox to create layouts that adapt based on content size. grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)) creates a responsive grid without any media queries. Let content determine the layout where possible.
5. **Breakpoints from content.** Set breakpoints at the viewport width where the layout genuinely breaks (text wraps awkwardly, images become too small, columns are too narrow) rather than at arbitrary device widths. Content-driven breakpoints (e.g., 43em, 65em) adapt to any screen because they respond to the actual problem rather than targeting specific devices.
6. **Logical properties for flexibility.** Use CSS logical properties (margin-inline, padding-block, inset-inline-start) instead of physical properties (margin-left, padding-top, left). Logical properties automatically adapt for RTL languages and vertical writing modes, making responsive layouts inherently internationalization-ready.
7. **Touch target sizing.** Ensure all interactive elements are at least 44x44 CSS pixels on touch devices. Increase padding on links and buttons at mobile breakpoints. Use @media (pointer: coarse) to detect touch devices and adjust interactive element sizing specifically for finger input.
8. **Responsive images and media.** Use max-width: 100% on images and videos to prevent overflow. Use the <picture> element with art-directed sources for different viewports. Adjust image aspect ratios at different breakpoints (landscape on desktop, square on mobile) for optimal use of available space.
9. **Testing methodology.** Test responsive layouts by resizing the browser window continuously rather than only at specific breakpoints. Use Chrome DevTools device mode, but also test on real devices where touch behavior, virtual keyboard, and browser chrome affect the available viewport.
10. **Print styles.** Include @media print styles that remove navigation, sidebars, backgrounds, and interactive elements. Use page-break-inside: avoid on important content blocks. Print is a legitimate responsive context that affects real users who print invoices, articles, and documentation.

## Output Format
Responsive CSS with mobile-first base styles, fluid clamp() values for typography and spacing, container query components, intrinsic Grid/Flexbox layouts, and content-driven breakpoints with clear comments explaining why each breakpoint exists.

## Examples

### Example 1: Product Listing Responsive Layout
**Prompt:** "Build a responsive product listing that shows 1 column on mobile, 2 on tablet, and 4 on desktop without media queries"
Use a CSS Grid container with grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)). Products naturally flow into 1, 2, 3, or 4 columns based on the container width without any media queries. Each product card uses container queries to switch between a vertical layout (image above text) in narrow containers and a horizontal layout (image beside text) in wider containers. Typography uses clamp() for fluid scaling. Gap uses clamp(1rem, 2vw, 2rem) for proportional spacing.

## Advanced Techniques
- **Fluid spacing with clamp()** — Apply clamp() not just to typography but to all spacing values (margin, padding, gap) so the entire layout scales proportionally between mobile and desktop without discrete jumps
- **has() for responsive parent styles** — Use :has() to style a parent container based on its children's count or type, enabling layouts that adapt to content quantity (e.g., different grid templates for 1, 2, or 3+ items)
- **Dynamic viewport units** — Use dvh (dynamic viewport height) instead of vh for mobile layouts where the browser chrome height changes during scrolling, preventing the content from being hidden behind the address bar
- **Responsive component composition** — Instead of hiding elements at breakpoints, compose different component structures for different sizes: show a full data table on desktop but a card list on mobile, using the same underlying data

## Common Mistakes
- Using device-specific breakpoints (320px, 768px, 1024px) that target specific phones or tablets instead of content-driven breakpoints, creating fragile layouts that look awkward on slightly different screen sizes
- Hiding content on mobile with display: none instead of redesigning the layout for the smaller screen, depriving mobile users of content and features they may need
- Using fixed pixel widths that overflow on small screens, causing horizontal scrollbars and cutting off content that the user cannot access
- Testing only at predefined breakpoints instead of continuously resizing, missing layout bugs that occur at intermediate widths between breakpoints
- Ignoring the virtual keyboard on mobile, which reduces the viewport height by 40-50% and can push form inputs and submit buttons off screen
` },
  { id: 'keyboard-nav', name: 'Keyboard Navigation', category: 'frontend', description: 'Implement complete keyboard navigation with proper focus management, roving tabindex, and shortcut keys.', tags: ['keyboard', 'accessibility', 'focus', 'navigation'], downloads: 1890, badge: '', date: '2026-03-06', content: `---
name: Keyboard Navigation
trigger: When implementing keyboard navigation
version: 1.0.0
---

# Keyboard Navigation

## Purpose
Make every interactive element in the application reachable and operable via keyboard alone, which is essential both for accessibility (users who cannot use a mouse due to motor disabilities, visual impairments, or RSI) and for power-user productivity (developers, data entry operators, and anyone who prefers keyboard shortcuts over mouse clicks). Keyboard navigation is one of the most impactful accessibility requirements because it is the foundation that screen readers, switch controls, and voice recognition software all build upon — if an element is not keyboard-accessible, it is inaccessible to all assistive technologies.

## When to Trigger
- Building custom interactive components that need keyboard support (dropdown menus, tabs, tree views, comboboxes)
- Auditing an existing application for keyboard accessibility
- Implementing keyboard shortcuts for power users (Cmd+K search, keyboard-driven workflows)
- Fixing focus management issues where keyboard users lose track of their position or get trapped

## Context Gathering
Before starting, check:
- Are custom interactive elements built with native HTML elements (button, a, input) that have built-in keyboard support, or with divs/spans that need manual keyboard handling
- Does the application use a headless UI library (Radix, Headless UI, Ark UI) that handles keyboard patterns automatically
- Are there existing keyboard shortcuts that must be preserved or extended
- Which parts of the application are most keyboard-intensive (data entry forms, admin tables, email clients, code editors)

## Core Rules

1. **Logical tab order.** Tab moves through interactive elements in the DOM source order, which should match the visual layout order. Use tabindex="0" to make custom elements focusable in the natural order. Never use tabindex values greater than 0 — positive tabindex creates unpredictable focus order that is nearly impossible to maintain correctly.
2. **Roving tabindex for groups.** In toolbars, tab lists, menus, and radio groups, only one item has tabindex="0" (the active item) while all others have tabindex="-1". Arrow keys move focus within the group. Tab moves focus out of the group to the next widget. This pattern reduces the number of tab stops while keeping all items accessible.
3. **Focus indicators always visible.** Never set outline: none or outline: 0 without providing a custom focus style. Use :focus-visible for keyboard-only focus rings that do not appear on mouse click. Design focus indicators with sufficient contrast (3:1 ratio per WCAG 2.4.11) and a visible ring or outline that is not obscured by adjacent elements.
4. **Skip navigation link.** Add a "Skip to main content" link as the first focusable element in the page. It is visually hidden by default but becomes visible when focused. This allows keyboard users to bypass navigation, headers, and other repeated content instead of tabbing through dozens of links on every page load.
5. **Keyboard shortcuts.** Implement shortcuts for frequent actions (Cmd+K for search, Cmd+S for save, Escape to close). Document all shortcuts in a discoverable help dialog (accessible via ? key). Never conflict with browser shortcuts (Ctrl+T, Ctrl+W) or screen reader shortcuts (Insert+F7, Ctrl+Alt+arrow). Use event.key instead of event.keyCode.
6. **Focus management on content changes.** When content changes dynamically (new page renders, modal opens, section expands, error appears), manage focus programmatically. Move focus to the new content, the first interactive element within it, or the element that triggered the change. Never leave focus on a hidden or removed element.
7. **Escape key conventions.** Escape should close the most recently opened overlay (modal, dropdown, popover, tooltip) and return focus to the trigger element. This is a universal convention that keyboard users rely on. Escape should never close multiple layers at once or navigate backwards.
8. **Enter and Space for activation.** Enter activates links and buttons. Space activates buttons and toggles (checkbox, toggle switch). Space scrolls the page when not on an interactive element. Custom interactive elements must handle both Enter and Space (with event.preventDefault() on Space to prevent scrolling).
9. **Arrow key patterns.** Arrow keys navigate within composite widgets: up/down for vertical lists and menus, left/right for horizontal toolbars and tabs, both for grids. Arrow keys should not be used for navigation between separate components — that is Tab's role. Home/End jump to first/last item in a group.
10. **Focus trap in modal contexts.** When a modal dialog or menu is open, trap Tab focus within it so keyboard users cannot accidentally tab to elements behind the overlay. The native <dialog> element handles this automatically. For custom overlays, cycle focus from the last element back to the first (and vice versa).

## Output Format
Focus management implementation with proper tabindex values, roving tabindex for composite widgets, :focus-visible styles, skip navigation link, keyboard shortcut map with help dialog, and dynamic focus management for content changes.

## Examples

### Example 1: Command Palette with Keyboard Navigation
**Prompt:** "Build a Cmd+K command palette with search and keyboard navigation"
Bind Cmd+K (Ctrl+K on Windows) to open the command palette dialog. Use <dialog> for automatic focus trapping. Focus the search input on open. Filter commands as the user types. Arrow keys navigate the filtered results with roving tabindex and aria-activedescendant. Enter activates the selected command. Escape closes the palette and returns focus to the previously focused element. Show shortcut hints (Cmd+S, Cmd+N) next to each command. Recent commands appear when the search is empty.

## Advanced Techniques
- **Focus scope components** — Use focus scope utilities (from Radix or custom implementation) that automatically manage focus trapping, initial focus, and focus restoration, eliminating manual focus management code
- **Keyboard shortcut layers** — Implement a layered shortcut system where shortcuts can be scoped to specific contexts (global, within a panel, within a modal) with higher layers overriding lower ones
- **Focus restoration stack** — Maintain a stack of focus positions so deeply nested interactions (button opens modal, modal opens confirm dialog) correctly unwind focus back through each layer on dismiss
- **Keyboard accessibility testing automation** — Use Playwright or Cypress to automate keyboard navigation testing: tab through the page and assert that focus reaches every interactive element in the expected order

## Common Mistakes
- Removing focus outlines (outline: none) without providing any custom focus indicator, making it impossible for keyboard users to see which element is currently focused
- Creating accidental focus traps where Tab cycles infinitely within a section that is not a modal dialog, with no way for the keyboard user to escape
- Implementing keyboard shortcuts that conflict with screen reader shortcuts (JAWS uses Insert+key, NVDA uses CapsLock+key, VoiceOver uses VO+key), making the application unusable for assistive technology users
- Using click event listeners without corresponding keydown handlers for Enter and Space on custom interactive elements (div, span), making them mouse-only
- Not testing keyboard navigation on the actual page, missing issues like hidden elements that are still focusable, tab order that does not match visual order, or focus being lost when dynamic content changes
` },
];
