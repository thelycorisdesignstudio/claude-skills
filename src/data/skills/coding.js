export const CODING_SKILLS = [
  { id: 'algo-design', name: 'Algorithm Design & Analysis', category: 'coding', description: 'Design efficient algorithms with proper complexity analysis and optimal data structure selection.', tags: ['algorithms', 'complexity', 'data-structures', 'optimization'], downloads: 4580, badge: 'popular', date: '2026-01-15', content: `---
name: Algorithm Design & Analysis
trigger: When asked to design, analyze, or optimize an algorithm
version: 1.0.0
---

# Algorithm Design & Analysis

## Purpose
Design efficient algorithms by selecting the right paradigm and data structures. Analyze time and space complexity to ensure scalable, correct solutions. A well-chosen algorithm can reduce execution from hours to milliseconds — the difference between a viable product and an unusable one. This skill covers paradigm selection, complexity analysis, correctness proofs, and optimization strategies across all common problem domains.

## When to Trigger
- User asks to solve a computational problem or optimize an existing solution
- User needs to choose between multiple algorithmic approaches
- User is preparing for coding interviews or competitive programming
- User asks about time/space complexity of an approach
- User needs to process large datasets efficiently

## Context Gathering
Before starting, check:
- What are the input size constraints (n)? This determines acceptable complexity class
- Are there memory constraints (embedded systems, browser, serverless)?
- Is the input sorted, partially sorted, or random?
- Are there repeated queries on the same data (suggests preprocessing)?
- What is the expected output format (single value, sorted list, tree, etc.)?

## Core Rules

1. **Choose the right paradigm.** Evaluate divide-and-conquer, dynamic programming, greedy, and backtracking based on problem structure. Overlapping subproblems suggest DP; optimal substructure without overlap suggests greedy. Try brute force first to understand the problem before optimizing.
2. **Analyze complexity upfront.** State Big-O time and space before coding. Consider average vs worst case. Know the common classes: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n) < O(n!). Map constraints to acceptable complexity.
3. **Select optimal data structures.** Hash maps for O(1) lookup, heaps for priority queues, tries for prefix search, union-find for connectivity, segment trees for range queries, balanced BSTs for ordered operations. The data structure often determines the algorithm.
4. **Handle edge cases.** Empty input, single element, duplicates, negative numbers, integer overflow, very large inputs, all-same elements, already-sorted input. Write these test cases BEFORE implementing.
5. **Prove correctness.** Walk through at least 3 inputs: typical case, smallest valid input, and adversarial case. For greedy algorithms, prove the greedy choice property. For DP, verify the recurrence with base cases.
6. **Optimize iteratively.** Start with brute force O(2^n or n²), then optimize: can you sort first? Use a hash map? Apply sliding window? Binary search on the answer? Each optimization should be justified by the bottleneck.
7. **Space-time tradeoffs.** Memoization trades space for time. In-place algorithms save space but may be slower. Know when each tradeoff is appropriate — memory is often cheaper than CPU.
8. **Recognize classic patterns.** Two pointers for sorted arrays, sliding window for subarrays, BFS for shortest path in unweighted graphs, topological sort for dependency ordering, binary search for monotonic predicates.
9. **Amortized analysis for data structures.** Dynamic arrays, splay trees, and union-find have amortized O(1) or O(log n) despite occasional expensive operations. Don't judge by worst-case alone.
10. **Randomized algorithms when deterministic is expensive.** QuickSelect for O(n) average selection, randomized pivot for QuickSort, hashing for O(1) expected lookup. Understand expected vs worst case.

## Output Format
Start with complexity analysis and approach explanation. Then provide the implementation with inline comments for non-obvious steps. Include: time complexity, space complexity, approach justification, code, and test cases.

## Examples

### Example 1: Two Sum Problem
**Prompt:** "Find two numbers in an array that sum to a target"

Brute force: O(n²) nested loops. Optimized: O(n) with hash map.
\\\`\\\`\\\`
function twoSum(nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(nums[i], i);
  }
  return []; // no solution
}
\\\`\\\`\\\`

### Example 2: Merge Intervals
**Prompt:** "Merge overlapping intervals"

Sort by start time O(n log n), then linear merge O(n). Total: O(n log n).

## Advanced Techniques
- **Binary search on the answer** — when you can verify a candidate answer in O(n), binary search the answer space for O(n log M) total
- **Meet in the middle** — split input in half, compute both halves independently, combine. Reduces O(2^n) to O(2^(n/2))
- **Mo's algorithm** — offline range queries in O((n + q) * sqrt(n)) by reordering queries to minimize pointer movement
- **Monotonic stack/deque** — for next-greater-element, sliding window maximum, and histogram problems in O(n)
- **Coordinate compression** — map large value ranges to small indices for segment trees or BIT

## Common Mistakes
- Premature optimization without profiling — solve correctly first, then optimize
- Ignoring space complexity when discussing time — an O(n) time solution using O(n) space may not fit in memory
- Reinventing well-known algorithms instead of using standard ones and citing them
- Off-by-one errors in binary search — use the loop invariant method to get bounds right
- Forgetting to handle integer overflow in intermediate calculations
- Using recursion without memoization for overlapping subproblems (exponential blowup)
- Not considering the constant factor — O(n) with a large constant can be slower than O(n log n) for practical n
` },
  { id: 'python-patterns', name: 'Pythonic Code Patterns', category: 'coding', description: 'Write idiomatic Python using comprehensions, generators, context managers, and standard library best practices.', tags: ['python', 'idioms', 'best-practices', 'clean-code'], downloads: 6230, badge: 'popular', date: '2026-01-20', content: `---
name: Pythonic Code Patterns
trigger: When writing or reviewing Python code
version: 1.0.0
---

# Pythonic Code Patterns

## Purpose
Write idiomatic, efficient Python that leverages the language's full power. Python's philosophy ("There should be one obvious way to do it") means there are well-established patterns for every common task. Following PEP 8, PEP 20, and community conventions produces code that any Python developer can read, maintain, and extend. This skill covers comprehensions, generators, context managers, decorators, type hints, and standard library mastery.

## When to Trigger
- User asks to write or refactor Python code
- User is reviewing Python code for style or performance issues
- User is learning Python or transitioning from another language
- User needs to optimize Python code for large datasets or performance
- User asks about Python best practices or conventions

## Context Gathering
Before starting, check:
- Python version in use (3.8+ enables walrus operator, 3.10+ enables match/case, 3.12+ enables type aliases)
- Project conventions (black formatting, isort imports, mypy strictness level)
- Is this a script, library, or application? Libraries need stricter public APIs
- Performance requirements — is this a hot path or a one-off script?
- What frameworks are in use (Django, FastAPI, Flask) — they have their own conventions

## Core Rules

1. **Use comprehensions over loops for transforms.** List, dict, and set comprehensions are faster and more readable for simple mappings and filters. Switch to a for loop if the logic exceeds one condition or needs error handling. Nested comprehensions beyond two levels hurt readability.
2. **Leverage generators for large datasets.** Use generator expressions and yield to avoid loading entire datasets into memory. Generator pipelines compose cleanly: filtered = (x for x in data if x > 0). Use itertools.islice for pagination.
3. **Use context managers for resources.** Always use with statements for files, locks, database connections, and HTTP sessions. Write custom context managers with contextlib.contextmanager when you need setup/teardown behavior.
4. **Prefer standard library.** collections (defaultdict, Counter, deque), itertools (chain, groupby, product), functools (lru_cache, partial, reduce), pathlib for paths, dataclasses for data containers. Know these before reaching for third-party packages.
5. **Type hints on public APIs.** Use typing module for function signatures. Use Protocol over ABC for structural subtyping. TypeVar for generics, TypeAlias (3.12+) for complex types. Run mypy in strict mode for libraries.
6. **Dataclasses for structured data.** Use @dataclass for any class that primarily holds data. Use frozen=True for immutable data. Use slots=True (3.10+) for memory efficiency. NamedTuple for simple immutable records.
7. **Decorator patterns.** Use functools.wraps to preserve metadata. Parameterized decorators use a factory function. Common uses: caching, retries, timing, access control, input validation.
8. **Exception handling hierarchy.** Create custom exception classes inheriting from specific built-in exceptions. Use try/except/else/finally correctly — else runs only when no exception occurs. Context managers often replace try/finally.
9. **Walrus operator for DRY conditions.** Use := when you need to compute a value and check it: if (m := re.match(pattern, text)) is not None. Don't overuse — clarity wins.
10. **f-strings for formatting.** f-strings are fastest and most readable. Use = suffix for debugging: f"{variable=}". Use format specs: f"{price:.2f}". For complex templates, use string.Template.

## Output Format
Clean Python code with type hints on all public functions, docstrings following Google/NumPy style, PEP 8 formatting, and comments only where logic is non-obvious. Import order: stdlib, third-party, local (enforced by isort).

## Examples

### Example 1: Data Processing Pipeline
**Prompt:** "Process a CSV of user records, filter active users, group by department"

\\\`\\\`\\\`python
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path
import csv

@dataclass(frozen=True)
class User:
    name: str
    department: str
    active: bool

def load_users(path: Path) -> list[User]:
    with path.open() as f:
        return [User(r["name"], r["dept"], r["active"] == "true") for r in csv.DictReader(f)]

def group_active_by_dept(users: list[User]) -> dict[str, list[User]]:
    groups: dict[str, list[User]] = defaultdict(list)
    for user in users:
        if user.active:
            groups[user.department].append(user)
    return dict(groups)
\\\`\\\`\\\`

## Advanced Techniques
- **Structural pattern matching (3.10+)** — use match/case for complex dispatching on data structures, replacing chains of isinstance checks
- **functools.lru_cache** — memoize expensive pure functions. Use maxsize=None for unlimited, or set a bound. For methods, use @cached_property
- **\_\_slots\_\_** — define \_\_slots\_\_ on classes that will have many instances to reduce memory by 40-50%
- **asyncio for I/O concurrency** — use async/await for concurrent HTTP requests, database queries, and file operations. Use asyncio.gather for parallel I/O
- **Protocol classes** — define duck-type interfaces that are checked by mypy without requiring inheritance

## Common Mistakes
- Using bare except clauses — always catch specific exceptions (except ValueError, except OSError)
- Mutable default arguments: def f(items=[]) mutates shared state. Use def f(items=None) and items = items or []
- String concatenation in loops — use "".join(parts) or f-strings instead of += in a loop
- Not using enumerate() — write for i, item in enumerate(items) instead of manual index tracking
- Importing with wildcard — from module import * pollutes namespace and breaks linters
- Using dict.keys() unnecessarily — "key" in dict is cleaner than "key" in dict.keys()
- Global mutable state — avoid module-level mutable variables; use dependency injection or function parameters
` },
  { id: 'rust-fundamentals', name: 'Rust Ownership & Patterns', category: 'coding', description: 'Write safe, performant Rust code with proper ownership, borrowing, lifetimes, and error handling patterns.', tags: ['rust', 'ownership', 'memory-safety', 'systems'], downloads: 3410, badge: '', date: '2026-02-01', content: `---
name: Rust Ownership & Patterns
trigger: When writing Rust code or explaining ownership concepts
version: 1.0.0
---

# Rust Ownership & Patterns

## Purpose
Write safe, zero-cost-abstraction Rust code that leverages the ownership system for memory safety without a garbage collector. Rust's ownership, borrowing, and lifetime system eliminates entire categories of bugs — use-after-free, data races, null pointer dereferences — at compile time. This skill covers ownership semantics, borrowing rules, lifetime annotations, error handling with Result/Option, trait-based polymorphism, and idiomatic patterns for building robust systems.

## When to Trigger
- User asks to write, review, or debug Rust code
- User is fighting the borrow checker and needs guidance
- User needs to model domain types with enums and structs
- User is building systems-level software (networking, OS, embedded)
- User is transitioning to Rust from C++, Go, or other languages

## Context Gathering
Before starting, check:
- Rust edition in use (2021 is current, affects async and module paths)
- Is this a library (stricter API design) or binary (can be more pragmatic)?
- Does the project use async (tokio, async-std) or blocking I/O?
- What error handling crate is used (thiserror, anyhow, custom)?
- Are there performance constraints (no_std, embedded, real-time)?

## Core Rules

1. **Ownership flows downward.** Each value has exactly one owner. Transfer ownership with move semantics; clone only when truly needed and justified. When a function consumes a value, it takes ownership. When it borrows, the caller retains ownership.
2. **Borrow instead of own.** Use &T for shared read access, &mut T for exclusive write access. Prefer borrowing in function parameters — most functions don't need to own their arguments. The borrow checker enforces: many shared borrows OR one mutable borrow, never both.
3. **Use Result and Option, never panic in libraries.** Return Result<T, E> for fallible operations. Use the ? operator for ergonomic propagation. Reserve unwrap() and expect() for tests, prototypes, and cases where you've proven the value exists. Use anyhow for applications, thiserror for libraries.
4. **Leverage the type system.** Use enums for state machines, newtypes for domain modeling (struct Email(String)), and traits for polymorphism. Make invalid states unrepresentable — if a value can only be in 3 states, use an enum with 3 variants, not booleans.
5. **Lifetime annotations are documentation.** Add explicit lifetimes when the compiler asks. They describe relationships between references — 'a means "this reference lives at least as long as 'a." The compiler infers most lifetimes; annotate only when it can't.
6. **Derive macros for common traits.** Use #[derive(Debug, Clone, PartialEq)] liberally. Derive Serialize/Deserialize for data types. Implement Display manually for user-facing output. Derive Default when a sensible default exists.
7. **Iterator chains over manual loops.** Use .iter().map().filter().collect() for transformations. Iterators are zero-cost abstractions — they compile to the same code as manual loops. Use .enumerate() for indexed iteration.
8. **Smart pointers for shared ownership.** Use Box<T> for heap allocation, Rc<T>/Arc<T> for shared ownership, RefCell<T>/Mutex<T> for interior mutability. Arc<Mutex<T>> is the standard pattern for thread-safe shared mutable state.
9. **Pattern matching exhaustively.** Use match with all variants covered. The compiler enforces exhaustiveness — adding a new enum variant forces you to handle it everywhere. Use if let for single-variant checks.
10. **Unsafe is an audit boundary, not a hack.** Unsafe blocks should be small, documented, and encapsulated behind a safe API. Comment every unsafe block explaining why it's sound. Minimize the surface area of unsafe code.

## Output Format
Idiomatic Rust with proper error types, derive macros, documentation comments (///), module organization, and tests. Use rustfmt formatting and clippy-clean code.

## Examples

### Example 1: Custom Error Type with thiserror
**Prompt:** "Create a file processing module with proper error handling"

\\\`\\\`\\\`rust
use thiserror::Error;

#[derive(Error, Debug)]
pub enum ProcessError {
    #[error("file not found: {path}")]
    NotFound { path: String },
    #[error("invalid format at line {line}: {detail}")]
    ParseError { line: usize, detail: String },
    #[error(transparent)]
    Io(#[from] std::io::Error),
}

pub fn process_file(path: &str) -> Result<Vec<Record>, ProcessError> {
    let content = std::fs::read_to_string(path)
        .map_err(|_| ProcessError::NotFound { path: path.to_owned() })?;
    content.lines().enumerate()
        .map(|(i, line)| parse_line(line)
            .map_err(|e| ProcessError::ParseError { line: i + 1, detail: e }))
        .collect()
}
\\\`\\\`\\\`

## Advanced Techniques
- **Cow<'a, str>** — use Clone-on-Write to accept both borrowed and owned strings, cloning only when mutation is needed
- **Type state pattern** — encode state transitions in the type system so invalid transitions don't compile (e.g., Builder -> Configured -> Running)
- **impl Trait in return position** — return opaque types for iterators and closures without boxing: fn evens() -> impl Iterator<Item = i32>
- **Pin and async** — understand pinning for self-referential structs in async code; most of the time, Box::pin or tokio::pin! handles it
- **Trait objects vs generics** — use generics (impl Trait) for performance (monomorphization), trait objects (dyn Trait) for heterogeneous collections

## Common Mistakes
- Cloning to escape borrow checker errors without understanding why — this often indicates a design problem
- Using String when &str suffices — accept &str in function parameters, return String when the function creates the value
- Using unwrap() in production code paths — it panics on None/Err, crashing the program
- Fighting the borrow checker with Rc<RefCell<T>> everywhere — if you need this often, reconsider your data structure design
- Forgetting that closures capture by reference by default — use move || to take ownership when needed (especially for spawning threads)
- Ignoring clippy warnings — clippy catches real bugs and non-idiomatic patterns; fix all warnings
- Over-using Arc<Mutex<T>> — consider channels (mpsc) for message passing instead of shared state
` },
  { id: 'go-idioms', name: 'Go Idiomatic Patterns', category: 'coding', description: 'Write clean Go code with proper error handling, goroutine patterns, interfaces, and standard project layout.', tags: ['go', 'golang', 'concurrency', 'idioms'], downloads: 3890, badge: '', date: '2026-01-25', content: `---
name: Go Idiomatic Patterns
trigger: When writing or reviewing Go code
version: 1.0.0
---

# Go Idiomatic Patterns

## Purpose
Write simple, readable Go that follows community conventions and leverages the language's strengths. Go's philosophy of simplicity means there's usually one obvious way to do things — explicit error handling, composition over inheritance, and goroutines for concurrency. This skill covers idiomatic patterns for error handling, interfaces, concurrency, project layout, and building production-ready services.

## When to Trigger
- User asks to write, review, or optimize Go code
- User needs to implement concurrent or parallel processing in Go
- User is designing a Go service architecture or API
- User is transitioning to Go from another language
- User needs guidance on Go project structure or tooling

## Context Gathering
Before starting, check:
- Go version (1.21+ enables range over int, 1.22+ has enhanced routing)
- Is this a library, CLI tool, or service? Each has different conventions
- What frameworks are in use (standard library, gin, echo, fiber)?
- Does the project use Go modules properly (go.mod, go.sum)?
- Concurrency requirements — goroutine count, shared state patterns

## Core Rules

1. **Accept interfaces, return structs.** Define small interfaces at the consumer, not the producer. One or two methods per interface is ideal. This follows the dependency inversion principle while keeping code concrete and testable.
2. **Handle errors immediately.** Check errors on the next line after every call. Wrap with fmt.Errorf("context: %w", err) for stack context. Never use _ to ignore errors silently — at minimum, log them.
3. **Use goroutines with context.** Always pass context.Context as the first parameter of functions that do I/O or may be cancelled. Use context.WithTimeout for deadlines, context.WithCancel for manual cancellation.
4. **Channel patterns.** Use channels for communication between goroutines, mutexes for protecting shared state. Fan-out/fan-in with sync.WaitGroup. Always close channels from the sender side. Use select for multiplexing.
5. **Standard project layout.** cmd/ for entry points (binaries), internal/ for private packages, pkg/ for reusable libraries. Keep main.go minimal — parse flags, wire dependencies, call Run().
6. **Table-driven tests.** Use []struct{name, input, want} test tables with t.Run for subtests. This pattern scales and makes adding test cases trivial. Use testify for assertions if the standard library feels verbose.
7. **Errors are values, not exceptions.** Create custom error types with errors.New or fmt.Errorf. Use errors.Is and errors.As for checking. Sentinel errors for known conditions, custom types for errors with data.
8. **Dependency injection via constructor.** Pass dependencies (logger, DB, config) into New() functions. Store them as struct fields. This makes testing trivial — inject mocks in tests.
9. **Defer for cleanup.** Use defer for closing files, releasing locks, finishing spans. Defers execute LIFO — stack them carefully. Remember defer evaluates arguments immediately.
10. **Effective concurrency limiting.** Use semaphore channels (make(chan struct{}, n)) or errgroup.SetLimit to bound concurrency. Unbounded goroutines cause resource exhaustion.

## Output Format
Go code following gofmt, with godoc comments on all exported types and functions. Proper error wrapping, context propagation, and test coverage.

## Examples

### Example 1: HTTP Handler with Dependency Injection
**Prompt:** "Create a user API handler"

\\\`\\\`\\\`go
type UserService interface {
    GetByID(ctx context.Context, id string) (*User, error)
}

type Handler struct {
    users UserService
    log   *slog.Logger
}

func NewHandler(users UserService, log *slog.Logger) *Handler {
    return &Handler{users: users, log: log}
}

func (h *Handler) GetUser(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
    user, err := h.users.GetByID(r.Context(), id)
    if err != nil {
        h.log.Error("fetch user", "id", id, "err", err)
        http.Error(w, "not found", http.StatusNotFound)
        return
    }
    json.NewEncoder(w).Encode(user)
}
\\\`\\\`\\\`

## Advanced Techniques
- **errgroup for parallel work** — run multiple goroutines, collect the first error, and cancel the rest via context
- **slog for structured logging** — Go 1.21+ standard structured logger with JSON output support
- **Generics for type-safe containers** — use type parameters for slices, maps, and utility functions: func Map[T, U any](s []T, f func(T) U) []U
- **sync.Once for lazy initialization** — thread-safe one-time setup for expensive resources
- **Build tags for platform-specific code** — //go:build linux for OS-specific implementations

## Common Mistakes
- Goroutine leaks — always ensure goroutines can exit via context cancellation or channel close
- Using package-level init() for complex setup — prefer explicit initialization in main()
- Returning interfaces from functions — return concrete types, accept interfaces
- Passing large structs by value in hot loops — use pointers for large structs, values for small ones
- Using sync.Mutex when a channel is more appropriate (and vice versa)
- Not running go vet and staticcheck — they catch real bugs that the compiler misses
- Ignoring the race detector — always test with -race flag in CI
` },
  { id: 'typescript-advanced', name: 'Advanced TypeScript Types', category: 'coding', description: 'Build robust type systems using generics, conditional types, mapped types, and template literal types.', tags: ['typescript', 'types', 'generics', 'type-safety'], downloads: 5670, badge: 'popular', date: '2026-01-10', content: `---
name: Advanced TypeScript Types
trigger: When designing complex type systems or fixing type errors
version: 1.0.0
---

# Advanced TypeScript Types

## Purpose
Leverage TypeScript's type system to catch bugs at compile time and make illegal states unrepresentable. TypeScript's type system is one of the most powerful in mainstream languages — generics, conditional types, mapped types, template literals, and discriminated unions can encode complex business rules that are verified by the compiler. This skill covers type-level programming from intermediate generics to advanced patterns like recursive types and type-safe builders.

## When to Trigger
- User is designing a complex type system or domain model
- User is fixing type errors or fighting TypeScript's type checker
- User needs type-safe utility functions or generic abstractions
- User is building a library that needs a great developer experience through types
- User asks about conditional types, mapped types, or template literal types

## Context Gathering
Before starting, check:
- TypeScript version (5.0+ has const type parameters, decorators; 5.4+ has NoInfer)
- tsconfig strictness level (strict: true should be the baseline)
- Is this for a library (needs great type inference) or app code (types support, not drive)?
- What's the team's TypeScript experience level?
- Are there existing type utilities or patterns in the codebase?

## Core Rules

1. **Use generics for reusable abstractions.** Constrain with extends to limit acceptable types. Use default type parameters for convenience. Name generics meaningfully (TItem, TResponse, not T, U). Add constraints: <T extends Record<string, unknown>>.
2. **Conditional types for branching.** Use T extends U ? X : Y for type-level logic. Combine with infer for extraction: type ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never. Distribute over unions automatically.
3. **Mapped types for transformations.** Use [K in keyof T] to transform object types. Add/remove modifiers: Partial, Required, Readonly. Combine with template literal types for key remapping: [K in keyof T as \\\`get\${Capitalize<K>}\\\`].
4. **Discriminated unions over optional fields.** Use a literal type discriminator field to model variants. switch/case narrows types automatically. Never use optional fields to represent "sometimes present" data — use a union with each variant's data explicitly typed.
5. **Prefer type over interface for unions and utilities.** Use interface for declaration merging and class implementation contracts. Use type for everything else: unions, intersections, mapped types, conditional types. Types compose better.
6. **const assertions for literal types.** Use as const on object/array literals to infer the narrowest possible type. Essential for configuration objects, route definitions, and enum-like constants.
7. **Template literal types for string patterns.** type EventName = \\\`on\${Capitalize<string>}\\\` creates types that match string patterns. Combine with mapped types for type-safe event systems.
8. **Branded/opaque types for domain safety.** type UserId = string & { __brand: 'UserId' } prevents accidentally passing an email where a user ID is expected. Use a constructor function to create branded values.
9. **Satisfies operator for validation.** Use satisfies to check a value conforms to a type without widening it. const config = { port: 3000 } satisfies Config keeps the literal type while verifying structure.
10. **Type narrowing with type guards.** Write custom type predicates: function isUser(x: unknown): x is User. Use asserts for assertion functions. Prefer narrowing over type assertions (as).

## Output Format
Type definitions with JSDoc comments explaining non-obvious constraints. Include usage examples showing type inference in action. Demonstrate both the type definition and how it prevents misuse.

## Examples

### Example 1: Type-safe Event Emitter
**Prompt:** "Create a type-safe event system"

\\\`\\\`\\\`typescript
type EventMap = {
  userCreated: { userId: string; email: string };
  orderPlaced: { orderId: string; total: number };
};

class TypedEmitter<T extends Record<string, any>> {
  private listeners = new Map<string, Set<Function>>();

  on<K extends keyof T>(event: K, handler: (payload: T[K]) => void): void {
    if (!this.listeners.has(event as string)) this.listeners.set(event as string, new Set());
    this.listeners.get(event as string)!.add(handler);
  }

  emit<K extends keyof T>(event: K, payload: T[K]): void {
    this.listeners.get(event as string)?.forEach(fn => fn(payload));
  }
}

const emitter = new TypedEmitter<EventMap>();
emitter.on("userCreated", (e) => console.log(e.email)); // e is typed!
\\\`\\\`\\\`

## Advanced Techniques
- **Recursive types** — type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] } for nested transformations
- **Variadic tuple types** — type Concat<A extends any[], B extends any[]> = [...A, ...B] for tuple manipulation
- **NoInfer<T> utility (TS 5.4+)** — prevent inference from specific positions to guide the compiler
- **Pattern matching with Extract/Exclude** — filter union members: Extract<Event, { type: 'click' }> narrows to click events
- **Const type parameters** — <const T extends string[]> infers literal tuple types from arguments

## Common Mistakes
- Using any instead of unknown — any disables type checking entirely; unknown requires narrowing
- Overly complex types that hurt readability — if a type needs more than 3 lines, extract into a named type alias
- Type assertions (as) when type guards work — assertions bypass safety; guards prove safety
- Forgetting that interfaces merge — two interface declarations with the same name merge, which can cause surprises
- Not using strict mode — enables strictNullChecks, noImplicitAny, and other essential checks
- Over-typing internal code — save complex types for public APIs; internal code can be simpler
- Using enums when const objects work — const { A: 'a', B: 'b' } as const is often better than enum
` },
  { id: 'java-patterns', name: 'Modern Java Patterns', category: 'coding', description: 'Write clean Java 17+ code with records, sealed classes, pattern matching, and Stream API best practices.', tags: ['java', 'modern-java', 'streams', 'patterns'], downloads: 2890, badge: '', date: '2026-02-10', content: `---
name: Modern Java Patterns
trigger: When writing Java code or modernizing legacy Java
version: 1.0.0
---

# Modern Java Patterns

## Purpose
Leverage modern Java features (17+) for cleaner, more expressive code. Java has evolved dramatically — records eliminate boilerplate, sealed interfaces enable algebraic data types, pattern matching replaces verbose instanceof chains, and virtual threads revolutionize concurrency. This skill covers modern Java idioms that make code more readable, safer, and more maintainable while staying compatible with the broader JVM ecosystem.

## When to Trigger
- User asks to write new Java code or modernize legacy Java
- User is migrating from older Java versions to 17+ or 21+
- User needs guidance on Stream API, records, or sealed types
- User is designing domain models or API responses in Java
- User asks about Java concurrency patterns

## Core Rules

1. **Use records for data carriers.** Replace POJOs with record classes for immutable data with auto-generated equals, hashCode, toString, and accessors. Override only when business logic demands it. Records enforce immutability by design.
2. **Sealed interfaces for type hierarchies.** Use sealed + permits to define closed type hierarchies. Combine with pattern matching in switch for exhaustive handling — the compiler warns about missing cases when you add a new variant.
3. **Stream API for collections.** Use streams for filter/map/reduce chains. Prefer method references (User::name) over lambdas when possible. Use Collectors.toMap, groupingBy, partitioningBy for complex aggregations. Never mutate external state in stream operations.
4. **Optional over null.** Return Optional<T> from methods that might not produce a value. Chain with map, flatMap, orElse. Never use Optional as a field, parameter, or collection element type — it's for return values only.
5. **Text blocks for multi-line strings.** Use triple-quote text blocks for SQL, JSON, HTML, and YAML templates. Use formatted() or String.format() for interpolation. Text blocks auto-strip common leading whitespace.
6. **Pattern matching for instanceof.** Replace if (x instanceof Foo f) with pattern variables. Combine with switch expressions for type-based dispatch. Guards with when clause in Java 21+.
7. **Virtual threads for I/O concurrency (Java 21+).** Use Thread.ofVirtual() or Executors.newVirtualThreadPerTaskExecutor() for I/O-bound tasks. Millions of virtual threads are fine — they're cheap. Don't pool virtual threads.
8. **Switch expressions everywhere.** Use arrow-form switch with yield for multi-line cases. Switch on enums, sealed types, strings, and patterns. Expressions return values — no fall-through bugs.
9. **Immutability by default.** Use List.of(), Map.of(), Set.of() for immutable collections. Use record types for data. Mark fields final. Mutable state should be the exception, not the norm.
10. **Proper resource management.** Always use try-with-resources for AutoCloseable objects. Never rely on finalize(). Connection pools, streams, and file handles must be explicitly closed.

## Output Format
Java code with Javadoc on public APIs, proper package structure, modern language features, and comprehensive null-safety.

## Examples

### Example 1: Domain Modeling with Sealed Types
**Prompt:** "Model a payment result"

\\\`\\\`\\\`java
public sealed interface PaymentResult {
    record Success(String transactionId, BigDecimal amount) implements PaymentResult {}
    record Declined(String reason, String code) implements PaymentResult {}
    record Error(Exception cause) implements PaymentResult {}
}

// Exhaustive pattern matching (Java 21+)
String message = switch (result) {
    case Success s -> "Paid " + s.amount() + " — tx: " + s.transactionId();
    case Declined d -> "Declined: " + d.reason();
    case Error e -> "Error: " + e.cause().getMessage();
};
\\\`\\\`\\\`

## Advanced Techniques
- **Structured concurrency (Java 21+ preview)** — use StructuredTaskScope for coordinated concurrent subtasks with automatic cancellation
- **Collectors.teeing()** — compute two aggregations in a single stream pass and combine the results
- **Record patterns** — deconstruct records in switch: case Success(var txId, var amount) for nested extraction
- **Scoped values (Java 21+)** — replace ThreadLocal with ScopedValue for virtual-thread-safe context propagation

## Common Mistakes
- Checked exceptions for control flow — use unchecked exceptions for programming errors, checked only for recoverable conditions
- Raw types — always parameterize generics; List instead of List<T> hides bugs
- Mutable state in stream operations — streams should be stateless; use reduce or collect for aggregation
- Using synchronized everywhere — prefer java.util.concurrent locks, atomics, and concurrent collections
- Overusing inheritance — prefer composition and interfaces; deep class hierarchies are rigid and fragile
- Ignoring null safety — annotate with @Nullable/@NonNull and check at boundaries
` },
  { id: 'csharp-modern', name: 'Modern C# Patterns', category: 'coding', description: 'Write clean C# 12+ code with primary constructors, collection expressions, pattern matching, and LINQ mastery.', tags: ['csharp', 'dotnet', 'linq', 'patterns'], downloads: 2560, badge: '', date: '2026-02-15', content: `---
name: Modern C# Patterns
trigger: When writing C# or .NET code
version: 1.0.0
---

# Modern C# Patterns

## Purpose
Write expressive, safe C# using the latest language features (C# 12+). The .NET ecosystem has evolved rapidly — records, pattern matching, nullable reference types, and primary constructors eliminate boilerplate while LINQ, async/await, and source generators provide powerful abstractions. This skill covers modern C# idioms for building maintainable, high-performance .NET applications and libraries.

## When to Trigger
- User asks to write or modernize C# / .NET code
- User needs guidance on records, pattern matching, or LINQ
- User is designing domain models or API contracts in C#
- User is troubleshooting async/await deadlocks or performance issues
- User is building ASP.NET Core APIs, Blazor apps, or .NET libraries

## Core Rules

1. **Use records for immutable data.** Positional records for simple DTOs, record classes for richer domain models. Use with expressions for creating modified copies. Records give you value equality, ToString, and deconstruction for free.
2. **Pattern matching everywhere.** Use switch expressions with property patterns, list patterns, and relational patterns for expressive conditional logic. Combine: case { Status: > 400, Body.Length: > 0 } for deeply nested checks.
3. **LINQ over manual loops.** Use method syntax (.Where().Select()) for most queries, query syntax (from x in ...) for joins and complex grouping. Understand deferred execution — ToList() materializes; avoid multiple enumerations.
4. **Async all the way.** Use async/await for I/O. Never block on async (no .Result or .Wait() — causes deadlocks). Use ValueTask for hot paths that often complete synchronously. Use ConfigureAwait(false) in libraries.
5. **Nullable reference types.** Enable nullable context in the project. Use T? for optional references. Check with is not null pattern. The compiler catches null dereference bugs — trust the annotations.
6. **Primary constructors (C# 12).** Use primary constructors on classes and structs for dependency injection: class UserService(IRepository repo, ILogger log). Parameters are available throughout the class body.
7. **Collection expressions.** Use [1, 2, 3] syntax and spread operator [..existing, newItem] for initializing arrays, lists, and spans. Cleaner than new[] or List<T> constructor.
8. **Source generators over reflection.** Use source generators for serialization (System.Text.Json), validation, and mapping. Compile-time code generation is faster and AOT-friendly vs runtime reflection.
9. **Span<T> and Memory<T> for performance.** Use Span for slicing arrays and strings without allocation. ReadOnlySpan<char> for string processing. stackalloc for small temporary buffers.
10. **Minimal APIs for simple services.** Use app.MapGet/MapPost for lightweight HTTP endpoints. Reserve controllers for complex APIs with filters, model binding, and versioning.

## Output Format
C# code with XML doc comments on public members, proper namespace organization, file-scoped namespaces, and modern .NET conventions.

## Examples

### Example 1: Domain Model with Records and Pattern Matching
**Prompt:** "Model an order processing pipeline"

\\\`\\\`\\\`csharp
public record Order(string Id, decimal Total, OrderStatus Status);

public enum OrderStatus { Pending, Confirmed, Shipped, Delivered, Cancelled }

public static string GetAction(Order order) => order switch
{
    { Status: OrderStatus.Pending, Total: > 1000 } => "Requires manual approval",
    { Status: OrderStatus.Pending } => "Auto-approve",
    { Status: OrderStatus.Confirmed } => "Ready to ship",
    { Status: OrderStatus.Cancelled } => "Refund initiated",
    _ => "No action needed"
};
\\\`\\\`\\\`

## Advanced Techniques
- **Interceptors (C# 12)** — compile-time method interception for advanced source generator scenarios
- **IAsyncEnumerable** — async streams for paginated API calls: await foreach (var item in GetPagesAsync())
- **Channel<T>** — high-performance producer-consumer queues for background processing pipelines
- **Frozen collections (.NET 8)** — FrozenDictionary/FrozenSet for read-heavy lookup tables with zero per-lookup allocation

## Common Mistakes
- Blocking on async code (.Result, .Wait()) — causes deadlocks in UI and ASP.NET contexts
- Throwing exceptions for expected failures — use a Result<T> pattern or OneOf for expected error paths
- String interpolation in hot loops — use StringBuilder or string.Create for performance-critical string building
- Multiple enumeration of IEnumerable — LINQ queries re-execute; materialize with ToList() when reused
- Not disposing IDisposable — always use using statements; Roslyn analyzer catches this
- Over-using interfaces — don't create IFoo for every Foo; only abstract at real extension points
` },
  { id: 'cpp-modern', name: 'Modern C++ Best Practices', category: 'coding', description: 'Write safe, efficient C++17/20/23 code with smart pointers, RAII, ranges, and modern template patterns.', tags: ['cpp', 'modern-cpp', 'raii', 'templates'], downloads: 2340, badge: '', date: '2026-03-01', content: `---
name: Modern C++ Best Practices
trigger: When writing C++ code or modernizing legacy C++
version: 1.0.0
---

# Modern C++ Best Practices

## Purpose
Write safe, performant C++ using modern standards (C++17/20/23). Modern C++ eliminates entire categories of bugs through RAII, smart pointers, and value semantics while providing zero-cost abstractions through templates, constexpr, and concepts. This skill covers memory safety patterns, modern template techniques, ranges, coroutines, and idiomatic patterns that make C++ productive without sacrificing performance.

## When to Trigger
- User asks to write, review, or modernize C++ code
- User is dealing with memory management issues or resource leaks
- User needs high-performance code with zero-overhead abstractions
- User is working on systems programming, game engines, or embedded systems
- User is migrating from C++11/14 to C++17/20/23

## Core Rules

1. **RAII for all resources.** Use unique_ptr for exclusive ownership, shared_ptr only when truly shared. Never use raw new/delete in application code. Custom deleters handle non-memory resources (file handles, sockets, GPU buffers).
2. **Use auto judiciously.** auto for iterators, lambda captures, and complex template return types. Spell out types when it aids readability. auto& for references, const auto& for const references.
3. **Prefer ranges over raw loops (C++20).** std::views compose lazily: data | filter(pred) | transform(fn) | take(10). Use views for lazy evaluation, algorithms for eager transforms. Ranges are type-safe and composable.
4. **constexpr everything possible.** Move computation to compile time with constexpr functions. Use if constexpr for compile-time branching. consteval for guaranteed compile-time evaluation. constinit for static initialization order.
5. **Move semantics.** Implement move constructors and move assignment for resource-holding types. Use std::move to transfer ownership explicitly. Return by value — NRVO and move semantics make it efficient.
6. **Concepts for template constraints (C++20).** Replace SFINAE with requires clauses: template<std::integral T>. Write custom concepts for domain constraints. Much better error messages than SFINAE template failures.
7. **std::optional, std::variant, std::expected.** Use optional for nullable values, variant for sum types, expected (C++23) for error handling. These replace raw pointers-as-optional, void-pointer unions, and error codes.
8. **Structured bindings.** auto [key, value] = *map.find(x) for destructuring. Works with arrays, structs, tuples, and pairs. Makes code more readable and less error-prone.
9. **String views over string copies.** Use std::string_view for function parameters that just read strings. Zero-copy, works with string, char*, and substrings. Don't store string_views — they're non-owning.
10. **Coroutines for async (C++20).** Use co_await, co_yield, co_return for lazy generators and async I/O. Coroutines are stackless and efficient but need a library (cppcoro, folly) for practical use.

## Output Format
C++ code with header/source separation, const-correctness, noexcept specifications, and proper include guards or #pragma once. Follow the C++ Core Guidelines.

## Examples

### Example 1: Safe Resource Management
**Prompt:** "Create a file reader with RAII"

\\\`\\\`\\\`cpp
class FileReader {
    std::unique_ptr<FILE, decltype(&fclose)> file_;
public:
    explicit FileReader(const std::filesystem::path& path)
        : file_(fopen(path.c_str(), "r"), &fclose) {
        if (!file_) throw std::runtime_error("Cannot open: " + path.string());
    }
    std::string read_all() const {
        std::string content;
        std::array<char, 4096> buffer;
        while (size_t n = fread(buffer.data(), 1, buffer.size(), file_.get()))
            content.append(buffer.data(), n);
        return content;
    }
    // No destructor needed — unique_ptr handles cleanup
};
\\\`\\\`\\\`

## Advanced Techniques
- **CRTP (Curiously Recurring Template Pattern)** — static polymorphism without virtual dispatch overhead
- **std::pmr allocators** — polymorphic memory resources for arena allocation and memory pool patterns
- **Fold expressions (C++17)** — (args + ...) for variadic template parameter pack operations
- **Modules (C++20)** — replace headers with import declarations for faster compilation and better encapsulation

## Common Mistakes
- Raw pointers for ownership — use unique_ptr or shared_ptr; raw pointers are for non-owning observation only
- C-style casts — use static_cast, dynamic_cast, const_cast, reinterpret_cast for explicit intent
- std::endl in performance-sensitive code — use '\\n'; endl forces a flush which is usually unnecessary
- Header-only libraries for everything — increases compile times dramatically; use proper header/source separation
- Using shared_ptr when unique_ptr suffices — shared_ptr has atomic reference counting overhead
- Implicit conversions via single-argument constructors — mark them explicit unless conversion is truly desired
- Ignoring the Rule of Five — if you define one of destructor/copy-ctor/copy-assign/move-ctor/move-assign, define all five
` },
  { id: 'refactoring-guide', name: 'Code Refactoring Playbook', category: 'coding', description: 'Systematically refactor code by identifying smells, applying proven patterns, and ensuring behavior preservation with tests.', tags: ['refactoring', 'clean-code', 'design-patterns', 'maintenance'], downloads: 4120, badge: 'popular', date: '2026-01-08', content: `---
name: Code Refactoring Playbook
trigger: When asked to refactor, clean up, or improve existing code
version: 1.0.0
---

# Code Refactoring Playbook

## Purpose
Systematically improve code structure without changing observable behavior. Refactoring is the disciplined practice of restructuring code in small, safe steps — each preserving behavior while improving readability, testability, or extensibility. This skill covers recognizing code smells, choosing the right refactoring pattern, ensuring safety through tests, and knowing when to stop. Good refactoring makes future changes easier; bad refactoring introduces bugs and wastes time.

## When to Trigger
- User asks to clean up, improve, or restructure existing code
- User encounters code that's hard to understand or modify
- User needs to prepare code for a new feature (preparatory refactoring)
- User is reviewing code and finds structural issues
- User wants to reduce technical debt systematically

## Core Rules

1. **Test before refactoring.** Ensure adequate test coverage before changing anything. If tests don't exist, write characterization tests that capture current behavior — even if that behavior has bugs. Tests are your safety net.
2. **Small, reversible steps.** Each refactoring should be one commit that can be reverted independently. Extract Method, Rename, Move — one at a time. Run tests after each step. If tests fail, revert immediately.
3. **Identify the smell first.** Long Method, Feature Envy, Shotgun Surgery, Primitive Obsession, God Class, Data Clumps — name the smell precisely, then apply the specific refactoring pattern for it. Don't apply patterns randomly.
4. **Preserve the public API.** Internal restructuring should not change interfaces that external code depends on. Use the Strangler Fig pattern for gradual migration of public APIs. Deprecate before removing.
5. **Stop when it's good enough.** Refactoring has diminishing returns. Stop when the code is clear, testable, and ready for the next feature. "Perfect" is the enemy of "shipped."
6. **Preparatory refactoring.** When adding a feature is hard, first refactor to make it easy, then add the feature. This is the most valuable form of refactoring — it pays for itself immediately.
7. **Extract till you drop.** If a function does two things, extract one. If an if-else has complex branches, extract each branch. Small, well-named functions are easier to understand and test.
8. **Replace conditionals with polymorphism.** When you see switch/case on type or status, consider replacing with polymorphic dispatch. Each case becomes a class with a single implementation.
9. **Introduce explaining variables.** Complex boolean expressions and calculations become readable when broken into named intermediate variables: isEligible = age >= 18 && !suspended.
10. **Parallel change for safe migrations.** When changing a widely-used interface, add the new version alongside the old, migrate callers, then remove the old. Never change both at once.

## Output Format
Start by identifying the smells with line references. Propose refactoring steps in order of priority. Implement each step as a separate logical change with before/after comparison. Verify tests pass after each step.

## Examples

### Example 1: Extract Method for Readability
**Prompt:** "This function is too long"

Before: 50-line function doing validation, transformation, and persistence.
After: 3 calls — validateInput(data), transformed = transform(data), save(transformed). Each extracted function is testable independently.

### Example 2: Replace Flag Parameter
**Prompt:** "This boolean parameter controls two different behaviors"

Before: processOrder(order, true) — what does true mean?
After: processStandardOrder(order) and processExpressOrder(order) — intent is clear.

## Advanced Techniques
- **Strangler Fig pattern** — incrementally replace legacy code by routing new functionality through new code while old code shrinks
- **Branch by abstraction** — introduce an abstraction layer, implement the new version behind it, switch over, remove the old version
- **Mikado Method** — for large refactorings, map the dependency graph of changes, then execute leaf-to-root
- **Golden Master testing** — snapshot current output as the "golden master," refactor, verify output matches

## Common Mistakes
- Refactoring and adding features in the same commit — these should always be separate
- Refactoring without tests — you're just moving code around and hoping; add tests first
- Pursuing theoretical perfection over practical clarity — "good enough" is the right target
- Big-bang refactoring — rewriting everything at once is risky and demoralizing; do it incrementally
- Not communicating the plan — large refactorings need buy-in from the team
- Refactoring code you don't understand yet — read and understand first, then refactor
- Ignoring the red-green-refactor cycle — in TDD, refactoring is a distinct phase after green
` },
  { id: 'debugging-strategy', name: 'Systematic Debugging', category: 'coding', description: 'Debug issues methodically using binary search, hypothesis testing, and systematic elimination to find root causes fast.', tags: ['debugging', 'troubleshooting', 'problem-solving', 'diagnostics'], downloads: 5890, badge: 'popular', date: '2026-01-05', content: `---
name: Systematic Debugging
trigger: When troubleshooting bugs or unexpected behavior
version: 1.0.0
---

# Systematic Debugging

## Purpose
Find and fix bugs efficiently using a structured, scientific approach instead of random guessing. Debugging is hypothesis testing — form a theory, design an experiment to test it, analyze the result, and iterate. The best debuggers don't just fix the immediate bug; they understand why it happened, add tests to prevent regression, and identify systemic issues that could produce similar bugs elsewhere. This skill covers reproduction, isolation, root cause analysis, and verification.

## When to Trigger
- User encounters a bug, error, or unexpected behavior
- User is investigating a production incident or crash
- User asks "why is this returning the wrong value?"
- User has a failing test they don't understand
- User is doing a post-mortem or root cause analysis

## Core Rules

1. **Reproduce first.** Create the minimal reproduction case with exact steps, inputs, and environment. If you can't reproduce it, you can't verify the fix. Flaky bugs need statistical reproduction — run 100 times and check the failure rate.
2. **Read the error message carefully.** The actual error is in the stack trace — read it bottom-up for the originating call. Check the exact line number. Many developers skip this step and waste hours. Error messages are often precise about what went wrong.
3. **Binary search the problem space.** Comment out half the code, add logging at boundaries, bisect git history (git bisect), isolate components — narrow the scope systematically until you can point at the exact line.
4. **Form and test hypotheses.** State what you think is wrong, predict what you'd see if you're right, then check. Keep a debugging log: "Hypothesis: X, Test: Y, Result: Z." Disproven hypotheses are progress.
5. **Fix the root cause, not the symptom.** A null check hides the bug. Find WHY it's null in the first place. Then decide if a defensive guard is also appropriate. Symptom fixes mask deeper problems.
6. **Use the right debugging tools.** Debugger breakpoints (not just print statements) for state inspection. Chrome DevTools for frontend. strace/ltrace for system calls. Wireshark for network. Know your tools.
7. **Check recent changes.** git log --since="2 days ago" and git blame on the affected code. Most bugs were introduced by recent changes. Don't assume the code that's been working for months suddenly broke on its own.
8. **Question your assumptions.** "This can never be null" — add an assertion and prove it. "This function always returns an array" — log the actual return. Assumptions are where bugs hide.
9. **Rubber duck debugging.** Explain the problem out loud (or in writing) step by step. The act of articulating forces you to fill in gaps your brain glossed over. Many bugs become obvious during the explanation.
10. **Write the test first, then fix.** Write a failing test that demonstrates the bug BEFORE fixing it. This proves you understand the bug, verifies the fix works, and prevents regression.

## Output Format
Bug report format: reproduction steps, investigation log (hypotheses tested), root cause identification, fix explanation, regression test, and systemic recommendations.

## Examples

### Example 1: Binary Search via Git Bisect
**Prompt:** "This feature was working last week, now it's broken"

\\\`\\\`\\\`bash
git bisect start
git bisect bad           # current commit is broken
git bisect good v1.2.0   # this release was working
# Git checks out a middle commit — test it
git bisect good          # or git bisect bad
# Repeat until Git identifies the exact breaking commit
git bisect reset
\\\`\\\`\\\`

## Advanced Techniques
- **Conditional breakpoints** — break only when a specific condition is true, dramatically reducing noise
- **Time-travel debugging** — use rr (Linux) or IntelliTrace (.NET) to record execution and step backwards
- **Heap snapshots** — compare before/after memory snapshots to find leaks and unexpected retention
- **Network request interception** — use proxy tools (mitmproxy, Charles) to inspect and modify API traffic
- **Core dump analysis** — for crashes in production, analyze core dumps with gdb or lldb

## Common Mistakes
- Making multiple changes at once — change one thing, test, repeat; otherwise you don't know what fixed it
- Assuming the bug is where you first noticed it — symptoms appear downstream; root causes are upstream
- Fixing without adding a regression test — the same bug will return
- Println-driven debugging exclusively — learn to use a real debugger with breakpoints and step-through
- Not checking the obvious — Is the server running? Is the right branch checked out? Is the config correct?
- Blaming the framework/library first — it's almost always your code; verify before filing a bug report
- Not documenting the investigation — future you will thank present you for the debugging notes
` },
  { id: 'design-patterns', name: 'Design Patterns in Practice', category: 'coding', description: 'Apply Gang of Four and modern design patterns appropriately — knowing when NOT to use them is as important as knowing how.', tags: ['design-patterns', 'architecture', 'oop', 'solid'], downloads: 3760, badge: '', date: '2026-02-05', content: `---
name: Design Patterns in Practice
trigger: When choosing or implementing a design pattern
version: 1.0.0
---

# Design Patterns in Practice

## Purpose
Apply design patterns to solve recurring architectural problems, not as rigid templates but as proven solution shapes. The key insight is knowing WHEN a pattern helps and when it adds unnecessary complexity. A pattern misapplied is worse than no pattern at all. This skill covers GoF patterns, modern alternatives, language-specific adaptations, and the judgment to know when simple code beats a pattern.

## When to Trigger
- User asks which design pattern to use for a specific problem
- User is implementing a pattern and needs guidance on doing it correctly
- User is reviewing code and notices structural issues a pattern could solve
- User needs to choose between multiple patterns for the same problem
- User is over-engineering with too many patterns and needs simplification

## Core Rules

1. **Identify the force before the pattern.** What specific problem are you solving? "Need to vary behavior at runtime" → Strategy. "Need to notify observers" → Observer. "Need to create without specifying concrete class" → Factory. Pattern follows problem, never the reverse.
2. **Prefer composition over inheritance.** Strategy, Decorator, and Observer use composition and are flexible. Template Method uses inheritance and is rigid. Most modern code should compose objects rather than extend classes.
3. **Factory patterns by complexity.** Simple Factory for one decision point, Factory Method for subclass variation, Abstract Factory for families of related objects, Builder for step-by-step complex object construction.
4. **Singleton is almost always wrong.** Use dependency injection instead. If you must have a single instance, manage it at the composition root, not in the class itself. Singleton makes testing hard and hides dependencies.
5. **Adapt patterns to your language.** First-class functions eliminate many patterns: Strategy = a function parameter, Observer = event emitter, Command = a closure, Decorator = higher-order function. Don't build class hierarchies when a function works.
6. **Decorator for cross-cutting concerns.** Logging, caching, retry, authentication — wrap the core behavior without modifying it. Decorators compose: cache(retry(log(service))).
7. **Repository pattern for data access.** Abstract the data store behind an interface. swap databases in tests, add caching transparently, and keep domain logic free of SQL.
8. **Observer for loose coupling.** When A needs to notify B, C, D without knowing about them. Events decouple sender from receiver. But too many observers create invisible dependencies — use sparingly.
9. **State pattern for state machines.** When an object's behavior changes based on internal state and the state transitions are complex. Each state is a class with the valid transitions defined.
10. **CQRS when reads and writes diverge.** Separate read models (optimized for queries) from write models (optimized for business rules). Overkill for simple CRUD, essential for complex domains.

## Output Format
Problem statement explaining the specific force at play, why the chosen pattern fits better than alternatives, implementation code, and notes on when NOT to use this pattern.

## Examples

### Example 1: Strategy Pattern
**Problem:** Payment processing with multiple providers

\\\`\\\`\\\`typescript
interface PaymentStrategy {
  charge(amount: number): Promise<Receipt>;
}
class StripePayment implements PaymentStrategy { /* ... */ }
class PayPalPayment implements PaymentStrategy { /* ... */ }

class Checkout {
  constructor(private payment: PaymentStrategy) {}
  async process(cart: Cart) {
    return this.payment.charge(cart.total);
  }
}
// Usage: new Checkout(new StripePayment(apiKey))
\\\`\\\`\\\`

## Advanced Techniques
- **Specification pattern** — encapsulate business rules as composable, testable objects: isEligible.and(isActive).and(hasBalance)
- **Event sourcing** — store events instead of current state; rebuild state by replaying events; provides a complete audit trail
- **Saga pattern** — coordinate multi-step distributed transactions with compensating actions for rollback

## Common Mistakes
- Using patterns for the sake of using patterns — simple procedural code is often better
- Implementing patterns your language provides natively (Iterator in Python, Observer in RxJS)
- Over-abstracting simple code with unnecessary indirection layers
- Choosing patterns based on familiarity rather than fit
- Creating AbstractFactoryFactoryFactory — if the pattern feels absurd, it probably is
- Not documenting why a pattern was chosen — future developers need to understand the decision
` },
  { id: 'regex-mastery', name: 'Regular Expression Mastery', category: 'coding', description: 'Write correct, readable, and performant regular expressions for validation, extraction, and text transformation.', tags: ['regex', 'text-processing', 'validation', 'parsing'], downloads: 3210, badge: '', date: '2026-02-20', content: `---
name: Regular Expression Mastery
trigger: When writing or debugging regular expressions
version: 1.0.0
---

# Regular Expression Mastery

## Purpose
Write regular expressions that are correct, readable, and performant. Regex is one of the most powerful text processing tools available, but also one of the most misused. This skill covers building patterns incrementally, using named groups for clarity, avoiding catastrophic backtracking, and knowing when regex is the wrong tool. A well-crafted regex solves in one line what would take 20 lines of string manipulation; a poorly-crafted one creates a maintenance nightmare.

## When to Trigger
- User needs to match, extract, or validate text patterns
- User is debugging a regex that doesn't match correctly
- User needs to parse structured text (logs, CSVs, URLs, etc.)
- User asks about regex performance or backtracking issues
- User wants to replace text matching patterns across files

## Core Rules

1. **Start simple, add complexity.** Build the regex incrementally, testing each addition against real examples. Don't write the whole pattern at once — add one capture group or quantifier at a time.
2. **Use named groups for extraction.** (?P<name>...) in Python, (?<name>...) in JS/PCRE. Makes the intent clear and code readable: match.group('email') beats match.group(3).
3. **Be specific with character classes.** [a-zA-Z0-9] over . (dot). Dot matches too much and hides bugs. Use \\d for digits, \\w for word characters, \\s for whitespace. Negated classes [^\\n] when you mean "everything except newline."
4. **Avoid catastrophic backtracking.** Never nest quantifiers like (a+)+. Never use .* inside alternations without anchoring. These cause exponential time on non-matching input. Test with pathological inputs.
5. **Use verbose/extended mode for complex patterns.** re.VERBOSE in Python, /x flag in Perl/PCRE. Add comments to explain each section. A 5-line commented regex is better than a 200-character one-liner.
6. **Anchors for precise matching.** ^ for start, $ for end, \\b for word boundary. Without anchors, /\\d+/ matches "abc123def" — probably not what you want.
7. **Lazy vs greedy quantifiers.** .* is greedy (matches as much as possible), .*? is lazy (matches as little as possible). Use lazy when extracting between delimiters: /"(.*?)"/ captures the first quoted string.
8. **Lookahead/lookbehind for context.** (?=...) positive lookahead, (?<=...) positive lookbehind. Match based on context without including it in the match. Essential for splitting or replacing with context requirements.
9. **Test with edge cases.** Empty strings, strings with only whitespace, Unicode characters, very long inputs, inputs designed to break your regex. Use regex101.com for interactive testing.
10. **Know regex flavor differences.** Python re vs JS RegExp vs PCRE vs POSIX ERE — lookbehind support, named groups syntax, Unicode handling, and flags differ. Always check your engine's documentation.

## Output Format
Regex pattern with a line-by-line explanation of each part, test cases showing expected matches and non-matches, and performance notes for patterns with backtracking risk.

## Examples

### Example 1: Log Line Parser
**Prompt:** "Parse Apache log lines into components"

\\\`\\\`\\\`
Pattern: ^(?<ip>[\\d.]+) - - \\[(?<date>[^\\]]+)\\] "(?<method>\\w+) (?<path>[^ ]+) HTTP/[\\d.]+" (?<status>\\d{3}) (?<size>\\d+|-)
Explanation:
  (?<ip>[\\d.]+)      — IP address (digits and dots)
  \\[(?<date>[^\\]]+)\\] — Date in brackets (everything except ])
  (?<method>\\w+)      — HTTP method (GET, POST, etc.)
  (?<status>\\d{3})    — 3-digit status code
  (?<size>\\d+|-)      — Response size or dash
\\\`\\\`\\\`

## Advanced Techniques
- **Atomic groups** — (?>...) prevents backtracking inside the group, avoiding catastrophic backtracking
- **Recursive patterns (PCRE)** — (?R) for matching balanced brackets, nested structures, and recursive grammars
- **Subroutine references** — (?&name) reuses a named group's pattern without duplicating it
- **Unicode property escapes** — \\p{L} for any letter, \\p{Emoji} for emoji, \\p{Script=Greek} for Greek characters

## Common Mistakes
- Using regex when string methods suffice — str.startswith(), str.split(), "x" in str are clearer and faster
- Validating emails/URLs with regex — use a dedicated library; the RFC spec is far too complex for regex
- Writing unmaintainable one-liners — break complex patterns into named parts or use verbose mode
- Forgetting to escape special characters — . matches ANY character; use \\. for a literal dot
- Not accounting for Unicode — \\w may or may not match accented characters depending on the engine and flags
- Using regex for HTML/XML parsing — regex can't handle nested structures; use a proper parser
` },
  { id: 'shell-scripting', name: 'Shell Scripting Best Practices', category: 'coding', description: 'Write robust Bash scripts with proper error handling, quoting, portability, and defensive coding patterns.', tags: ['bash', 'shell', 'scripting', 'automation', 'cli'], downloads: 3450, badge: '', date: '2026-01-30', content: `---
name: Shell Scripting Best Practices
trigger: When writing Bash or shell scripts
version: 1.0.0
---

# Shell Scripting Best Practices

## Purpose
Write reliable shell scripts that handle errors gracefully, work across environments, and are maintainable by others. Shell scripting is the glue of Unix systems — CI/CD pipelines, deployment scripts, cron jobs, and developer tooling all depend on well-written shell scripts. This skill covers strict mode, proper quoting, error handling, portability, and the defensive patterns that prevent the subtle bugs that make shell scripts notorious.

## When to Trigger
- User asks to write a Bash or shell script
- User needs automation for system tasks, deployments, or CI/CD
- User is debugging a shell script with unexpected behavior
- User wants to make existing scripts more robust or portable
- User needs to parse command-line arguments or process text

## Core Rules

1. **Start with strict mode.** set -euo pipefail at the top of every script. -e exits on error, -u catches undefined variables, -o pipefail catches failures in pipes. Add trap for cleanup on exit.
2. **Quote all variables.** Always use "$var", never $var. Unquoted variables cause word splitting and glob expansion bugs. Even seemingly safe variables can contain spaces or special characters.
3. **Use functions for organization.** Define main() and call it at the bottom. Use local for function variables to avoid polluting global scope. Return status codes (0/1), capture output with $().
4. **Validate inputs early.** Check required arguments exist, verify files are readable, test permissions. Fail fast with clear error messages to stderr (echo "Error: ..." >&2).
5. **Use shellcheck.** Run shellcheck on every script and fix all warnings — they're almost always real bugs. Integrate into CI. It catches quoting issues, deprecated syntax, and portability problems.
6. **Argument parsing with getopts or shift.** Use getopts for simple flags, getopt or manual shift-loop for long options. Always provide -h/--help. Document every flag.
7. **Temporary files with mktemp.** Never use predictable temp file names (security risk). Use tmpfile=$(mktemp) with trap 'rm -f "$tmpfile"' EXIT for automatic cleanup.
8. **Logging and verbosity.** Define log/debug/error functions. Support -v for verbose mode. Timestamps in log output. Error messages to stderr, data to stdout.
9. **Portability considerations.** Use #!/usr/bin/env bash for portability. Avoid bashisms if the script needs to run on sh. Test on the target platform — macOS/BSD vs Linux GNU tools differ.
10. **Process text with the right tool.** awk for structured text, sed for line transforms, grep for filtering, cut/paste for columns. Avoid complex text processing in pure bash — it's slow.

## Output Format
Bash script with proper shebang, strict mode, usage/help function, argument parsing, functions for logical sections, and cleanup trap.

## Examples

### Example 1: Robust Script Template
\\\`\\\`\\\`bash
#!/usr/bin/env bash
set -euo pipefail

readonly SCRIPT_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_NAME="$(basename "\${BASH_SOURCE[0]}")"

usage() { echo "Usage: $SCRIPT_NAME [-v] [-o output] input_file" >&2; exit 2; }

log()   { echo "[$(date -Iseconds)] $*" >&2; }
error() { log "ERROR: $*"; exit 1; }

main() {
  local verbose=false output="/dev/stdout"
  while getopts ":vo:" opt; do
    case $opt in
      v) verbose=true ;;
      o) output="$OPTARG" ;;
      *) usage ;;
    esac
  done
  shift $((OPTIND - 1))
  [[ $# -eq 1 ]] || usage
  [[ -f "$1" ]] || error "File not found: $1"
  $verbose && log "Processing $1"
  process_file "$1" > "$output"
}

main "$@"
\\\`\\\`\\\`

## Advanced Techniques
- **trap for cleanup** — trap 'cleanup_function' EXIT ensures cleanup runs even on errors or interrupts
- **Parallel execution** — use xargs -P or GNU parallel for parallel processing; wait for background jobs
- **Here-strings over echo-pipe** — grep pattern <<< "$var" instead of echo "$var" | grep pattern (one fewer process)
- **Array variables** — use arrays for argument lists: args=(-f "$file" -o "$out"); command "\${args[@]}"

## Common Mistakes
- Parsing ls output — use globs (for f in *.txt) or find with -print0 and read -d ''
- Using eval — almost always a security hole and debugging nightmare; find an alternative
- Assuming commands exist without checking — use command -v to verify availability
- Not handling filenames with spaces — always quote "$file" and use find -print0 | xargs -0
- Testing with [[ ]] but using [ ] — [[ is bash-specific but safer; [ is POSIX but more error-prone
- Forgetting to handle SIGTERM/SIGINT — add trap handlers for graceful shutdown in long-running scripts
` },
  { id: 'git-workflow', name: 'Git Workflow & Strategy', category: 'coding', description: 'Master Git branching strategies, commit conventions, and collaboration workflows for teams of any size.', tags: ['git', 'version-control', 'branching', 'collaboration'], downloads: 4870, badge: 'popular', date: '2026-01-12', content: `---
name: Git Workflow & Strategy
trigger: When setting up Git workflows or resolving Git issues
version: 1.0.0
---

# Git Workflow & Strategy

## Purpose
Choose and implement the right Git branching strategy for your team size and release cadence. Git is the backbone of modern software development — proper workflow design prevents merge hell, lost work, and deployment confusion. This skill covers branching models, commit conventions, PR best practices, release management, and conflict resolution strategies.

## When to Trigger
- User is setting up Git workflow for a new team or project
- User needs to choose between trunk-based, Git Flow, or GitHub Flow
- User is dealing with merge conflicts, rebasing issues, or history problems
- User wants to improve commit message quality or PR practices
- User needs release management or changelog automation

## Core Rules

1. **Commit messages are documentation.** Use conventional commits (feat:, fix:, refactor:, docs:, chore:). First line under 72 chars, blank line, then body explaining WHY not WHAT. The diff shows what changed; the message explains why.
2. **Choose a branching model.** Trunk-based for CI/CD teams (short-lived feature branches, <1 day). Git Flow for release-scheduled products (develop, release/*, hotfix/*). GitHub Flow for continuous deployment (main + feature branches).
3. **Rebase for clean history.** Rebase feature branches onto main before merging. Interactive rebase to squash WIP commits into logical units. NEVER rebase shared branches — it rewrites history others depend on.
4. **Small, focused PRs.** One logical change per PR. Target under 400 lines changed — larger PRs get rubber-stamped, not reviewed. Use stacked PRs for large features.
5. **Tag releases semantically.** Use semver (vMAJOR.MINOR.PATCH). Automate changelog generation from conventional commits. Annotated tags (git tag -a) with release notes.
6. **Protect main/master.** Require PR reviews, CI passing, and up-to-date branch before merging. No direct pushes. Branch protection is your safety net.
7. **Git hooks for quality gates.** pre-commit for linting and formatting, commit-msg for conventional commit validation, pre-push for test running. Use husky + lint-staged for JS, pre-commit framework for Python.
8. **Cherry-pick for targeted fixes.** When a hotfix needs to go to multiple release branches, cherry-pick the commit. Include the original commit hash in the cherry-pick message for traceability.
9. **Bisect for bug finding.** git bisect automates binary search through commit history to find the exact commit that introduced a bug. Works with automated test scripts for hands-free bisection.
10. **Worktrees for parallel work.** git worktree add lets you work on multiple branches simultaneously without stashing. Perfect for reviewing a PR while your feature branch compiles.

## Output Format
Branch strategy diagram, commit conventions document, PR template, and CI/CD integration guide.

## Examples

### Example 1: Conventional Commit Message
\\\`\\\`\\\`
feat(auth): add OAuth2 PKCE flow for mobile clients

Implement the PKCE extension for OAuth2 to support mobile apps
where a client secret cannot be safely stored. Uses SHA256 for
code challenge method.

Closes #423
\\\`\\\`\\\`

## Advanced Techniques
- **Stacked PRs** — chain dependent branches for large features, review and merge bottom-up
- **git rerere** — remember conflict resolutions and apply them automatically when the same conflict recurs
- **Monorepo-aware CI** — use path-based triggers so only affected packages build on each push
- **Signed commits** — use GPG or SSH signing for supply chain security and verified badges

## Common Mistakes
- Force-pushing to shared branches — rewrites history that others have based work on
- Merge commits for trivial updates — rebase for linear history; merge commits for feature branch completion
- Huge PRs that no one reviews properly — split into logical, reviewable chunks
- Not using .gitignore from the start — add IDE files, build artifacts, and secrets before the first commit
- Committing generated files — build artifacts, compiled output, and node_modules don't belong in git
- Mixing formatting changes with logic changes — format in a separate commit for clean diffs
` },
  { id: 'clean-code-principles', name: 'Clean Code Principles', category: 'coding', description: 'Write code that humans can read, understand, and modify with confidence — the foundation of maintainable software.', tags: ['clean-code', 'readability', 'naming', 'principles'], downloads: 5340, badge: 'popular', date: '2026-01-03', content: `---
name: Clean Code Principles
trigger: When writing new code or improving code readability
version: 1.0.0
---

# Clean Code Principles

## Purpose
Write code that clearly communicates its intent to the next person who reads it — often future you. Code is read 10x more than it's written, so readability is the highest-leverage investment. Clean code isn't about aesthetics; it's about reducing the cognitive load required to understand, modify, and debug. This skill covers naming, function design, structure, and the principles that separate professional code from clever code.

## When to Trigger
- User is writing new code and wants it to be maintainable
- User asks how to improve code readability or structure
- User is onboarding to a codebase and needs style guidance
- User's code review feedback mentions readability or naming issues
- User wants to establish coding standards for a team

## Core Rules

1. **Names reveal intent.** Variable names say WHAT it is, function names say WHAT it does. getUsersByRole() not getData(). Avoid abbreviations except universally known ones (URL, ID, HTTP). If you need a comment to explain a name, the name is wrong.
2. **Functions do one thing.** A function should do one thing, do it well, and do it only. If you need the word "and" to describe it, split it. The function name should fully describe its behavior.
3. **One level of abstraction per function.** Don't mix high-level orchestration (processOrder) with low-level details (parsing JSON, formatting SQL) in the same function. Extract details into well-named helper functions.
4. **Comments explain why, not what.** Good code is self-documenting for WHAT. Comments explain business rules, workarounds, and non-obvious decisions: "// We add 1 because the API uses 1-based indexing." Delete obvious comments.
5. **Boy Scout Rule.** Leave the code cleaner than you found it. Rename a confusing variable, extract a method, remove dead code — small improvements during normal work compound over time.
6. **DRY at the right level.** Don't Repeat Yourself — but only extract when the duplication represents the SAME concept. Two code blocks that happen to look similar but serve different purposes should NOT be merged.
7. **Fail fast.** Check preconditions at the top of a function and return/throw early. This avoids deep nesting and makes the happy path prominent. Guard clauses at the top, main logic below.
8. **Consistent formatting.** Use an auto-formatter (Prettier, Black, gofmt, rustfmt) and never argue about style again. Consistency matters more than any particular style choice.
9. **Small files, small functions.** Files under 300 lines, functions under 20 lines. Long files and functions are a sign that the code is doing too much. Extract relentlessly.
10. **No magic numbers or strings.** Extract constants with meaningful names: MAX_RETRY_ATTEMPTS = 3 not just 3. The name documents the intent.

## Output Format
Clean, well-named code with minimal comments, short functions, early returns, and clear structure. Follow the language's community style guide.

## Examples

### Example 1: Before and After — Guard Clauses
**Before:** Deeply nested, hard to follow
\\\`\\\`\\\`
function process(user) {
  if (user) {
    if (user.isActive) {
      if (user.hasPermission('write')) {
        // actual logic buried three levels deep
      }
    }
  }
}
\\\`\\\`\\\`
**After:** Guard clauses, flat and readable
\\\`\\\`\\\`
function process(user) {
  if (!user) return;
  if (!user.isActive) return;
  if (!user.hasPermission('write')) return;
  // actual logic at top level
}
\\\`\\\`\\\`

## Advanced Techniques
- **Explaining variables** — break complex expressions into named intermediates: const isEligible = age >= 18 && !suspended
- **Command-Query Separation** — functions either do something (command) or return something (query), never both
- **Immutable by default** — use const/final/readonly; mutation is where most bugs hide
- **Tell, Don't Ask** — objects should expose behavior, not data: order.ship() not if (order.status === 'ready') setStatus('shipped')

## Common Mistakes
- Clever one-liners that require mental parsing — clarity beats brevity every time
- Commented-out code — that's what version control is for; delete it
- Negative conditionals — if (!isNotDisabled) is a brain teaser; use positive guards
- Premature abstraction — three similar lines is better than a premature abstraction; wait for the pattern to emerge
- Dead code — unused functions, unreachable branches, stale imports add confusion; remove them
- Over-engineering — YAGNI (You Ain't Gonna Need It) — build what you need now, not what you might need later
` },
  { id: 'solid-principles', name: 'SOLID Principles Applied', category: 'coding', description: 'Apply SOLID principles pragmatically to design flexible, maintainable object-oriented systems.', tags: ['solid', 'oop', 'architecture', 'design'], downloads: 3120, badge: '', date: '2026-02-25', content: `---
name: SOLID Principles Applied
trigger: When designing classes, modules, or system architecture
version: 1.0.0
---

# SOLID Principles Applied

## Purpose
Apply SOLID principles pragmatically to create software that's easy to extend, test, and maintain. SOLID is not dogma — it's a set of heuristics that help you make better design decisions. The key is knowing WHEN each principle adds value and when it adds unnecessary complexity. Over-applying SOLID is as harmful as ignoring it. This skill covers each principle with real examples, anti-patterns, and guidance on when to break the rules.

## When to Trigger
- User is designing classes, modules, or system architecture
- User asks about object-oriented design principles
- User is struggling with code that's hard to modify or test
- User is reviewing code for design quality
- User is deciding whether to add an abstraction or keep things simple

## Core Rules

1. **Single Responsibility (SRP).** A class has one reason to change — one stakeholder or business domain. If a class does parsing AND validation AND persistence, split it. Each piece becomes independently testable and modifiable. Apply at module level too.
2. **Open/Closed (OCP).** Extend behavior without modifying existing code. Use polymorphism, strategy pattern, or plugin architectures. New behavior = new class/function, not modified class. Most impactful for libraries and frameworks.
3. **Liskov Substitution (LSP).** Subtypes must honor the parent's contract — preconditions, postconditions, and invariants. If Square extends Rectangle but setWidth changes height, the hierarchy is wrong. Fix by composition, not inheritance.
4. **Interface Segregation (ISP).** Many small interfaces over one large one. Clients should not depend on methods they don't use. Split fat interfaces by consumer need: Readable, Writable, Closeable instead of one mega interface.
5. **Dependency Inversion (DIP).** High-level modules depend on abstractions, not concretions. Inject dependencies through constructors; don't instantiate them internally. This makes testing trivial — swap real implementations for test doubles.
6. **SRP at the module level.** A package/module should be about one concept. The payments module shouldn't contain email templates. Cohesion within modules, loose coupling between them.
7. **OCP via composition.** Favor composing behaviors over inheritance hierarchies. Decorators, strategies, and middleware chains let you add behavior without touching existing code.
8. **DIP enables testability.** If you can't unit test a class without a database, it's a DIP violation. Inject a repository interface; tests provide an in-memory implementation.
9. **Balance principles with pragmatism.** For a 200-line script, SOLID is overkill. For a 200,000-line codebase, it's essential. Apply principles proportionally to the codebase's size and expected longevity.
10. **Recognize the tradeoffs.** Every abstraction has a cost: indirection, more files, more concepts. Only add an abstraction when it enables a concrete benefit (testability, extensibility, clarity).

## Output Format
Design with interfaces/abstractions, concrete implementations, and dependency wiring shown separately. Include justification for why each abstraction exists and what concrete benefit it provides.

## Examples

### Example 1: Dependency Inversion for Testability
\\\`\\\`\\\`typescript
// BAD: tightly coupled to database
class OrderService {
  async getOrder(id: string) {
    return await db.query('SELECT * FROM orders WHERE id = ?', [id]);
  }
}

// GOOD: depends on abstraction
interface OrderRepository { getById(id: string): Promise<Order>; }
class OrderService {
  constructor(private repo: OrderRepository) {}
  async getOrder(id: string) { return this.repo.getById(id); }
}
// In tests: new OrderService(new InMemoryOrderRepo())
\\\`\\\`\\\`

## Advanced Techniques
- **Ports and Adapters (Hexagonal)** — domain core depends on nothing; adapters connect to external systems through ports (interfaces)
- **Composition Root** — wire all dependencies in one place (main function or DI container) rather than scattering new instances throughout code
- **Feature modules** — group by feature/domain (users/, orders/) not by type (controllers/, services/, repositories/)

## Common Mistakes
- Applying SOLID to trivial code — YAGNI wins for small programs and scripts
- Creating abstractions with only one implementation — wait for the second consumer before abstracting
- Interface explosion — having IUserService with only UserService implementing it adds zero value
- Cargo-cult dependency injection — using a DI framework for 5 classes is over-engineering
- Confusing SRP with "a class does one thing" — SRP is about reasons to change, not method count
` },
  { id: 'error-handling', name: 'Error Handling Strategy', category: 'coding', description: 'Design robust error handling with proper exception hierarchies, recovery strategies, and meaningful error messages.', tags: ['errors', 'exceptions', 'resilience', 'robustness'], downloads: 3560, badge: '', date: '2026-02-08', content: `---
name: Error Handling Strategy
trigger: When designing error handling or recovering from failures
version: 1.0.0
---

# Error Handling Strategy

## Purpose
Handle errors in a way that helps developers debug, users recover, and systems remain stable under failure. Error handling is the difference between a system that fails gracefully and one that crashes mysteriously. Different layers need different strategies: validation at the boundary, typed errors for business logic, retries for transient failures, and circuit breakers for cascading failure prevention.

## When to Trigger
- User is designing error handling for a new system or feature
- User is debugging unclear error messages or swallowed exceptions
- User needs retry logic, circuit breakers, or fallback strategies
- User is building an API that needs clear error responses
- User wants to improve observability of errors in production

## Core Rules

1. **Fail fast at boundaries.** Validate input at system edges (API handlers, CLI parsers, config loaders). Once validated, internal code can trust the data. Parse, don't validate — convert untyped data into typed, validated structures.
2. **Use typed errors.** Create specific error types/classes for different failure modes. Catch specific errors, not base Exception. This enables targeted recovery: NotFoundError gets a 404, ValidationError gets a 400.
3. **Error messages for the audience.** User-facing: what happened + what to do ("Payment declined. Please check your card details."). Developer-facing: what, where, and relevant state (request ID, user ID, input that caused the failure). Log both.
4. **Don't swallow errors.** Catching and ignoring errors hides bugs. If you catch, either handle meaningfully, wrap-and-rethrow with context, or log at the appropriate level. Empty catch blocks are tech debt.
5. **Recovery strategies.** Retry with exponential backoff for transient failures (network, rate limits). Fallback to degraded mode (cache, default values). Circuit breaker to prevent cascading failures across services.
6. **Error wrapping for context.** Each layer adds context when re-throwing: "failed to create user: database timeout: connection refused at 10.0.1.5:5432." The full chain tells the complete story.
7. **Expected vs unexpected errors.** Expected failures (user not found, invalid input) use return values (Result, Optional). Unexpected failures (null pointer, out of memory) use exceptions. Don't use exceptions for control flow.
8. **Structured error responses for APIs.** Consistent error shape: { "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [...] } }. Machine-readable codes for programmatic handling, human-readable messages for display.
9. **Monitoring and alerting.** Error rates should trigger alerts. Track error types, not just counts. A sudden spike in AuthErrors means something different than a spike in TimeoutErrors.
10. **Graceful degradation.** When a dependency fails, degrade functionality rather than failing completely. Show cached data, disable non-critical features, queue work for later processing.

## Output Format
Error type hierarchy, handling strategy per layer (controller/service/repository), API error response format, retry configuration, and example error messages for both developers and users.

## Examples

### Example 1: Error Hierarchy
\\\`\\\`\\\`typescript
class AppError extends Error { constructor(message: string, public code: string, public statusCode: number) { super(message); } }
class NotFoundError extends AppError { constructor(resource: string, id: string) { super(\\\`\${resource} \${id} not found\\\`, 'NOT_FOUND', 404); } }
class ValidationError extends AppError { constructor(public details: string[]) { super('Validation failed', 'VALIDATION_ERROR', 400); } }
class ConflictError extends AppError { constructor(message: string) { super(message, 'CONFLICT', 409); } }
\\\`\\\`\\\`

## Advanced Techniques
- **Circuit breaker pattern** — after N consecutive failures, stop trying for a cooldown period, then probe with a single request to test recovery
- **Bulkhead pattern** — isolate failure domains so one failing component doesn't exhaust resources for others
- **Dead letter queues** — route unprocessable messages to a separate queue for manual inspection and replay
- **Structured logging with error context** — log errors with correlation IDs, user context, and request metadata for fast debugging

## Common Mistakes
- Generic catch-all handlers that hide bugs — catch specific exception types and handle each appropriately
- Using errors for control flow — if-else and return values are clearer for expected conditions
- Stack traces in user-facing messages — they expose internals and confuse users; log them, don't display them
- Retrying without backoff — hammering a failing service makes things worse; use exponential backoff with jitter
- Inconsistent error response formats — every API endpoint should return errors in the same shape
- Not logging enough context — an error without request ID, user ID, and input is almost impossible to debug
` },
  { id: 'logging-strategy', name: 'Logging Best Practices', category: 'coding', description: 'Implement structured logging with proper levels, context, and searchable fields for production observability.', tags: ['logging', 'observability', 'debugging', 'monitoring'], downloads: 2780, badge: '', date: '2026-03-05', content: `---
name: Logging Best Practices
trigger: When implementing or improving application logging
version: 1.0.0
---

# Logging Best Practices

## Purpose
Implement logging that makes production issues diagnosable in minutes, not hours. Good logging is the difference between "the server crashed somewhere" and "the payment service returned a 503 at 14:32 UTC for user abc123 during the Stripe charge call." Structured logs with proper context, correlation IDs, and appropriate levels transform debugging from guesswork into a systematic search.

## When to Trigger
- User is implementing or improving application logging
- User needs to debug production issues faster
- User is setting up centralized log aggregation (ELK, Datadog, etc.)
- User wants to establish logging standards for a team
- User needs to comply with audit logging requirements

## Core Rules

1. **Use structured logging.** JSON logs with consistent fields: timestamp, level, message, requestId, userId, service, duration. Never use unstructured string concatenation — it's impossible to search and parse.
2. **Right level for the message.** ERROR: something failed that needs human attention. WARN: degraded but functioning. INFO: significant business events (user created, order placed). DEBUG: diagnostic detail for development only.
3. **Include correlation IDs.** Propagate a requestId through all log lines for a single request, even across service boundaries. This makes distributed tracing possible. Generate at the edge (API gateway).
4. **Log at boundaries.** Log incoming requests (method, path, user), outgoing calls (service, duration, status), and state transitions (order status changes). Don't log inside tight loops.
5. **Never log sensitive data.** PII, passwords, tokens, credit cards, session IDs — redact or mask. Use an allowlist approach: only log fields you've explicitly approved.
6. **Log sampling for high-volume paths.** Log 100% of errors, 10% of successes on hot paths. Adjustable sampling rates prevent log volume from exploding while maintaining error visibility.
7. **Include timing information.** Log duration of external calls, database queries, and processing steps. This data is essential for performance debugging without a full APM tool.
8. **Contextual logging.** Create a logger instance per request with pre-set context (requestId, userId). All subsequent log calls automatically include this context without manual passing.
9. **Separate audit logs from application logs.** Audit logs (who did what when) have different retention, access, and compliance requirements. Route them to a separate destination.
10. **Alert on log patterns.** ERROR rate > threshold triggers pages. Specific error codes trigger specific runbooks. Log-based alerts supplement metric-based alerts.

## Output Format
Logger setup code, log level guidelines document, structured log examples for common scenarios, and log aggregation configuration.

## Examples

### Example 1: Structured Log Output
\\\`\\\`\\\`json
{"timestamp":"2026-03-15T14:32:01Z","level":"INFO","service":"payment","requestId":"req_abc123","userId":"user_456","message":"charge_completed","duration_ms":342,"amount":49.99,"provider":"stripe"}
{"timestamp":"2026-03-15T14:32:02Z","level":"ERROR","service":"payment","requestId":"req_def789","userId":"user_012","message":"charge_failed","error":"card_declined","provider":"stripe","retry":1}
\\\`\\\`\\\`

## Advanced Techniques
- **Log-based metrics** — extract metrics from logs (error counts, latency percentiles) for dashboards without separate instrumentation
- **Dynamic log levels** — change log verbosity at runtime for specific users or requests without redeployment
- **Distributed tracing integration** — embed trace/span IDs in log lines so logs and traces cross-reference each other

## Common Mistakes
- Logging too much — noise drowns signal; if you log everything, you find nothing
- Using console.log in production — use a proper logging library with levels, formatting, and output control
- Logging full request/response bodies — log summaries and metadata; full bodies consume storage and may contain PII
- Inconsistent log formats — one line as JSON, the next as plain text makes parsing impossible
- Not rotating log files — unrotated logs fill disks and crash servers; use logrotate or a managed log service
` },
  { id: 'concurrency-patterns', name: 'Concurrency & Parallelism', category: 'coding', description: 'Write correct concurrent code using async/await, threads, locks, and message passing without race conditions.', tags: ['concurrency', 'async', 'threading', 'parallelism'], downloads: 2980, badge: '', date: '2026-02-12', content: `---
name: Concurrency & Parallelism
trigger: When implementing concurrent or parallel code
version: 1.0.0
---

# Concurrency & Parallelism

## Purpose
Write concurrent code that's correct, deadlock-free, and performant. Concurrency bugs are among the hardest to find because they're non-deterministic — they appear under load, disappear in debugging, and corrupt data silently. This skill covers choosing the right concurrency model, avoiding common pitfalls, and writing code that's both safe and efficient.

## When to Trigger
- User needs to make I/O-bound code faster (parallel HTTP calls, database queries)
- User needs to utilize multiple CPU cores for computation
- User is debugging race conditions, deadlocks, or data corruption
- User is designing a system that processes work concurrently
- User asks about async/await, threads, goroutines, or actors

## Core Rules

1. **Concurrency vs parallelism.** Concurrency = managing multiple tasks (I/O-bound, use async/await). Parallelism = executing simultaneously on multiple cores (CPU-bound, use threads/processes). Different problems, different solutions.
2. **Prefer message passing over shared state.** Channels, queues, and actor models are easier to reason about than locks and shared memory. "Don't communicate by sharing memory; share memory by communicating."
3. **If using locks, lock ordering.** Always acquire locks in the same global order across all code paths. Document the ordering. This prevents deadlocks. A→B→C, never B→A.
4. **Async for I/O, threads for CPU.** async/await for network calls, file I/O, database queries (waiting is free). Thread pools for CPU-intensive computation (hashing, image processing, ML inference).
5. **Limit concurrency.** Use semaphores or worker pools to bound concurrent operations. Unbounded concurrency causes socket exhaustion, memory pressure, and rate limiting. Pick a number, measure, adjust.
6. **Immutable data is thread-safe.** Data that can't change can be shared freely without locks. Design concurrent systems around immutable messages and events.
7. **Test with the race detector.** Go's -race, Java's ThreadSanitizer, Rust's compile-time checks. Race detectors find bugs that code review and testing miss. Run them in CI.
8. **Structured concurrency.** Child tasks should not outlive their parent scope. When the parent is cancelled, all children are cancelled. This prevents leaked goroutines, orphaned threads, and resource leaks.
9. **Timeouts everywhere.** Every concurrent operation needs a timeout. A missing timeout turns a transient failure into an indefinite hang. Use context timeouts or explicit deadlines.
10. **Monitor concurrent systems.** Track queue depths, worker utilization, lock contention time, and goroutine/thread counts. These metrics reveal problems before they become outages.

## Output Format
Concurrency model choice with justification, implementation code, explanation of safety guarantees, and testing strategy for race conditions.

## Examples

### Example 1: Bounded Concurrent Fetcher (JavaScript)
\\\`\\\`\\\`javascript
async function fetchAll(urls, concurrency = 5) {
  const results = [];
  const executing = new Set();
  for (const url of urls) {
    const p = fetch(url).then(r => r.json());
    results.push(p);
    executing.add(p);
    p.finally(() => executing.delete(p));
    if (executing.size >= concurrency) await Promise.race(executing);
  }
  return Promise.all(results);
}
\\\`\\\`\\\`

## Advanced Techniques
- **Work stealing** — idle threads steal tasks from busy threads' queues (used by Go runtime, Java ForkJoinPool, Tokio)
- **Compare-and-Swap (CAS)** — lock-free atomic operations for counters, flags, and simple data structures
- **Actor model (Akka, Elixir)** — each actor has private state and communicates only through messages; no shared memory
- **LMAX Disruptor pattern** — lock-free ring buffer for extreme-throughput event processing (millions/sec)

## Common Mistakes
- Shared mutable state without synchronization — the #1 source of concurrent bugs
- Holding locks while doing I/O — this serializes your concurrent code and can cause deadlocks
- Creating unlimited goroutines/threads/tasks — leads to OOM, socket exhaustion, and context switching overhead
- Using sleep() for synchronization — use proper synchronization primitives (WaitGroup, CountDownLatch, channels)
- Ignoring backpressure — producers faster than consumers cause unbounded queue growth and eventual OOM
` },
  { id: 'functional-programming', name: 'Functional Programming Patterns', category: 'coding', description: 'Apply FP principles — pure functions, immutability, composition, and algebraic types — in any language.', tags: ['functional', 'fp', 'immutability', 'composition'], downloads: 2450, badge: '', date: '2026-03-10', content: `---
name: Functional Programming Patterns
trigger: When applying functional programming concepts
version: 1.0.0
---

# Functional Programming Patterns

## Purpose
Apply functional programming principles to write predictable, testable code in any language. FP isn't about monads and category theory — it's about reducing bugs by minimizing mutable state and making data flow explicit. Pure functions are easier to test, compose, and reason about. This skill covers core FP principles, composition patterns, algebraic types, and pragmatic FP in multi-paradigm languages.

## When to Trigger
- User wants to apply FP principles to improve code quality
- User is working with functional patterns (map/filter/reduce, composition, immutability)
- User asks about Option/Maybe, Either/Result, or other algebraic types
- User is learning FP or transitioning from imperative to functional style
- User needs to handle data transformations declaratively

## Core Rules

1. **Pure functions first.** No side effects, same input always gives same output. Push side effects to the edges: read input → pure transforms → write output. The "functional core, imperative shell" pattern.
2. **Immutability by default.** Never mutate data in place. Create new copies with changes. Spread operators, Object.freeze, persistent data structures (Immutable.js), or language-level const/final.
3. **Compose small functions.** Build complex behavior by combining simple functions. pipe(f, g, h)(x) is clearer than h(g(f(x))). Each function does one thing; composition handles orchestration.
4. **Map/Filter/Reduce over loops.** Transform collections declaratively. Chain operations for readability: users.filter(isActive).map(getName).sort(). Use transducers for single-pass performance.
5. **Use algebraic types.** Option/Maybe for nullable values, Either/Result for errors, List for sequences. Pattern match exhaustively — the compiler ensures you handle every case.
6. **Higher-order functions for abstraction.** Functions that take or return functions: map, filter, reduce, debounce, memoize, retry. These eliminate boilerplate while keeping code generic.
7. **Avoid shared mutable state.** The source of most bugs in large programs. If two functions share mutable state, they're coupled even if they don't call each other. Use parameters and return values instead.
8. **Algebraic data types for domain modeling.** Sum types (tagged unions) model "one of": Shape = Circle | Rectangle | Triangle. Product types (records/tuples) model "all of": Point = { x, y }.
9. **Partial application and currying.** Fix some arguments to create specialized functions: const addTax = multiply(1.2). Useful for creating callbacks and configuration.
10. **Referential transparency.** An expression is referentially transparent if it can be replaced with its value without changing behavior. Pure functions are always referentially transparent.

## Output Format
Functions composed from smaller pure functions, with types showing data flow. Side effects isolated at the boundaries. Explicit data pipelines.

## Examples

### Example 1: Data Pipeline
\\\`\\\`\\\`javascript
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const processUsers = pipe(
  users => users.filter(u => u.active),
  users => users.map(u => ({ ...u, name: u.name.trim() })),
  users => users.sort((a, b) => a.name.localeCompare(b.name)),
  users => users.slice(0, 10)
);
const topActiveUsers = processUsers(allUsers);
\\\`\\\`\\\`

## Advanced Techniques
- **Monads for effect composition** — Promise, Array, and Result are all monads. flatMap/chain sequences operations that produce wrapped values
- **Lenses** — composable getters/setters for deeply nested immutable structures without spreading at every level
- **Transducers** — composable algorithmic transformations that process collections in a single pass
- **Free monads** — describe effects as data, interpret later; enables testing, logging, and swapping implementations

## Common Mistakes
- Side effects hidden inside pure-looking functions — logging, caching, and timestamps are all side effects
- Over-abstracting with monads when simple code works — use the simplest tool that solves the problem
- Point-free style that hurts readability — compose(map(getName), filter(isActive)) is worse than a clear pipeline
- Making everything immutable in a performance-critical hot loop — sometimes mutation is the right choice in a local scope
- Treating FP as all-or-nothing — use FP where it helps, imperative where it's clearer
` },
  { id: 'performance-profiling', name: 'Performance Profiling & Optimization', category: 'coding', description: 'Profile applications scientifically, identify bottlenecks, and apply targeted optimizations with measurable results.', tags: ['performance', 'profiling', 'optimization', 'benchmarking'], downloads: 3100, badge: '', date: '2026-02-18', content: `---
name: Performance Profiling & Optimization
trigger: When investigating or improving application performance
version: 1.0.0
---

# Performance Profiling & Optimization

## Purpose
Optimize performance based on measured data, not intuition. "Premature optimization is the root of all evil" — but measured, targeted optimization is engineering. Profile first to identify the actual bottleneck, apply the simplest fix that addresses it, and measure the improvement. This skill covers profiling tools, benchmarking methodology, algorithmic optimization, caching strategies, and the discipline to stop optimizing when you've hit the target.

## When to Trigger
- User reports slow performance and needs to find the bottleneck
- User wants to optimize a specific function or endpoint
- User needs to set up performance benchmarking
- User is choosing between algorithmic approaches based on performance
- User is investigating memory usage or allocation pressure

## Core Rules

1. **Measure before optimizing.** Use profilers: cProfile/py-spy for Python, async-profiler for JVM, perf/flamegraph for Linux, Chrome DevTools for frontend. Never guess where the bottleneck is — intuition is wrong 80% of the time.
2. **Optimize the hottest path.** Amdahl's Law: speeding up 1% of execution time gives 1% improvement. Focus on the function consuming 80% of time. One algorithmic fix in the hot path beats 50 micro-optimizations elsewhere.
3. **Benchmark correctly.** Use proper tools (hyperfine, JMH, Benchmark.js). Warm up JIT and caches. Run multiple iterations. Report p50/p95/p99 latency, not just mean. Compare before/after on the same hardware.
4. **Algorithmic improvements first.** O(n²) → O(n log n) beats any micro-optimization by orders of magnitude. Check data structure and algorithm choice before cache tuning, loop unrolling, or SIMD.
5. **Cache strategically.** Memoize expensive pure computations. Use LRU caches with size limits. Monitor hit rates — a cache with 10% hit rate wastes memory. Remember: cache invalidation is one of the two hard problems.
6. **Reduce allocations in hot paths.** Object creation and GC pressure dominate many profiles. Reuse objects, use object pools, prefer stack allocation. Measure allocation rates before and after.
7. **Database queries are usually the bottleneck.** Profile query execution time. Add indexes for slow queries. Use EXPLAIN. Batch queries (DataLoader pattern). Connection pooling. Read replicas for heavy read loads.
8. **Lazy loading and pagination.** Don't load everything upfront. Paginate large datasets, lazy-load images, defer non-critical JavaScript. Virtual scrolling for long lists. These often provide the biggest user-perceived improvement.
9. **Set a performance budget.** Define targets (API p95 < 200ms, page load < 2s, bundle < 200KB). Measure in CI. Fail builds that exceed the budget. Without targets, optimization is endless.
10. **Profile in production-like conditions.** Development machines have different CPUs, memory, and network than production. Profile with realistic data volumes, concurrent users, and network latency.

## Output Format
Profile results (flamegraph or top-functions), bottleneck identification, optimization applied, and before/after benchmarks with statistical significance.

## Advanced Techniques
- **Flamegraphs** — visualize the entire call stack proportionally by time spent; immediately reveals hot paths
- **Continuous profiling** — always-on production profiling (Pyroscope, Datadog Continuous Profiler) for catching regressions
- **Connection pooling** — reuse database and HTTP connections; connection setup is often more expensive than the query
- **Read-through caching** — cache sits in front of the data source; cache miss triggers a fetch and cache fill automatically

## Common Mistakes
- Premature optimization before profiling — you'll optimize the wrong thing and add complexity
- Micro-optimizations that hurt readability — a 5% speedup that makes code twice as hard to maintain is a bad trade
- Caching without an invalidation strategy — stale caches cause subtle, hard-to-debug data inconsistency bugs
- Optimizing for throughput when latency matters (and vice versa) — these require different strategies
- Benchmarking with unrealistic data — 100 rows works differently than 10 million rows
` },
  { id: 'api-client-sdk', name: 'API Client SDK Design', category: 'coding', description: 'Design developer-friendly API client libraries with proper authentication, retry logic, pagination, and error handling.', tags: ['sdk', 'api-client', 'library', 'developer-experience'], downloads: 1890, badge: 'new', date: '2026-03-25', content: `---
name: API Client SDK Design
trigger: When building an API client library or SDK
version: 1.0.0
---

# API Client SDK Design

## Purpose
Build API client libraries that developers love to use. A great SDK hides the complexity of HTTP, authentication, pagination, retries, and error handling behind an intuitive interface. The goal: a developer should be able to make their first API call within 5 minutes of reading the README. This skill covers SDK architecture, developer experience, and the patterns that make client libraries feel native.

## When to Trigger
- User is building an API client library or wrapper SDK
- User wants to improve developer experience of an existing SDK
- User needs to implement automatic retries, pagination, or auth handling
- User is designing the public API surface of a client library

## Core Rules

1. **Auth should be invisible.** Accept credentials once in the constructor. Handle token refresh, API key injection, and OAuth flows internally. The consumer should never think about auth after initialization.
2. **Retry with exponential backoff.** Retry 429 and 5xx errors automatically. Use exponential backoff with jitter (base * 2^attempt + random). Make retry count and backoff configurable. Log retries.
3. **Paginate transparently.** Provide both manual pagination (nextPage token) and auto-pagination (async iterator over all results). Auto-pagination for convenience, manual for memory-constrained scenarios.
4. **Typed responses.** Return typed objects, not raw JSON. Include response metadata (headers, rate limit info, request ID) accessible but not in the way. Generated types from OpenAPI specs.
5. **Error hierarchy.** AuthError, RateLimitError, ValidationError, ServerError — each with HTTP status code, error message, request ID for support tickets, and the raw response for debugging.
6. **Request/response hooks.** Allow consumers to intercept requests (add custom headers, logging) and responses (custom deserialization, metrics) without modifying the SDK.
7. **Idiomatic for the target language.** Python SDK uses snake_case and context managers. JS SDK uses camelCase and Promises. Go SDK uses error returns. Match the language's conventions exactly.
8. **Sensible defaults with full configurability.** Default timeout (30s), default retry (3 attempts), default base URL (production). All configurable via constructor options.
9. **Rate limit awareness.** Parse rate limit headers (X-RateLimit-Remaining). Optionally sleep/queue when approaching limits. At minimum, surface rate limit info to consumers.
10. **Comprehensive documentation with examples.** Every public method has a docstring with parameters, return type, exceptions, and a usage example. README has quickstart, authentication guide, and common patterns.

## Output Format
SDK class with auth setup, typed methods per endpoint, pagination helpers, error types, and README with quickstart.

## Advanced Techniques
- **Code generation from OpenAPI** — generate SDK stubs from the API specification for perfect type coverage and automatic updates
- **Request batching** — combine multiple API calls into a single HTTP request when the API supports it
- **Webhook verification helpers** — include utility functions for verifying webhook signatures
- **Streaming support** — for APIs returning large datasets, support streaming/chunked responses

## Common Mistakes
- Leaking HTTP library types (axios, fetch internals) into the public API — abstract them away
- Swallowing errors internally — always propagate errors to consumers, wrapped in typed SDK errors
- Making the SDK harder to use than raw HTTP — if curl is easier, the SDK has failed
- Not versioning the SDK independently of the API — SDK releases and API versions are separate concerns
- Missing timeout configuration — a missing timeout causes indefinite hangs in production
` },
  { id: 'cli-tool-design', name: 'CLI Tool Design', category: 'coding', description: 'Build user-friendly command-line tools with proper argument parsing, help text, colors, and Unix conventions.', tags: ['cli', 'terminal', 'command-line', 'developer-tools'], downloads: 2230, badge: '', date: '2026-03-08', content: `---
name: CLI Tool Design
trigger: When building a command-line tool or script
version: 1.0.0
---

# CLI Tool Design

## Purpose
Build command-line tools that feel native and intuitive to power users. A great CLI tool follows Unix philosophy, provides discoverable help, handles errors with proper exit codes, and plays well with pipes and scripts. This skill covers argument parsing, help text design, output formatting, configuration, and the UX conventions that make CLI tools feel professional.

## When to Trigger
- User is building a command-line tool, script, or developer utility
- User needs to add argument parsing, help text, or subcommands
- User wants to make a CLI tool scriptable and composable
- User is designing CLI UX for developers or operators

## Core Rules

1. **Follow POSIX conventions.** -h for help, -v for verbose/version, -- for end of flags. Use subcommands for complex tools (git-style). Long flags with -- (--output, --format). Short flags can be combined: -xvf.
2. **Help text is documentation.** Every command has --help. Show usage pattern, required args, optional flags with defaults, and 2-3 real examples. Auto-generate from argument definitions when possible.
3. **Progressive output.** Normal: minimal (success = silence in Unix tradition). -v: progress info. -vv: debug detail. Errors always go to stderr. This lets stdout be piped cleanly.
4. **Exit codes are API.** 0 = success, 1 = general error, 2 = usage error, 3+ = specific errors. Document non-zero codes. Scripts and CI rely on them for branching logic.
5. **Support piping.** Read from stdin when no file argument. Output machine-parseable format with --json or --format=json. Respect NO_COLOR and TERM environment variables.
6. **Configuration layering.** Config file → environment variables → CLI flags, each overriding the previous. Support --config to specify config file path. XDG base directory spec for config location.
7. **Tab completion.** Generate shell completions for bash, zsh, fish. Most CLI frameworks (cobra, clap, click) support this. Completion scripts dramatically improve usability.
8. **Colored output with restraint.** Use color to highlight important information (errors in red, success in green). Always check isatty() — no colors when piped. Respect NO_COLOR.
9. **Progress indicators for long operations.** Show progress bars or spinners for operations > 2 seconds. Clear them when done. Disable in non-interactive mode.
10. **Semantic versioning and --version.** Always support --version. Follow semver. Users need to know what version they're running for bug reports and compatibility.

## Output Format
CLI tool with argument parser, help generation, subcommands, proper exit codes, and shell completion scripts.

## Examples

### Example 1: Well-structured Help Output
\\\`\\\`\\\`
$ mytool --help
Usage: mytool <command> [options]

Commands:
  init        Initialize a new project
  build       Build the project
  deploy      Deploy to target environment

Options:
  -v, --verbose    Increase output verbosity
  -q, --quiet      Suppress non-error output
  --config PATH    Path to config file (default: .mytool.yml)
  --version        Show version and exit
  -h, --help       Show this help message

Examples:
  mytool init --template react
  mytool build --target production
  mytool deploy staging --dry-run
\\\`\\\`\\\`

## Advanced Techniques
- **Shell completion** — generate dynamic completions that suggest valid values for flags and arguments
- **Man page generation** — auto-generate man pages from help text for Unix-native documentation
- **Plugin architecture** — allow extending the CLI with external commands (kubectl-style plugins)
- **Interactive mode fallback** — when required args are missing, prompt interactively instead of erroring

## Common Mistakes
- Interactive prompts in scriptable tools without flag alternatives — breaks automation
- Colors without checking terminal capability — garbled output in pipes and CI logs
- Writing to stdout and stderr inconsistently — breaks piping and redirection
- No --version flag — users need this for support and debugging
- Requiring a config file without generating a template — provide init or --generate-config
` },
  { id: 'code-migration', name: 'Code Migration Strategy', category: 'coding', description: 'Plan and execute code migrations — language upgrades, framework switches, or architecture changes — safely and incrementally.', tags: ['migration', 'upgrade', 'legacy', 'modernization'], downloads: 1670, badge: 'new', date: '2026-04-01', content: `---
name: Code Migration Strategy
trigger: When planning a code migration or major upgrade
version: 1.0.0
---

# Code Migration Strategy

## Purpose
Migrate codebases incrementally and safely without disrupting users or business operations. Migrations — framework upgrades, language switches, architecture changes, database moves — are among the riskiest engineering activities. This skill covers planning strategies that minimize risk through incremental rollout, automated codemods, adapter layers, and progress tracking. The key principle: never do a big-bang migration when you can do it gradually.

## When to Trigger
- User is planning a framework or library upgrade (React 17→18, Django 3→4)
- User needs to switch languages, databases, or architectures
- User is migrating from monolith to microservices (or vice versa)
- User has a stalled migration and needs to restart progress
- User needs to evaluate risk and plan rollback strategies

## Core Rules

1. **Strangler Fig pattern.** Route new functionality through the new system. Gradually migrate old functionality module by module. Both systems run in parallel until migration is complete. New code is always in the new system.
2. **Write adapter layers.** Abstract the interface between old and new systems. This lets you migrate the implementation without changing consumers. Adapters are temporary — remove them when migration is complete.
3. **Feature flags for gradual rollout.** Put migrations behind flags. Roll out to 1%, 10%, 50%, 100%. Roll back instantly if issues arise. This turns a risky deploy into a controllable experiment.
4. **Automated codemods.** Use AST-based transforms (jscodeshift, lib2to3, Rector, go-fix) for mechanical changes. Manual migration only for logic changes. Codemods are testable, repeatable, and reviewable.
5. **Track progress publicly.** Migration tracker showing what's done, in progress, and remaining. Set deadlines for phases. Celebrate milestones. Stalled migrations without accountability fail.
6. **Test the old system first.** If the old system doesn't have tests, write characterization tests before migrating. You need tests to verify the migration preserves behavior.
7. **Parallel running for validation.** Run both old and new systems simultaneously, compare outputs. Log discrepancies. Fix the new system until outputs match. Only then switch over.
8. **Data migration separately.** Migrate data and code separately. Data migration often needs backfill scripts, dual-write periods, and validation queries. It's a distinct project.
9. **Communication plan.** Stakeholders, users, and the team need to know: what's migrating, when, what might break, and who to contact. Surprises during migrations destroy trust.
10. **Budget for cleanup.** The migration isn't done when the new system works — it's done when the old system, adapters, and feature flags are removed. Budget 20% of migration time for cleanup.

## Output Format
Migration plan with phases, timeline, risk assessment, rollback strategy, progress tracking mechanism, and cleanup checklist.

## Advanced Techniques
- **Blue-green deployments** — run old and new in parallel, switch traffic at the load balancer level for instant rollback
- **Shadow traffic** — send a copy of production traffic to the new system for testing without affecting users
- **Database schema versioning** — use expand/contract pattern: add new columns, migrate data, remove old columns

## Common Mistakes
- Big-bang migrations (all at once) — one mistake takes down everything; incremental is always safer
- Running two systems indefinitely without a completion deadline — set a hard cutoff date
- Migrating without comprehensive tests on the old system — you can't verify correctness without a baseline
- Underestimating the "long tail" — the last 10% of migration takes 50% of the effort
- Not having a rollback plan — every migration phase must be reversible
` },
  { id: 'dependency-management', name: 'Dependency Management', category: 'coding', description: 'Manage project dependencies with proper versioning, auditing, update strategies, and lock file hygiene.', tags: ['dependencies', 'npm', 'pip', 'versioning'], downloads: 1980, badge: '', date: '2026-03-12', content: `---
name: Dependency Management
trigger: When managing package dependencies or resolving conflicts
version: 1.0.0
---

# Dependency Management

## Purpose
Keep dependencies secure, up to date, and conflict-free. A good dependency strategy prevents supply chain attacks and version hell.

## Core Rules

1. **Pin direct dependencies.** Use exact versions or tight ranges for direct deps. Let transitive deps float within ranges. Lock files capture the full resolution.
2. **Audit regularly.** Run npm audit, pip-audit, cargo audit weekly. Set up Dependabot or Renovate for automated PR creation.
3. **Update strategically.** Patch updates: auto-merge with CI. Minor updates: review changelog. Major updates: dedicated migration branch with testing.
4. **Minimize dependency count.** Every dependency is a supply chain risk. If it's under 50 lines, write it yourself. Evaluate: maintenance status, download count, security history.
5. **Lock files are sacred.** Always commit lock files. Never manually edit them. Regenerate with a clean install if corrupted.

## Output Format
Dependency audit report, update plan, and recommended additions/removals with justification.

## Things to Avoid
- Ignoring security advisories
- Using deprecated or unmaintained packages
- Multiple packages that do the same thing
` },
  { id: 'code-documentation', name: 'Code Documentation Strategy', category: 'coding', description: 'Write documentation that stays current — READMEs, API docs, architecture decision records, and inline comments.', tags: ['documentation', 'readme', 'adr', 'docs-as-code'], downloads: 2650, badge: '', date: '2026-02-22', content: `---
name: Code Documentation Strategy
trigger: When creating or improving project documentation
version: 1.0.0
---

# Code Documentation Strategy

## Purpose
Write documentation that developers actually read and maintain. Focus on the right types of docs for the right audiences.

## Core Rules

1. **README is the front door.** What it does, how to install, how to run, how to contribute. Working example in under 60 seconds. Badge for build status.
2. **Architecture Decision Records (ADRs).** Document WHY decisions were made. Status (proposed/accepted/deprecated), context, decision, consequences.
3. **API docs from code.** Use JSDoc, docstrings, or rustdoc. Generate API reference automatically. Manual docs go stale; generated docs stay current.
4. **Runnable examples.** Every code example in docs should be copy-pasteable and work. Test your examples in CI.
5. **Progressive disclosure.** Quick start → Tutorial → How-to guides → API reference → Architecture. Users choose their depth.

## Output Format
README template, ADR template, and documentation structure recommendation.

## Things to Avoid
- Documentation that duplicates what the code already says
- Outdated examples that don't compile
- Walls of text without code samples
` },
  { id: 'monorepo-setup', name: 'Monorepo Management', category: 'coding', description: 'Set up and manage monorepos with proper tooling, workspace configuration, and CI/CD optimization.', tags: ['monorepo', 'turborepo', 'nx', 'workspaces'], downloads: 2120, badge: 'new', date: '2026-03-20', content: `---
name: Monorepo Management
trigger: When setting up or optimizing a monorepo
version: 1.0.0
---

# Monorepo Management

## Purpose
Structure monorepos for developer productivity. Share code efficiently while keeping build times fast and deploys independent.

## Core Rules

1. **Choose the right tool.** Turborepo for JS/TS, Nx for polyglot, Bazel for massive repos. Evaluate based on ecosystem, caching, and team familiarity.
2. **Workspace structure.** apps/ for deployable applications, packages/ for shared libraries. Each workspace has its own package.json and tsconfig.
3. **Remote caching.** Enable remote cache (Turborepo Remote Cache, Nx Cloud) so CI and teammates share build artifacts. Cuts CI time by 50-90%.
4. **Affected-only CI.** Only build, test, and deploy packages affected by the changes. Use git diff-based detection.
5. **Internal packages via workspace protocol.** Use workspace:* for internal dependencies. No publishing needed for shared code.

## Output Format
Monorepo directory structure, workspace config, CI pipeline with caching, and migration guide.

## Things to Avoid
- Circular dependencies between packages
- One giant CI pipeline that builds everything on every change
- Mixing package managers across workspaces
` },
  { id: 'webhook-implementation', name: 'Webhook Implementation', category: 'coding', description: 'Build reliable webhook producers and consumers with proper signing, retry logic, and delivery guarantees.', tags: ['webhooks', 'events', 'integration', 'http'], downloads: 1760, badge: '', date: '2026-03-15', content: `---
name: Webhook Implementation
trigger: When implementing webhook sending or receiving
version: 1.0.0
---

# Webhook Implementation

## Purpose
Build reliable webhook systems that deliver events securely and handle failures gracefully on both producer and consumer sides.

## Core Rules

1. **Sign every payload.** Use HMAC-SHA256 with a shared secret. Include the signature in a header (X-Signature-256). Verify before processing.
2. **Idempotent consumers.** Include a unique event ID. Consumers must handle duplicate deliveries. Store processed event IDs and skip duplicates.
3. **Retry with backoff.** Producer retries on 5xx or timeout: 1min, 5min, 30min, 2hr, 24hr. After max retries, alert and disable the endpoint.
4. **Respond fast, process async.** Consumer returns 200 immediately, then processes the event asynchronously via a queue. Slow processing causes timeout retries.
5. **Version your payloads.** Include an event type and version. Support backward compatibility. Notify consumers before breaking changes.

## Output Format
Webhook producer setup, consumer handler, signature verification, and retry configuration.

## Things to Avoid
- Processing webhooks synchronously in the HTTP handler
- Trusting webhook payloads without signature verification
- No replay mechanism for missed events
` },
  { id: 'feature-flags', name: 'Feature Flag System', category: 'coding', description: 'Implement feature flags for gradual rollouts, A/B testing, and kill switches without code deployments.', tags: ['feature-flags', 'rollout', 'experimentation', 'toggles'], downloads: 2340, badge: '', date: '2026-03-02', content: `---
name: Feature Flag System
trigger: When implementing feature flags or progressive rollouts
version: 1.0.0
---

# Feature Flag System

## Purpose
Decouple deployment from release. Ship code behind flags, enable for specific users or percentages, and roll back instantly without deploying.

## Core Rules

1. **Flag types by lifecycle.** Release flags (short-lived, remove after launch), experiment flags (A/B tests, remove after decision), ops flags (kill switches, keep long-term), permission flags (entitlements, permanent).
2. **Default to off.** New flags start disabled. Enable in dev/staging first, then production. Progressive: 1% → 10% → 50% → 100%.
3. **Clean up old flags.** Set a removal date when creating the flag. Track flag age. Flags older than 90 days without activity should be investigated.
4. **Evaluation context.** Pass user ID, org ID, environment, and custom attributes. Support targeting rules (user in list, percentage, attribute match).
5. **Server-side evaluation.** Evaluate flags on the server, not the client. Client receives the decision, not the rules. This prevents rule leakage.

## Output Format
Flag definition schema, SDK integration, targeting rules, and cleanup process.

## Things to Avoid
- Nesting feature flags (combinatorial explosion)
- Flags in database queries or migrations
- Forgetting to remove old flags (flag debt)
` },
  { id: 'config-management', name: 'Configuration Management', category: 'coding', description: 'Design configuration systems with proper layering, validation, secrets handling, and environment management.', tags: ['config', 'environment', 'secrets', 'twelve-factor'], downloads: 1890, badge: '', date: '2026-02-28', content: `---
name: Configuration Management
trigger: When designing configuration or environment variable handling
version: 1.0.0
---

# Configuration Management

## Purpose
Manage application configuration cleanly across environments. Separate secrets from config, validate early, and fail fast on misconfiguration.

## Core Rules

1. **Layer configuration.** Defaults → config file → environment variables → CLI flags. Later layers override earlier ones. Document the precedence.
2. **Validate at startup.** Parse and validate all config when the app starts. Fail immediately with a clear message if required config is missing or invalid.
3. **Secrets are not config.** Secrets come from a secret manager (Vault, AWS Secrets Manager, .env for development). Never commit secrets. Never log them.
4. **Type your config.** Define a config schema with types and defaults. Use Zod, pydantic, or similar for validation. No stringly-typed config.
5. **Twelve-Factor App.** Environment variables for deployment-specific config. Config files for application defaults. No config in code.

## Output Format
Config schema definition, loading/validation logic, and per-environment setup guide.

## Things to Avoid
- Scattered config reads throughout the codebase (centralize in one module)
- Boolean string parsing bugs ("false" is truthy in JS)
- Config files with secrets committed to git
` },
  { id: 'ruby-patterns', name: 'Ruby & Rails Best Practices', category: 'coding', description: 'Write clean Ruby with proper OOP patterns, Rails conventions, and performance-conscious ActiveRecord usage.', tags: ['ruby', 'rails', 'activerecord', 'conventions'], downloads: 2010, badge: '', date: '2026-02-14', content: `---
name: Ruby & Rails Best Practices
trigger: When writing Ruby or Rails code
version: 1.0.0
---

# Ruby & Rails Best Practices

## Purpose
Write idiomatic Ruby and follow Rails conventions for maintainable, performant web applications.

## Core Rules

1. **Convention over configuration.** Follow Rails naming conventions (plural controllers, singular models). If Rails has a way to do it, use that way.
2. **Fat models, skinny controllers — but not too fat.** Extract business logic into service objects or concerns when models exceed 200 lines.
3. **Avoid N+1 queries.** Use includes() for eager loading. Use bullet gem to detect N+1s. Prefer joins for filtering, includes for displaying.
4. **Use scopes for query composition.** Named scopes chain cleanly and are reusable. Keep scope logic in the model, not scattered in controllers.
5. **Embrace Ruby idioms.** Use blocks, symbols, and enumerable methods. Prefer unless over if-not. Use &method(:name) for method references.

## Output Format
Ruby/Rails code following community style guide with proper separation of concerns.

## Things to Avoid
- Callbacks for business logic (use service objects)
- Raw SQL when ActiveRecord can express it
- Monkey-patching core classes
` },
  { id: 'php-modern', name: 'Modern PHP Patterns', category: 'coding', description: 'Write clean PHP 8+ code with typed properties, enums, fibers, and modern framework patterns.', tags: ['php', 'laravel', 'php8', 'modern-php'], downloads: 1780, badge: '', date: '2026-03-18', content: `---
name: Modern PHP Patterns
trigger: When writing PHP code
version: 1.0.0
---

# Modern PHP Patterns

## Purpose
Write modern PHP (8.1+) that leverages typed properties, enums, readonly classes, and fibers for clean, maintainable applications.

## Core Rules

1. **Strict types everywhere.** declare(strict_types=1) in every file. Type all parameters, return types, and properties. Use union types and intersection types.
2. **Enums for fixed sets.** Use native enums instead of class constants. Backed enums for database/API values. Methods on enums for behavior.
3. **Readonly for immutability.** Use readonly properties and readonly classes for DTOs and value objects. Constructor promotion for concise definitions.
4. **Match over switch.** match() is an expression with strict comparison and no fallthrough. Use it for mapping values.
5. **Named arguments for clarity.** Use named args when a function has multiple parameters of the same type, or when skipping optional parameters.

## Output Format
PHP code with strict types, proper namespacing, and PSR-12 formatting.

## Things to Avoid
- Using arrays for everything (use typed DTOs)
- Suppressing errors with @
- Mixed type when a union type works
` },
  { id: 'kotlin-patterns', name: 'Kotlin Idiomatic Patterns', category: 'coding', description: 'Write concise Kotlin with data classes, sealed hierarchies, coroutines, and extension functions.', tags: ['kotlin', 'android', 'coroutines', 'jvm'], downloads: 2190, badge: '', date: '2026-03-22', content: `---
name: Kotlin Idiomatic Patterns
trigger: When writing Kotlin code
version: 1.0.0
---

# Kotlin Idiomatic Patterns

## Purpose
Write concise, safe Kotlin leveraging null safety, data classes, sealed types, and coroutines for modern JVM and Android development.

## Core Rules

1. **Embrace null safety.** Use nullable types (?) explicitly. Smart casts with if/when checks. Use let/run/also for null-safe chains. Never use !! except in tests.
2. **Data classes for value types.** Auto-generated equals, hashCode, copy, and destructuring. Use for DTOs, events, and value objects.
3. **Sealed types for state.** Sealed classes/interfaces + when expressions for exhaustive state handling. Compiler enforces all cases are covered.
4. **Coroutines for async.** Use suspend functions, not callbacks. Structured concurrency with coroutineScope. Choose the right dispatcher: Dispatchers.IO for I/O, Default for CPU.
5. **Extension functions for readability.** Add methods to existing types without inheritance. Keep extensions stateless. Scope them to the file where they're used.

## Output Format
Idiomatic Kotlin with proper null handling, coroutine usage, and Kotlin-specific features.

## Things to Avoid
- Using Java patterns in Kotlin (e.g., static utility classes instead of top-level functions)
- Overusing extension functions (don't pollute every type)
- GlobalScope.launch (use structured concurrency)
` },
  { id: 'swift-patterns', name: 'Swift Modern Patterns', category: 'coding', description: 'Write clean Swift with protocol-oriented design, value types, structured concurrency, and SwiftUI patterns.', tags: ['swift', 'ios', 'swiftui', 'apple'], downloads: 2570, badge: '', date: '2026-02-02', content: `---
name: Swift Modern Patterns
trigger: When writing Swift code
version: 1.0.0
---

# Swift Modern Patterns

## Purpose
Write modern Swift using protocol-oriented programming, value semantics, structured concurrency (async/await), and SwiftUI best practices.

## Core Rules

1. **Value types by default.** Use structs over classes unless you need reference semantics or inheritance. Structs are thread-safe by default.
2. **Protocol-oriented design.** Define behavior with protocols. Use protocol extensions for default implementations. Prefer composition via protocols over class inheritance.
3. **Structured concurrency.** Use async/await and task groups instead of GCD. Actor types for thread-safe mutable state. MainActor for UI updates.
4. **Optionals with purpose.** Use guard let for early returns, if let for conditional execution, map/flatMap for transformations. Never force-unwrap in production.
5. **SwiftUI state management.** @State for local view state, @Binding for parent-child, @Observable for shared models. Keep views as thin as possible.

## Output Format
Swift code with proper access control, protocol conformances, and documentation markup.

## Things to Avoid
- Force unwrapping (!) in production code
- Massive view controllers or views
- Retain cycles in closures (use [weak self] or [unowned self])
` },
  { id: 'sql-fundamentals', name: 'SQL Query Writing', category: 'coding', description: 'Write correct, efficient SQL queries with proper JOINs, subqueries, CTEs, and window functions.', tags: ['sql', 'queries', 'database', 'joins'], downloads: 4230, badge: 'popular', date: '2026-01-18', content: `---
name: SQL Query Writing
trigger: When writing or optimizing SQL queries
version: 1.0.0
---

# SQL Query Writing

## Purpose
Write SQL queries that are correct, readable, and performant. SQL is the universal language of data — mastering it means writing queries that express complex business logic clearly while executing efficiently against millions of rows. This skill covers query structure, JOINs, window functions, CTEs, indexing strategies, query optimization, and the patterns that separate junior SQL from expert SQL.

## When to Trigger
- User needs to write or optimize SQL queries
- User is designing database queries for an application
- User needs complex aggregations, analytics, or reporting queries
- User is debugging slow queries or understanding execution plans
- User asks about JOINs, CTEs, window functions, or indexing

## Core Rules

1. **CTEs for readability.** Use WITH clauses to break complex queries into named, logical steps. Each CTE does one thing. Easier to debug, test, and optimize than nested subqueries. CTEs are also reusable within the same query.
2. **Explicit JOINs only.** Always use JOIN ... ON syntax, never comma-separated tables in FROM (implicit joins). Specify LEFT/INNER/FULL/CROSS explicitly — implicit INNER joins hide intent.
3. **Window functions for analytics.** ROW_NUMBER() for deduplication, RANK/DENSE_RANK for rankings, LAG/LEAD for row comparisons, SUM/AVG OVER for running totals and moving averages. These eliminate self-joins and correlated subqueries.
4. **Index awareness.** Know which columns are indexed. Write WHERE clauses on indexed columns. Avoid wrapping indexed columns in functions: WHERE YEAR(created_at) = 2026 kills the index — use WHERE created_at >= '2026-01-01'.
5. **Handle NULLs explicitly.** Use COALESCE for defaults, IS NULL / IS NOT NULL for checks. Remember: NULL = NULL is NULL (not TRUE), NULL in aggregations is skipped, NULL in ORDER BY sorts first or last depending on the database.
6. **EXPLAIN before deploying.** Run EXPLAIN ANALYZE on every query that will handle real data. Look for sequential scans on large tables, nested loops where hash joins would be better, and estimated vs actual row counts.
7. **Pagination with keyset, not OFFSET.** OFFSET scans and discards rows. WHERE id > last_seen_id ORDER BY id LIMIT 20 is O(1) regardless of page number. Use OFFSET only for small datasets.
8. **Aggregate with precision.** SUM of decimals, not floats. COUNT(DISTINCT column) when duplicates matter. GROUP BY all non-aggregated columns (don't rely on MySQL's partial grouping).
9. **Use EXISTS over IN for large subqueries.** EXISTS short-circuits on first match. IN materializes the full subquery result. For large subquery results, EXISTS is dramatically faster.
10. **Transaction isolation levels matter.** READ COMMITTED for most OLTP. SERIALIZABLE for financial operations. Understand phantom reads, dirty reads, and non-repeatable reads for your workload.

## Output Format
Formatted SQL with CTEs, proper indentation (keywords aligned), meaningful column aliases, and comments for complex business logic. Include EXPLAIN plan for optimization queries.

## Examples

### Example 1: Analytics with Window Functions
\\\`\\\`\\\`sql
WITH monthly_sales AS (
  SELECT
    seller_id,
    DATE_TRUNC('month', sold_at) AS month,
    SUM(amount) AS total_sales
  FROM orders
  WHERE sold_at >= '2026-01-01'
  GROUP BY seller_id, DATE_TRUNC('month', sold_at)
)
SELECT
  seller_id,
  month,
  total_sales,
  LAG(total_sales) OVER (PARTITION BY seller_id ORDER BY month) AS prev_month,
  ROUND(100.0 * (total_sales - LAG(total_sales) OVER (PARTITION BY seller_id ORDER BY month))
    / NULLIF(LAG(total_sales) OVER (PARTITION BY seller_id ORDER BY month), 0), 1) AS growth_pct
FROM monthly_sales
ORDER BY seller_id, month;
\\\`\\\`\\\`

## Advanced Techniques
- **Recursive CTEs** — for hierarchical data (org charts, category trees, bill of materials): WITH RECURSIVE tree AS (...)
- **LATERAL joins** — correlated subquery in FROM clause; access columns from preceding tables in the JOIN
- **Partial indexes** — CREATE INDEX ... WHERE active = true for indexes that only cover a subset of rows
- **GROUPING SETS / CUBE / ROLLUP** — multiple aggregation levels in a single query for reporting

## Common Mistakes
- SELECT * in production queries — wastes I/O and network bandwidth; select only columns you need
- Correlated subqueries when JOINs or window functions work — correlated subqueries execute once per row
- Implicit type conversions in WHERE clauses — comparing a string column to an integer silently casts and kills index usage
- N+1 queries from application code — batch queries or use JOINs to fetch related data in one query
- Missing indexes on foreign keys — JOIN performance depends on indexed join columns
- Not using parameterized queries — string concatenation enables SQL injection; always use prepared statements
` },
  { id: 'data-structures', name: 'Data Structure Selection Guide', category: 'coding', description: 'Choose the right data structure based on access patterns, time complexity requirements, and memory constraints.', tags: ['data-structures', 'algorithms', 'complexity', 'performance'], downloads: 3670, badge: '', date: '2026-01-22', content: `---
name: Data Structure Selection Guide
trigger: When choosing a data structure for a problem
version: 1.0.0
---

# Data Structure Selection Guide

## Purpose
Select the optimal data structure based on your access patterns. The right choice makes the difference between O(1) and O(n) operations.

## Core Rules

1. **HashMap for key lookups.** O(1) average for get/set/delete. Use when you need fast lookups by key. Watch for hash collisions in adversarial inputs.
2. **Array/Vector for sequential access.** O(1) index access, O(1) amortized append. Use when order matters and access is by position.
3. **Heap for priority access.** O(log n) insert and extract-min/max. Use for scheduling, top-K problems, and priority queues.
4. **Tree for sorted operations.** BST/Red-Black/B-Tree for O(log n) insert, delete, and range queries. Use when you need sorted order and fast updates.
5. **Graph for relationships.** Adjacency list for sparse graphs, adjacency matrix for dense. Choose based on edge density and query patterns.

## Output Format
Recommended data structure with complexity analysis and comparison to alternatives.

## Things to Avoid
- Using a list when a set would eliminate duplicates
- Linked lists for random access
- Sorting repeatedly when a heap maintains order incrementally
` },
  { id: 'interviewing-coding', name: 'Coding Interview Preparation', category: 'coding', description: 'Approach coding interviews systematically with structured problem-solving, communication, and optimization strategies.', tags: ['interviews', 'leetcode', 'problem-solving', 'career'], downloads: 6780, badge: 'popular', date: '2026-01-02', content: `---
name: Coding Interview Preparation
trigger: When preparing for or practicing coding interviews
version: 1.0.0
---

# Coding Interview Preparation

## Purpose
Approach coding interviews methodically. Demonstrate not just coding ability but problem-solving process, communication, and ability to optimize.

## Core Rules

1. **Clarify before coding.** Ask about input size, constraints, edge cases, and expected output format. This shows thoroughness and avoids wrong assumptions.
2. **State the brute force first.** Always mention the naive approach and its complexity. Then optimize. Interviewers want to see your thinking progression.
3. **Talk through your approach.** Explain before writing code. State the data structures you'll use and why. The interviewer evaluates your thought process.
4. **Write clean code.** Use meaningful variable names, handle edge cases, and structure code into helper functions. Treat it like production code.
5. **Test with examples.** Walk through your code with a concrete example after writing it. Check edge cases: empty input, single element, duplicates.

## Output Format
Problem analysis, approach explanation, coded solution, complexity analysis, and test walkthrough.

## Things to Avoid
- Jumping into code without a plan
- Going silent while thinking (talk through it)
- Ignoring the interviewer's hints
` },
  { id: 'open-source-contrib', name: 'Open Source Contribution', category: 'coding', description: 'Contribute to open source projects effectively — from finding good first issues to writing PRs that get merged.', tags: ['open-source', 'github', 'community', 'contribution'], downloads: 1560, badge: '', date: '2026-03-28', content: `---
name: Open Source Contribution
trigger: When contributing to or starting open source projects
version: 1.0.0
---

# Open Source Contribution

## Purpose
Contribute to open source in a way that gets your PRs merged and builds your reputation. Understand project norms, communication, and code standards.

## Core Rules

1. **Read before writing.** Read CONTRIBUTING.md, recent PRs, and issue discussions. Understand the project's conventions, test requirements, and review process.
2. **Start with good first issues.** Look for 'good first issue' or 'help wanted' labels. Documentation fixes and test additions are great entry points.
3. **One change per PR.** Keep PRs focused and small. Link to the issue. Explain what changed and why in the PR description.
4. **Match the project's style.** Follow existing code style, commit conventions, and test patterns. Don't introduce new patterns or tools without discussion.
5. **Respond to reviews promptly.** Address all comments. If you disagree, explain why respectfully. Maintainers know the codebase context you don't.

## Output Format
PR with clear description, linked issue, tests, and changelog entry (if required).

## Things to Avoid
- Opening a PR without checking if someone is already working on the issue
- Reformatting files you didn't change
- Arguing with maintainers about style choices
` },
  { id: 'package-publishing', name: 'Package Publishing', category: 'coding', description: 'Publish packages to npm, PyPI, crates.io, or Maven with proper versioning, CI/CD, and documentation.', tags: ['publishing', 'npm', 'pypi', 'packages'], downloads: 1430, badge: '', date: '2026-03-30', content: `---
name: Package Publishing
trigger: When publishing a library or package to a registry
version: 1.0.0
---

# Package Publishing

## Purpose
Publish packages that are easy to install, well-documented, and properly versioned. Automate the release process for consistency.

## Core Rules

1. **Semantic versioning.** MAJOR for breaking changes, MINOR for features, PATCH for fixes. Document breaking changes clearly in CHANGELOG.md.
2. **Minimal package contents.** Include only necessary files. Use .npmignore, MANIFEST.in, or Cargo.toml [package] includes. Keep the download size small.
3. **README as landing page.** Installation, quick start, API overview, link to full docs. Show a working example in under 10 lines.
4. **Automate releases.** Use GitHub Actions or similar. Tag triggers publish. Auto-generate changelog from conventional commits. Never publish manually.
5. **Test against multiple versions.** CI matrix for supported language/runtime versions. Define the minimum version and test it explicitly.

## Output Format
Package manifest, release workflow, README template, and CHANGELOG format.

## Things to Avoid
- Publishing without tests
- Breaking changes in minor/patch versions
- Including test files, docs source, or dev configs in the published package
` },
  { id: 'naming-conventions', name: 'Naming Conventions Guide', category: 'coding', description: 'Name variables, functions, classes, and files consistently using language-specific conventions and domain-driven clarity.', tags: ['naming', 'conventions', 'readability', 'style'], downloads: 2890, badge: '', date: '2026-01-28', content: `---
name: Naming Conventions Guide
trigger: When naming code elements or establishing naming standards
version: 1.0.0
---

# Naming Conventions Guide

## Purpose
Good names are the best documentation. Choose names that reveal intent, follow language conventions, and scale with codebase growth.

## Core Rules

1. **Names reveal intent.** isActive over flag, calculateTotalPrice over calc, UserRepository over DataHandler. If you need a comment to explain the name, the name is wrong.
2. **Follow language conventions.** camelCase in JS/Java, snake_case in Python/Ruby, PascalCase for classes/types, UPPER_SNAKE for constants. Match the ecosystem.
3. **Scope determines length.** Loop variable: i. Local variable: user. Function: getUsersByDepartment. Class: HttpRequestHandler. Longer scope = longer name.
4. **Boolean names are questions.** isValid, hasPermission, canEdit, shouldRetry. The code reads like English: if (user.isActive).
5. **Collections are plural.** users not userList. Map names describe the mapping: userById, pricePerItem.

## Output Format
Naming guidelines with examples for each code element type in the project's primary language.

## Things to Avoid
- Hungarian notation (strName, intCount) — types belong in the type system
- Single-letter names outside tiny scopes
- Generic names (data, info, temp, result) when specific names exist
` },
  { id: 'memory-management', name: 'Memory Management', category: 'coding', description: 'Understand and optimize memory usage — allocation, garbage collection, leaks, and profiling across languages.', tags: ['memory', 'gc', 'leaks', 'performance'], downloads: 1870, badge: '', date: '2026-02-16', content: `---
name: Memory Management
trigger: When debugging memory issues or optimizing memory usage
version: 1.0.0
---

# Memory Management

## Purpose
Understand how memory works in your language and runtime. Detect leaks, reduce allocations, and use memory efficiently.

## Core Rules

1. **Know your runtime.** GC languages (Java, JS, Python): understand generational GC, finalization, and GC pauses. Manual (C/C++): RAII, smart pointers. Ownership (Rust): borrow checker.
2. **Profile before optimizing.** Use memory profilers (heaptrack, -Xmx + jmap, Chrome DevTools heap snapshot, tracemalloc). Identify what's consuming memory.
3. **Detect leaks.** Leaks in GC languages = unintentional references (closures, event listeners, caches without eviction). In manual languages = allocated without freed.
4. **Reduce allocation pressure.** Reuse objects, use object pools for hot paths, prefer stack allocation over heap. Avoid creating garbage in tight loops.
5. **Right-size data structures.** Pre-allocate collections when size is known. Use appropriate types (int32 vs int64, ArrayList vs LinkedList).

## Output Format
Memory profile analysis, leak identification, and optimization recommendations with expected impact.

## Things to Avoid
- Caching everything without size limits or eviction
- Premature memory optimization
- Ignoring GC logs in production
` },
  { id: 'dsl-design', name: 'Domain-Specific Language Design', category: 'coding', description: 'Design internal and external DSLs that make domain experts productive without exposing implementation complexity.', tags: ['dsl', 'language-design', 'abstraction', 'domain'], downloads: 890, badge: '', date: '2026-04-05', content: `---
name: Domain-Specific Language Design
trigger: When designing a configuration language or domain-specific API
version: 1.0.0
---

# Domain-Specific Language Design

## Purpose
Design DSLs that let domain experts express complex logic clearly. Internal DSLs leverage the host language; external DSLs need parsers.

## Core Rules

1. **Internal DSL first.** Use the host language's features (fluent APIs, builder pattern, operator overloading) before building a parser. Lower barrier, better tooling.
2. **Design for the reader.** DSL code should read like the domain expert describes the problem. Test by showing non-programmers and asking if it makes sense.
3. **Limit the vocabulary.** A DSL with 50 keywords is too complex. Keep it small and composable. Users combine primitives rather than memorize a large API.
4. **Error messages for domain users.** Parse errors should reference domain concepts, not grammar rules. "Expected a date after 'due'" not "Unexpected token at line 5."
5. **Escape hatch to the host.** Allow users to drop into the host language when the DSL can't express something. Avoid the DSL becoming a prison.

## Output Format
DSL grammar/API design, example expressions, and error handling strategy.

## Things to Avoid
- Building a general-purpose language (keep it domain-specific)
- No validation or unhelpful error messages
- Turing-complete DSLs (complexity explosion)
` },
  { id: 'semantic-versioning', name: 'Semantic Versioning Strategy', category: 'coding', description: 'Apply semver correctly with clear breaking change detection, version bumping, and changelog generation.', tags: ['semver', 'versioning', 'releases', 'changelog'], downloads: 1540, badge: '', date: '2026-03-08', content: `---
name: Semantic Versioning Strategy
trigger: When determining version numbers or managing releases
version: 1.0.0
---

# Semantic Versioning Strategy

## Purpose
Version your software so consumers know exactly what to expect. Semantic versioning communicates compatibility at a glance.

## Core Rules

1. **MAJOR.MINOR.PATCH.** MAJOR: breaking API changes. MINOR: backwards-compatible features. PATCH: backwards-compatible bug fixes. No exceptions.
2. **What counts as breaking.** Removing a public function, changing a return type, renaming a parameter, changing default behavior, dropping a supported platform.
3. **Pre-release versions.** Use 1.0.0-alpha.1, 1.0.0-beta.1, 1.0.0-rc.1 for pre-release. These sort correctly and signal stability level.
4. **Changelog from commits.** Use conventional commits (feat:, fix:, BREAKING CHANGE:). Auto-generate CHANGELOG.md. Group by type.
5. **0.x.y is unstable.** Anything can change in 0.x. Use this during early development. Commit to semver stability at 1.0.0.

## Output Format
Version bump recommendation with justification, changelog entries, and migration guide for breaking changes.

## Things to Avoid
- Breaking changes in minor versions
- Jumping versions for marketing (v2.0 because it sounds bigger)
- Changelog entries that say "various bug fixes"
` },
  { id: 'pair-programming', name: 'Pair Programming Guide', category: 'coding', description: 'Practice effective pair programming with clear roles, rotation, and communication patterns for maximum knowledge transfer.', tags: ['pairing', 'collaboration', 'knowledge-sharing', 'teamwork'], downloads: 1220, badge: '', date: '2026-02-27', content: `---
name: Pair Programming Guide
trigger: When pair programming or establishing pairing practices
version: 1.0.0
---

# Pair Programming Guide

## Purpose
Make pair programming productive and enjoyable. Clear roles, regular rotation, and good communication turn pairing from exhausting to effective.

## Core Rules

1. **Driver and Navigator roles.** Driver writes code and thinks tactically. Navigator reviews, thinks strategically, and catches issues. Switch every 25-30 minutes.
2. **Think out loud.** Both partners verbalize their thoughts. Navigator explains the approach before the driver implements. This is how knowledge transfers.
3. **Ping-pong for TDD.** One writes a failing test, the other makes it pass and writes the next failing test. Natural role switching built into the workflow.
4. **Take breaks.** Pairing is intense. Break every 45-60 minutes. Solo time between sessions for deep thinking and recharging.
5. **Pair across experience levels.** Senior-junior pairing transfers knowledge. Peer pairing catches different kinds of bugs. Rotate pairs regularly.

## Output Format
Pairing session structure, role descriptions, and retrospective template.

## Things to Avoid
- One person dominating the keyboard
- Pairing on trivial tasks where solo work is faster
- Pairing all day every day (fatigue ruins quality)
` },
  { id: 'code-kata', name: 'Code Kata & Practice', category: 'coding', description: 'Structure deliberate practice sessions with kata, exercises, and challenges that build specific programming skills.', tags: ['practice', 'kata', 'learning', 'skill-building'], downloads: 1650, badge: '', date: '2026-03-14', content: `---
name: Code Kata & Practice
trigger: When designing coding practice exercises or learning plans
version: 1.0.0
---

# Code Kata & Practice

## Purpose
Structure coding practice to build specific skills. Katas are small, focused exercises repeated until the technique is automatic.

## Core Rules

1. **Focus on one skill per kata.** TDD workflow, refactoring to patterns, keyboard shortcuts, a new language feature. Practicing everything at once builds nothing.
2. **Repeat, don't just solve.** Do the same kata multiple ways. Time yourself. Compare approaches. The goal is fluency, not just correctness.
3. **Constrain for growth.** No mouse, no IDE autocomplete, immutables only, no if statements — constraints force creative solutions and new techniques.
4. **Review and reflect.** After each kata, note what was hard, what you learned, and what to try differently. Deliberate practice requires reflection.
5. **Progressive difficulty.** Start with fundamentals (FizzBuzz, string manipulation). Progress to patterns (Observer, Strategy implementation). Then system design (build a cache, build a queue).

## Output Format
Kata description, constraints, example solution approaches, and reflection prompts.

## Things to Avoid
- Solving and moving on without reflection
- Only practicing problems you're already good at
- Comparing speed with others instead of tracking personal growth
` },
  { id: 'competitive-programming', name: 'Competitive Programming', category: 'coding', description: 'Master competitive programming patterns — graph algorithms, DP, number theory, and geometry for contests.', tags: ['competitive', 'algorithms', 'contests', 'olympiad'], downloads: 1340, badge: '', date: '2026-04-02', content: `---
name: Competitive Programming
trigger: When solving competitive programming problems
version: 1.0.0
---

# Competitive Programming

## Purpose
Solve competitive programming problems efficiently. Recognize patterns, choose the right algorithm, and implement quickly under time pressure.

## Core Rules

1. **Read all problems first.** Scan all problems, sort by expected difficulty. Solve the easiest first to build confidence and time margin.
2. **Identify the pattern.** Sliding window, two pointers, binary search on answer, BFS/DFS, DP on intervals, segment tree, union-find. Name the pattern before coding.
3. **Precompute what you can.** Prefix sums, factorials, prime sieves, LCA preprocessing. Precomputation converts O(n) queries to O(1).
4. **Watch the constraints.** n ≤ 10^3: O(n³) ok. n ≤ 10^5: O(n log n). n ≤ 10^7: O(n). Constraints tell you the expected complexity.
5. **Template library.** Maintain tested templates for: segment tree, BIT, Dijkstra, Kruskal, LCA, FFT, modular arithmetic. Don't re-derive in contest.

## Output Format
Problem classification, approach, complexity analysis, and optimized implementation.

## Things to Avoid
- Overcomplicating when a simpler approach fits the constraints
- Debugging without test cases
- Spending too long on one problem
` },
  { id: 'graphql-api', name: 'GraphQL API Design', category: 'coding', description: 'Design GraphQL schemas with proper types, resolvers, pagination, error handling, and performance optimization.', tags: ['graphql', 'api', 'schema', 'resolvers'], downloads: 2680, badge: '', date: '2026-02-06', content: `---
name: GraphQL API Design
trigger: When designing or implementing a GraphQL API
version: 1.0.0
---

# GraphQL API Design

## Purpose
Design GraphQL APIs that are intuitive, performant, and maintainable. Proper schema design prevents N+1 queries and over-fetching.

## Core Rules

1. **Schema-first design.** Write the schema SDL before resolvers. Design from the client's perspective — what data do they need in what shape?
2. **Relay-style pagination.** Use connections with edges and pageInfo for paginated lists. cursor-based, not offset-based. Supports infinite scroll.
3. **Mutations return the affected object.** createUser returns User, not just an ID. Include errors in the payload type, not just top-level errors.
4. **DataLoader for batching.** Use DataLoader to batch and cache database lookups within a single request. Solves the N+1 problem.
5. **Input types for mutations.** Use input types for mutation arguments. This keeps the schema clean and enables easier versioning.

## Output Format
GraphQL schema, resolver implementations, DataLoader setup, and query examples.

## Things to Avoid
- Exposing database schema directly as GraphQL schema
- Deeply nested queries without depth limiting
- No rate limiting or query complexity analysis
` },
  { id: 'websocket-patterns', name: 'WebSocket Communication', category: 'coding', description: 'Implement reliable WebSocket communication with proper connection management, heartbeats, and reconnection logic.', tags: ['websocket', 'real-time', 'streaming', 'communication'], downloads: 2140, badge: '', date: '2026-02-19', content: `---
name: WebSocket Communication
trigger: When implementing WebSocket-based real-time features
version: 1.0.0
---

# WebSocket Communication

## Purpose
Build reliable real-time communication with WebSockets. Handle connection lifecycle, reconnection, and message delivery guarantees.

## Core Rules

1. **Heartbeat mechanism.** Send ping/pong every 30 seconds. Detect dead connections within 90 seconds. Client and server both participate.
2. **Automatic reconnection.** Exponential backoff: 1s, 2s, 4s, 8s... max 30s. Include jitter. Resume subscriptions after reconnection.
3. **Message format.** JSON with type field for routing. Include message ID for deduplication. Separate command and event message types.
4. **Authentication on connect.** Send auth token in the initial handshake or first message. Validate server-side. Close connection on auth failure.
5. **Graceful degradation.** Fall back to long-polling if WebSocket fails. Detect environment constraints (proxies, firewalls) and adapt.

## Output Format
Connection manager class, message protocol, and event handler setup.

## Things to Avoid
- Sending messages without checking connection state
- No reconnection logic (connections will drop)
- Unbounded message buffers
` },
  { id: 'event-driven', name: 'Event-Driven Architecture', category: 'coding', description: 'Design event-driven systems with proper event schemas, ordering guarantees, and eventual consistency patterns.', tags: ['events', 'architecture', 'messaging', 'async'], downloads: 2310, badge: '', date: '2026-02-24', content: `---
name: Event-Driven Architecture
trigger: When designing event-driven or message-based systems
version: 1.0.0
---

# Event-Driven Architecture

## Purpose
Design systems that communicate through events. Decouple producers from consumers for scalability, resilience, and flexibility.

## Core Rules

1. **Events are facts, not commands.** Events describe what happened (OrderPlaced), not what to do (PlaceOrder). Past tense naming. Immutable once published.
2. **Schema registry.** Version your event schemas. Use backward-compatible evolution (add fields, don't remove). Schema registry validates at publish time.
3. **Idempotent consumers.** Events may be delivered more than once. Design handlers to be idempotent using event IDs and deduplication windows.
4. **Choose ordering guarantees.** Per-partition ordering is sufficient for most cases. Total ordering is expensive. Partition by entity ID for entity-level ordering.
5. **Dead letter queues.** Route failed messages to a DLQ. Monitor DLQ size. Build tooling to replay or inspect failed events.

## Output Format
Event schema, topic/queue design, producer/consumer code, and failure handling strategy.

## Things to Avoid
- Events that reference mutable external state
- Synchronous calls hidden inside event handlers
- No monitoring of consumer lag
` },
  { id: 'microservices-patterns', name: 'Microservices Design Patterns', category: 'coding', description: 'Design microservices with proper boundaries, communication patterns, data ownership, and operational readiness.', tags: ['microservices', 'architecture', 'distributed', 'patterns'], downloads: 3450, badge: '', date: '2026-01-14', content: `---
name: Microservices Design Patterns
trigger: When designing or decomposing into microservices
version: 1.0.0
---

# Microservices Design Patterns

## Purpose
Design microservices with proper boundaries, independent deployability, and resilient communication. Microservices are a trade — you exchange monolith complexity for distributed systems complexity. The benefits (independent deployment, team autonomy, technology flexibility) are real but so are the costs (network latency, data consistency, operational overhead). This skill covers when microservices make sense, how to draw boundaries, communication patterns, and the operational requirements for success.

## When to Trigger
- User is designing a new system and considering microservices
- User needs to decompose a monolith into services
- User is choosing communication patterns between services
- User is dealing with microservice challenges (data consistency, latency, debugging)
- User asks about service boundaries, API gateways, or service mesh

## Core Rules

1. **Bounded context = service boundary.** Each service owns one bounded context from domain-driven design. If two teams don't need to coordinate releases, they're separate services. When in doubt, keep things together — it's easier to split than to merge.
2. **Database per service.** Each service owns its data store. No shared databases — ever. Cross-service data access only through APIs or events. This is the hardest rule and the most important.
3. **Synchronous for queries, async for commands.** GET data via HTTP/gRPC (synchronous). Trigger state changes via events (asynchronous). This prevents temporal coupling — service A doesn't need service B to be up to accept a command.
4. **API gateway for external clients.** Single entry point for routing, authentication, rate limiting, and request aggregation. Internal services communicate directly via service mesh (Istio, Linkerd).
5. **Each service is operationally independent.** Own CI/CD pipeline, own monitoring, own alerts, own on-call rotation. If you can't deploy service A without also deploying service B, it's a distributed monolith, not microservices.
6. **Start with a monolith.** Build a modular monolith first. Extract services when you have a clear need: independent scaling, independent deployment, or different technology requirements. Premature decomposition creates a distributed monolith.
7. **Saga pattern for distributed transactions.** When a business process spans multiple services, use a saga: a sequence of local transactions coordinated by events. Each step has a compensating action for rollback.
8. **Circuit breakers for resilience.** When a downstream service fails, stop sending requests (open circuit). Periodically try one request (half-open). If it succeeds, resume (closed). Prevents cascading failures.
9. **Observability is mandatory.** Distributed tracing (Jaeger, Zipkin), centralized logging (ELK), metrics (Prometheus), and health checks. Without these, debugging a distributed system is impossible.
10. **Contract testing between services.** Use consumer-driven contract tests (Pact) to verify API compatibility between services without E2E tests. Breaks are caught before deployment.

## Output Format
Service boundary diagram with data ownership, API contracts (OpenAPI/protobuf), event schemas, communication patterns, and deployment architecture.

## Examples

### Example 1: E-Commerce Service Boundaries
\\\`\\\`\\\`
┌─────────────┐  HTTP   ┌──────────────┐  Event  ┌─────────────┐
│   Orders    │◄───────►│   Products   │────────►│  Inventory  │
│  (Postgres) │         │  (Postgres)  │         │   (Redis)   │
└──────┬──────┘         └──────────────┘         └─────────────┘
       │ Event: OrderPlaced
       ▼
┌─────────────┐
│  Payments   │
│  (Stripe)   │
└─────────────┘
\\\`\\\`\\\`

## Advanced Techniques
- **Event sourcing** — store events as the source of truth; rebuild state by replaying events; natural audit trail
- **CQRS** — separate read and write models; optimize each independently for its access patterns
- **Sidecar pattern** — deploy cross-cutting concerns (logging, auth, encryption) as a sidecar container alongside each service

## Common Mistakes
- Distributed monolith — services that must deploy together defeat the entire purpose
- Chatty inter-service communication — if services make 10 calls to render one page, the boundaries are wrong
- Starting with microservices before understanding the domain — wrong boundaries are expensive to fix
- No distributed tracing — debugging request flows across 10 services without tracing is nearly impossible
- Shared libraries that couple services — version shared code carefully or duplicate it
` },
  { id: 'cron-job-design', name: 'Cron Job & Scheduled Task Design', category: 'coding', description: 'Design reliable scheduled tasks with proper locking, idempotency, monitoring, and failure recovery.', tags: ['cron', 'scheduling', 'automation', 'background-jobs'], downloads: 1650, badge: '', date: '2026-03-16', content: `---
name: Cron Job & Scheduled Task Design
trigger: When implementing scheduled or recurring tasks
version: 1.0.0
---

# Cron Job & Scheduled Task Design

## Purpose
Build reliable scheduled tasks that run correctly, don't overlap, and are easy to monitor and debug.

## Core Rules

1. **Idempotent execution.** If a job runs twice for the same period, the result should be identical. Use watermarks, not wall clock time, for processing windows.
2. **Distributed locking.** In multi-instance deployments, use a lock (Redis, database advisory lock) to ensure only one instance runs the job.
3. **Monitor every run.** Log start time, end time, items processed, errors. Alert on: missed runs, runs exceeding duration threshold, error rate.
4. **Overlap prevention.** If the previous run hasn't finished, skip or queue the current run. Never let runs pile up.
5. **Graceful shutdown.** Handle SIGTERM. Finish the current unit of work, checkpoint progress, then exit. The next run continues from the checkpoint.

## Output Format
Job implementation with locking, monitoring, error handling, and deployment configuration.

## Things to Avoid
- Jobs that assume exact timing (cron can be delayed)
- No alerting for failed or missed runs
- Long-running jobs without progress checkpointing
` },
  { id: 'ab-testing-code', name: 'A/B Test Implementation', category: 'coding', description: 'Implement A/B tests with proper randomization, consistent bucketing, and clean experiment lifecycle management.', tags: ['ab-testing', 'experimentation', 'feature-flags', 'statistics'], downloads: 1890, badge: '', date: '2026-03-04', content: `---
name: A/B Test Implementation
trigger: When implementing A/B tests or experimentation infrastructure
version: 1.0.0
---

# A/B Test Implementation

## Purpose
Implement A/B tests that produce statistically valid results. Proper randomization, consistent assignment, and clean instrumentation.

## Core Rules

1. **Consistent bucketing.** Hash user ID + experiment name to assign variants. Same user always sees the same variant. Never re-randomize mid-experiment.
2. **Mutual exclusion for conflicting experiments.** Use experiment layers. Users in one experiment in a layer are excluded from others in that layer.
3. **Instrument both sides.** Log exposure events (when the user actually sees the variant) and outcome events. Exposure != assignment.
4. **Feature flag integration.** Experiments are time-limited feature flags. Auto-cleanup: promote winning variant to default, remove losing code.
5. **Guardrail metrics.** Track safety metrics (error rate, latency, crash rate) alongside experiment metrics. Auto-shut-down if guardrails are breached.

## Output Format
Experiment configuration, bucketing logic, event tracking, and analysis query templates.

## Things to Avoid
- Peeking at results before sufficient sample size
- Multiple concurrent changes to the same user flow
- No way to force a variant for debugging
` },
  { id: 'code-security-review', name: 'Security-Focused Code Review', category: 'coding', description: 'Review code for security vulnerabilities — injection, auth flaws, data exposure, and cryptographic misuse.', tags: ['security', 'code-review', 'vulnerabilities', 'owasp'], downloads: 3210, badge: '', date: '2026-01-24', content: `---
name: Security-Focused Code Review
trigger: When reviewing code for security issues
version: 1.0.0
---

# Security-Focused Code Review

## Purpose
Systematically review code for security vulnerabilities. Check for OWASP Top 10 issues, auth flaws, and data handling problems.

## Core Rules

1. **Input validation at every boundary.** Check all user input, API parameters, file uploads, headers. Validate type, length, format, range. Reject, don't sanitize.
2. **Parameterized queries always.** Never concatenate user input into SQL, LDAP, or OS commands. Use parameterized queries, ORMs, or prepared statements.
3. **Authentication and authorization.** Verify auth on every endpoint. Check authorization for the specific resource, not just "is logged in." IDOR is the most common auth flaw.
4. **Sensitive data handling.** PII encrypted at rest and in transit. Passwords hashed with bcrypt/argon2. API keys not in code. Logs redacted.
5. **Dependency vulnerabilities.** Check for known CVEs in dependencies. Pin versions. Update promptly for security patches.

## Output Format
Security review checklist, findings with severity ratings (Critical/High/Medium/Low), and remediation guidance.

## Things to Avoid
- Custom cryptography implementations
- Security through obscurity
- Storing secrets in environment variables without encryption
` },
  { id: 'env-variables', name: 'Environment Variable Management', category: 'coding', description: 'Manage environment variables securely across development, staging, and production with proper tooling.', tags: ['env', 'config', 'secrets', 'deployment'], downloads: 2450, badge: '', date: '2026-02-09', content: `---
name: Environment Variable Management
trigger: When managing environment variables or application secrets
version: 1.0.0
---

# Environment Variable Management

## Purpose
Handle environment-specific configuration and secrets consistently across development and production environments.

## Core Rules

1. **.env for development only.** Use .env files locally. Never commit .env files (add to .gitignore). Use .env.example with placeholder values as documentation.
2. **Type-safe access.** Parse and validate env vars at startup. Convert strings to proper types (numbers, booleans, URLs). Fail fast on missing required vars.
3. **Secrets via secret manager.** Production secrets from AWS Secrets Manager, Vault, GCP Secret Manager. Not env vars on the host. Rotate without redeploy.
4. **Environment naming convention.** Prefix by service: APP_DATABASE_URL, APP_REDIS_URL. Consistent naming prevents conflicts in shared environments.
5. **Document every variable.** .env.example lists every variable with: description, type, default value, whether required, example value.

## Output Format
.env.example file, configuration loading module, and documentation for each variable.

## Things to Avoid
- Committing .env files to version control
- Using env vars for complex data structures (use config files)
- Relying on env vars being set without validation
` },
  { id: 'code-generation', name: 'Code Generation & Scaffolding', category: 'coding', description: 'Build code generators and scaffolding tools that produce consistent, standards-compliant boilerplate.', tags: ['codegen', 'scaffolding', 'templates', 'automation'], downloads: 1560, badge: '', date: '2026-03-26', content: `---
name: Code Generation & Scaffolding
trigger: When building code generators or project scaffolding
version: 1.0.0
---

# Code Generation & Scaffolding

## Purpose
Automate repetitive code creation while maintaining consistency. Good generators save hours and prevent copy-paste mistakes.

## Core Rules

1. **Template-driven generation.** Use a template engine (Handlebars, Jinja2, EJS) with well-structured templates. Separate template from generation logic.
2. **Generate from a single source of truth.** OpenAPI specs generate API clients, database schema generates models, Protobuf generates types. One definition, many outputs.
3. **Generated code should be readable.** Add a header comment marking it as generated. Format the output properly. Never edit generated files — regenerate instead.
4. **Incremental generation.** Don't overwrite custom code. Use partial generation (generate base class, user extends it) or merge strategies.
5. **Include the generator in the repo.** The generation script and templates live alongside the generated code. Anyone can regenerate after changing templates.

## Output Format
Template files, generator script, configuration, and usage instructions.

## Things to Avoid
- Generated code that's impossible to read or debug
- Generators without documentation on how to customize output
- Generating code that immediately needs manual editing
` },
  { id: 'type-systems', name: 'Type System Design', category: 'coding', description: 'Leverage type systems to encode business rules, prevent bugs, and make invalid states unrepresentable.', tags: ['types', 'type-safety', 'domain-modeling', 'correctness'], downloads: 1340, badge: '', date: '2026-04-08', content: `---
name: Type System Design
trigger: When designing types to model domain concepts
version: 1.0.0
---

# Type System Design

## Purpose
Use types to make illegal states unrepresentable. Well-designed types catch bugs at compile time and serve as executable documentation.

## Core Rules

1. **Newtype for domain concepts.** Don't use raw string for Email, UserId, Currency. Wrap in a type that validates on construction. This prevents mix-ups.
2. **Discriminated unions for states.** Model state machines with tagged unions. Each state carries only its valid data. No optional fields for "sometimes present" data.
3. **Parse, don't validate.** Convert untyped data into typed data at the boundary. After parsing, the type guarantees validity throughout the system.
4. **Phantom types for compile-time tags.** Use type parameters that don't appear in the value to distinguish logical categories (e.g., Sanitized<string> vs Raw<string>).
5. **Builder pattern for complex construction.** When an object has many required fields, use a builder that enforces completeness at compile time.

## Output Format
Type definitions with constructors that enforce invariants, and usage examples showing compile-time safety.

## Things to Avoid
- Stringly-typed code (using strings for everything)
- Optional fields when a union type is clearer
- Types that can be constructed in invalid states
` },
  { id: 'protobuf-grpc', name: 'Protocol Buffers & gRPC', category: 'coding', description: 'Design efficient Protocol Buffer schemas and gRPC services with proper versioning and streaming patterns.', tags: ['protobuf', 'grpc', 'rpc', 'serialization'], downloads: 1780, badge: '', date: '2026-03-06', content: `---
name: Protocol Buffers & gRPC
trigger: When designing Protocol Buffer schemas or gRPC services
version: 1.0.0
---

# Protocol Buffers & gRPC

## Purpose
Design efficient, evolvable Protocol Buffer schemas and gRPC services for high-performance inter-service communication.

## Core Rules

1. **Schema evolution rules.** Never change field numbers. Never reuse deleted field numbers (use reserved). Add new fields with new numbers. This maintains backward compatibility.
2. **Use well-known types.** google.protobuf.Timestamp for times, Duration for intervals, Struct for dynamic JSON, Any for polymorphism. Don't reinvent these.
3. **Service design.** One service per bounded context. Use server streaming for feeds, client streaming for uploads, bidirectional for real-time.
4. **Error handling with status codes.** Use gRPC status codes properly: NOT_FOUND, INVALID_ARGUMENT, PERMISSION_DENIED. Include error details in metadata.
5. **Field naming.** snake_case for proto fields (auto-converted to language conventions). Descriptive names — created_at_millis not ts.

## Output Format
.proto file with service definition, message types, and client usage examples.

## Things to Avoid
- Breaking changes to field numbers or types
- Using string for everything (use enums, timestamps, etc.)
- Services with too many RPCs (split by domain)
` },
  { id: 'elixir-patterns', name: 'Elixir & OTP Patterns', category: 'coding', description: 'Write robust Elixir applications using GenServer, Supervisor trees, and OTP patterns for fault-tolerant systems.', tags: ['elixir', 'otp', 'erlang', 'fault-tolerance'], downloads: 1120, badge: 'new', date: '2026-04-10', content: `---
name: Elixir & OTP Patterns
trigger: When writing Elixir or OTP applications
version: 1.0.0
---

# Elixir & OTP Patterns

## Purpose
Build fault-tolerant applications with Elixir and OTP. Leverage processes, supervisors, and GenServers for systems that self-heal.

## Core Rules

1. **Let it crash.** Don't defend against every error. Let processes crash and supervisors restart them. Design for recovery, not prevention.
2. **Supervision trees.** Structure supervisors hierarchically. one_for_one for independent children, one_for_all for dependent groups, rest_for_one for sequential dependencies.
3. **GenServer for stateful processes.** Use GenServer for state management. Keep handle_call for synchronous, handle_cast for async. Keep state transformations in the server.
4. **Pattern matching everywhere.** Use pattern matching in function heads for dispatch. Multi-clause functions replace if/else chains. Pin with ^ for exact matches.
5. **Pipe operator for data flow.** Use |> to chain transformations. Each function takes input as first arg. Makes data flow explicit and readable.

## Output Format
Elixir modules with OTP behaviors, supervision trees, and configuration.

## Things to Avoid
- Large GenServer state that should be in a database
- Synchronous calls between GenServers (deadlock risk)
- Ignoring OTP patterns and building custom process management
` },
  { id: 'scala-patterns', name: 'Scala Functional Patterns', category: 'coding', description: 'Write principled Scala with effect systems, algebraic types, type classes, and functional error handling.', tags: ['scala', 'functional', 'jvm', 'type-classes'], downloads: 980, badge: '', date: '2026-04-06', content: `---
name: Scala Functional Patterns
trigger: When writing Scala code
version: 1.0.0
---

# Scala Functional Patterns

## Purpose
Write principled Scala combining OOP and FP. Use the type system, effect tracking, and algebraic data types for correctness.

## Core Rules

1. **ADTs with sealed traits.** Model domain with sealed trait + case classes. Exhaustive pattern matching ensures all cases handled.
2. **Type classes for ad-hoc polymorphism.** Define behavior separately from data types. Use implicit (given in Scala 3) for automatic resolution.
3. **Effect types for purity.** Use IO/ZIO/Cats Effect to track side effects in types. Pure functions return descriptions of effects, not effects themselves.
4. **For-comprehensions for monadic chains.** Use for/yield to compose Options, Eithers, Futures, and effects. Much cleaner than flatMap chains.
5. **Avoid nulls entirely.** Use Option for optional values, Either for errors, Validated for accumulating errors. Null never appears in Scala code.

## Output Format
Scala code with proper ADTs, type classes, and effect management.

## Things to Avoid
- Using null or exceptions for expected failures
- Mixing styles (pick FP or OOP per module, don't alternate randomly)
- Deeply nested implicits that make code unreadable
` },
  { id: 'testing-strategy', name: 'Testing Strategy & Pyramid', category: 'coding', description: 'Design a testing strategy with the right balance of unit, integration, and end-to-end tests for confidence and speed.', tags: ['testing', 'strategy', 'test-pyramid', 'quality'], downloads: 3890, badge: '', date: '2026-01-16', content: `---
name: Testing Strategy & Pyramid
trigger: When designing a testing strategy for a project
version: 1.0.0
---

# Testing Strategy & Pyramid

## Purpose
Build a testing strategy that gives fast feedback and high confidence without slowing development. The testing pyramid — many fast unit tests, fewer integration tests, fewest E2E tests — optimizes for both speed and coverage. But the pyramid isn't dogma: some codebases benefit from more integration tests (the "testing trophy"). This skill covers choosing the right test types, writing tests that catch bugs without being brittle, and designing CI pipelines that give feedback in minutes.

## When to Trigger
- User is designing a testing strategy for a new or existing project
- User needs to decide what kinds of tests to write
- User wants to improve test suite speed, reliability, or coverage
- User is setting up CI/CD with automated testing
- User asks about testing best practices or test architecture

## Core Rules

1. **Testing pyramid.** Many unit tests (fast, isolated, <1ms each), fewer integration tests (10-100ms, real dependencies), fewest E2E tests (seconds, brittle). Invert this and CI becomes painfully slow with unreliable results.
2. **Unit tests for logic.** Pure functions, business rules, state machines, parsers, validators. Mock only external boundaries (database, HTTP, filesystem). If mocking is painful, the design needs refactoring.
3. **Integration tests for wiring.** Database queries, API endpoints, message queue handlers, external service integrations. Use real databases via testcontainers or in-memory alternatives. Test the actual integration, not a mock of it.
4. **E2E tests for critical paths.** Login flow, checkout, core user journeys. Maximum 10-20 E2E tests total. They verify the system works end-to-end but shouldn't test every edge case — that's what unit tests are for.
5. **Fast feedback loop.** Unit tests run in <10 seconds locally. Full suite in <5 minutes in CI. Slow test suites get ignored. Parallelize tests, cache dependencies, and use test sharding.
6. **Test behavior, not implementation.** Test WHAT the code does, not HOW. If you refactor internals without changing behavior, tests shouldn't break. Test the public API, not private methods.
7. **Arrange-Act-Assert pattern.** Every test has three parts: set up the preconditions (arrange), perform the action (act), verify the result (assert). One act and minimal assertions per test.
8. **Test naming convention.** Name tests by what they verify: "should return 404 when user not found" or "given_inactive_user_when_login_then_returns_error". The test name is the documentation.
9. **Fixtures and factories.** Use factories (FactoryBot, Fishery) to create test data. Avoid sharing fixtures between tests — each test should set up its own state. Shared state causes flaky tests.
10. **Property-based testing for edge cases.** Generate random inputs and verify properties hold: "sort always returns elements in order," "parse(serialize(x)) === x." Catches edge cases you'd never think to test manually.

## Output Format
Test strategy document with pyramid ratios, tool choices per test type, CI pipeline configuration, coverage targets, and flaky test policy.

## Examples

### Example 1: Test Structure
\\\`\\\`\\\`javascript
describe('OrderService', () => {
  describe('calculateTotal', () => {
    it('should sum item prices with tax', () => {
      // Arrange
      const items = [{ price: 10 }, { price: 20 }];
      const taxRate = 0.1;
      // Act
      const total = calculateTotal(items, taxRate);
      // Assert
      expect(total).toBe(33); // (10 + 20) * 1.1
    });

    it('should return 0 for empty cart', () => {
      expect(calculateTotal([], 0.1)).toBe(0);
    });
  });
});
\\\`\\\`\\\`

## Advanced Techniques
- **Snapshot testing** — capture output and compare against saved snapshots; great for UI components and serialized data
- **Contract testing (Pact)** — verify API consumers and producers agree on the contract without E2E tests
- **Mutation testing (Stryker, mutmut)** — verify tests actually catch bugs by introducing mutations and checking that tests fail
- **Visual regression testing** — screenshot comparison for UI components (Chromatic, Percy, BackstopJS)

## Common Mistakes
- Testing implementation details instead of behavior — tests break on refactoring without catching bugs
- Targeting 100% coverage — high coverage of trivial code (getters, constructors) is waste; cover complex logic
- Flaky tests that erode trust — a test suite with 5% flake rate gets ignored entirely
- No test isolation — tests that depend on execution order or shared state are unreliable
- Over-mocking — if every dependency is mocked, the test verifies nothing real
- Not testing error paths — happy path only tests miss the bugs that cause production incidents
` },
  { id: 'api-rate-limiting', name: 'Rate Limiting Implementation', category: 'coding', description: 'Implement rate limiting with token bucket, sliding window, or fixed window algorithms to protect APIs.', tags: ['rate-limiting', 'api', 'throttling', 'protection'], downloads: 2120, badge: '', date: '2026-02-11', content: `---
name: Rate Limiting Implementation
trigger: When implementing rate limiting for APIs or services
version: 1.0.0
---

# Rate Limiting Implementation

## Purpose
Protect APIs from abuse and ensure fair usage. Choose the right algorithm and communicate limits clearly to clients.

## Core Rules

1. **Token bucket for most cases.** Allows bursts while enforcing average rate. Tokens replenish at a fixed rate. Simple to implement with Redis.
2. **Sliding window for accuracy.** More accurate than fixed windows (no burst at window boundaries). Use sorted sets in Redis for precise counting.
3. **Return proper headers.** X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset. Return 429 Too Many Requests with Retry-After header.
4. **Rate limit by identity.** API key, user ID, or IP address. Authenticated users get higher limits. Apply different limits per endpoint.
5. **Distributed rate limiting.** Use Redis or a similar shared store. Local rate limiting doesn't work with multiple instances behind a load balancer.

## Output Format
Rate limiter middleware implementation, configuration, and response header handling.

## Things to Avoid
- Rate limiting only by IP (breaks shared networks, doesn't stop API key abuse)
- Silent rate limiting without informing clients
- In-memory rate limiting in multi-instance deployments
` },
  { id: 'database-schema', name: 'Database Schema Design', category: 'coding', description: 'Design normalized database schemas with proper indexing, constraints, and migration strategies.', tags: ['database', 'schema', 'normalization', 'modeling'], downloads: 3560, badge: '', date: '2026-01-26', content: `---
name: Database Schema Design
trigger: When designing database tables or schema changes
version: 1.0.0
---

# Database Schema Design

## Purpose
Design database schemas that enforce data integrity, support query patterns efficiently, and evolve safely through migrations. A well-designed schema prevents bugs at the data level — constraints catch invalid data before application code ever sees it. This skill covers normalization, indexing strategies, constraint design, migration safety, and the pragmatic tradeoffs between purity and performance.

## When to Trigger
- User is designing tables for a new application or feature
- User needs to add or modify database schema
- User is optimizing query performance via indexing
- User is planning a database migration strategy
- User asks about normalization, denormalization, or constraint design

## Core Rules

1. **Normalize then denormalize strategically.** Start at 3NF. Denormalize only when profiling proves a query performance need. Document every denormalization decision and the query it optimizes.
2. **Every table needs a primary key.** Use UUIDs for distributed systems (no coordination needed), auto-increment BIGINT for single-database. Never use business data (email, SSN, phone) as primary key — business requirements change.
3. **Index for your queries.** Create indexes for columns in WHERE, JOIN ON, and ORDER BY clauses. Composite indexes: leftmost prefix rule applies. Don't over-index — each index adds write overhead and storage.
4. **Constraints are documentation.** NOT NULL, UNIQUE, CHECK, FOREIGN KEY — constraints prevent invalid data AND document assumptions. A NOT NULL constraint says "this field is always required" better than any comment.
5. **Migrations are code.** Version-controlled, reviewed, tested, and automated. Forward-only (no manual DDL in production). For zero-downtime: add column (nullable), deploy code, backfill data, add NOT NULL constraint.
6. **Timestamp every row.** created_at and updated_at on every table. Use database defaults (DEFAULT NOW()). Essential for debugging, auditing, and incremental data processing.
7. **Soft delete vs hard delete.** Soft delete (deleted_at timestamp) when you need audit trails or undo. Hard delete for truly transient data. If soft deleting, add deleted_at to all relevant indexes and queries.
8. **Enum columns via lookup tables.** For status fields with >3 values, use a lookup table with foreign key instead of CHECK constraints. Easier to add new values, includes description, supports i18n.
9. **Partition large tables.** Tables >100M rows benefit from partitioning by date range (time-series) or hash (distributed access). Partitioning enables efficient pruning and parallel scans.
10. **Schema documentation.** Maintain an ER diagram (auto-generated from schema). Add column comments via COMMENT ON. Document non-obvious column purposes and constraints.

## Output Format
CREATE TABLE statements with constraints, index definitions, migration scripts (up and down), and ER diagram description.

## Examples

### Example 1: Well-Designed Table
\\\`\\\`\\\`sql
CREATE TABLE orders (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     BIGINT NOT NULL REFERENCES users(id),
  status      TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','shipped','delivered','cancelled')),
  total_cents BIGINT NOT NULL CHECK (total_cents >= 0),
  currency    TEXT NOT NULL DEFAULT 'USD' CHECK (length(currency) = 3),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status_created ON orders(status, created_at DESC);
\\\`\\\`\\\`

## Advanced Techniques
- **Expand/contract migration** — add new column, dual-write, backfill, switch reads, drop old column — zero-downtime schema changes
- **Partial indexes** — CREATE INDEX ... WHERE active = true only indexes rows that match the condition
- **Generated columns** — computed columns maintained by the database: full_name GENERATED ALWAYS AS (first_name || ' ' || last_name)
- **Row-level security (Postgres)** — enforce access policies at the database level for multi-tenant applications

## Common Mistakes
- Schema changes without migrations — manual DDL in production is untrackable and unrepeatable
- Missing foreign key constraints — orphaned rows are data corruption waiting to happen
- Storing JSON blobs when relational data is appropriate — JSON can't be indexed, constrained, or joined efficiently
- Using VARCHAR(255) everywhere — in Postgres, TEXT is the same performance; in MySQL, it affects index size
- Missing indexes on foreign key columns — JOINs on unindexed foreign keys cause full table scans
- Not testing migrations against production-sized data — a migration that takes 1ms on 100 rows may take 6 hours on 100M rows
` },
];
