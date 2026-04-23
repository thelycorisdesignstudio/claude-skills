export const BACKEND_SKILLS = [
  { id: 'node-express-api', name: 'Node.js Express API Design', category: 'backend', description: 'Build robust REST APIs with Express.js using proper middleware chains, error handling, and project structure.', tags: ['node', 'express', 'rest-api', 'javascript'], downloads: 7340, badge: 'popular', date: '2026-01-12', content: `---
name: Node.js Express API Design
trigger: When building REST APIs with Express.js or Node.js
version: 1.0.0
---

# Node.js Express API Design

## Purpose
Build production-grade REST APIs with Express.js that are maintainable, performant, and secure. Structure projects with clear separation between routes, controllers, services, and data access layers.

## Core Rules

1. **Layer your architecture.** Separate routes (URL mapping), controllers (request/response handling), services (business logic), and repositories (data access). Never put DB queries in route handlers.
2. **Centralize error handling.** Create an error-handling middleware as the last app.use(). Throw custom AppError classes with statusCode and isOperational flag. Never let unhandled rejections crash the process silently.
3. **Validate at the boundary.** Use Joi or Zod schemas to validate request body, params, and query before reaching controllers. Return 400 with structured error details.
4. **Use async/await with express-async-errors.** Wrap or patch route handlers so rejected promises flow to the error middleware. Avoid manual try/catch in every handler.
5. **Configure middleware order correctly.** helmet() first for security headers, cors(), compression(), express.json() with size limits, then routes, then 404 handler, then error handler.

## Output Format
Modular Express app with separate router files, controller functions, service classes, and a central error handler.

## Things to Avoid
- Putting business logic inside route handlers
- Using synchronous fs operations on the request path
- Returning stack traces to clients in production
` },
  { id: 'fastapi-service', name: 'FastAPI Service Architecture', category: 'backend', description: 'Design high-performance async Python APIs with FastAPI using dependency injection, Pydantic models, and OpenAPI.', tags: ['python', 'fastapi', 'async', 'pydantic'], downloads: 6810, badge: 'popular', date: '2026-01-18', content: `---
name: FastAPI Service Architecture
trigger: When building APIs with FastAPI or async Python web services
version: 1.0.0
---

# FastAPI Service Architecture

## Purpose
Build high-performance asynchronous APIs with FastAPI that leverage Python type hints for automatic validation and documentation. Use dependency injection for clean, testable service composition.

## Core Rules

1. **Model everything with Pydantic.** Define separate schemas for create, update, and response. Use Field() for validation constraints. Leverage model_validator for cross-field rules.
2. **Use dependency injection extensively.** Declare dependencies with Depends() for DB sessions, auth, pagination, and feature flags. Dependencies are composable, cacheable, and testable.
3. **Async all the way.** Use async def for route handlers and await for I/O. Use asyncpg or databases library, not synchronous ORMs. Run CPU-bound work in thread pools via run_in_executor.
4. **Structure with APIRouter.** Group endpoints by domain (users, orders, products) in separate routers with prefixes and tags. Include router-level dependencies for shared auth.
5. **Background tasks for side effects.** Use BackgroundTasks for email, logging, webhooks. For heavier jobs, delegate to Celery or arq with Redis.

## Output Format
FastAPI app with typed Pydantic models, router modules, dependency functions, and auto-generated OpenAPI docs.

## Things to Avoid
- Mixing sync and async database calls in the same app
- Defining response models that expose internal fields (password hashes, internal IDs)
- Skipping lifespan events for startup/shutdown of DB pools
` },
  { id: 'django-backend', name: 'Django Backend Development', category: 'backend', description: 'Build scalable web backends with Django using its ORM, class-based views, signals, and admin customization.', tags: ['python', 'django', 'orm', 'web-framework'], downloads: 5420, badge: '', date: '2026-02-05', content: `---
name: Django Backend Development
trigger: When building web applications or APIs with Django
version: 1.0.0
---

# Django Backend Development

## Purpose
Build robust, scalable web backends with Django by leveraging its batteries-included ecosystem. Use the ORM efficiently, structure apps properly, and follow Django conventions for maintainable projects.

## Core Rules

1. **One app per domain concept.** Each Django app should own one bounded context (users, orders, inventory). Keep models, views, serializers, and tests within their app. Use app-level urls.py.
2. **Optimize ORM queries.** Use select_related() for FK joins and prefetch_related() for reverse/M2M relations. Always check queries with django-debug-toolbar. Use .only() or .defer() for large models.
3. **Use class-based views strategically.** Use generic views (ListView, CreateView) for standard CRUD. Switch to function views or custom mixins when generics add more complexity than they save.
4. **Manage migrations carefully.** One migration per logical change. Use RunPython for data migrations. Always test both forward and reverse. Squash old migrations periodically.
5. **Leverage signals sparingly.** Use post_save/pre_save for cross-cutting concerns (audit logs, cache invalidation). For business logic, call service functions explicitly rather than relying on signal chains.

## Output Format
Django project with properly structured apps, model definitions with indexes, serializers, and view classes.

## Things to Avoid
- N+1 queries from accessing related objects in templates or loops without prefetching
- Fat models with hundreds of methods (use service layers)
- Running migrations on deploy without testing reversibility
` },
  { id: 'rails-api', name: 'Ruby on Rails API Development', category: 'backend', description: 'Build RESTful APIs with Rails using ActiveRecord, serializers, concerns, and background jobs.', tags: ['ruby', 'rails', 'activerecord', 'rest-api'], downloads: 3870, badge: '', date: '2026-02-12', content: `---
name: Ruby on Rails API Development
trigger: When building APIs or web backends with Ruby on Rails
version: 1.0.0
---

# Ruby on Rails API Development

## Purpose
Build clean, conventional Rails APIs that leverage ActiveRecord patterns, proper serialization, and the Rails ecosystem. Follow convention over configuration to maximize developer productivity.

## Core Rules

1. **Use rails new --api for API-only apps.** Strip unnecessary middleware (cookies, sessions, flash). Include ActionCable only if WebSockets are needed. Configure CORS in initializer.
2. **Serialize with care.** Use ActiveModel::Serializer or Blueprinter for JSON shaping. Never render model.to_json directly — it exposes internal columns. Define explicit attributes per serializer.
3. **Scope queries in controllers.** Use current_user.posts.find(params[:id]) instead of Post.find(). This prevents IDOR vulnerabilities and scopes all data access to the authenticated user.
4. **Use concerns for shared behavior.** Extract common model logic (Searchable, Auditable, SoftDeletable) into concerns. Keep concerns focused on one cross-cutting capability.
5. **Background everything slow.** Use Sidekiq or GoodJob for emails, PDF generation, external API calls. Define retry policies and dead letter queues. Monitor queue depth.

## Output Format
Rails API with resourceful routes, controller actions, serializer classes, model validations, and Sidekiq jobs.

## Things to Avoid
- Callbacks for business logic (use service objects instead)
- N+1 queries — always use includes() and bullet gem in development
- Putting authorization logic in controllers instead of using Pundit policies
` },
  { id: 'spring-boot-service', name: 'Spring Boot Microservice', category: 'backend', description: 'Build production-ready Java microservices with Spring Boot using dependency injection, JPA, and actuator endpoints.', tags: ['java', 'spring-boot', 'microservices', 'jpa'], downloads: 4950, badge: '', date: '2026-01-25', content: `---
name: Spring Boot Microservice
trigger: When building microservices or APIs with Spring Boot or Java
version: 1.0.0
---

# Spring Boot Microservice

## Purpose
Build production-ready microservices with Spring Boot that leverage auto-configuration, dependency injection, and the Spring ecosystem. Follow clean architecture principles with proper layering.

## Core Rules

1. **Layer strictly.** Controller -> Service -> Repository. Controllers handle HTTP concerns only. Services contain business logic and transaction boundaries. Repositories do data access via Spring Data JPA.
2. **Use constructor injection.** Prefer constructor injection over @Autowired field injection for testability and immutability. Lombok's @RequiredArgsConstructor reduces boilerplate.
3. **Configure profiles for environments.** Use application-{profile}.yml for dev/staging/prod. Externalize secrets with environment variables or Spring Cloud Config. Never hardcode connection strings.
4. **Enable actuator endpoints.** Expose /health, /info, /metrics, and /prometheus. Implement custom health indicators for external dependencies (DB, cache, message broker).
5. **Handle exceptions globally.** Use @ControllerAdvice with @ExceptionHandler methods. Map domain exceptions to proper HTTP status codes. Return RFC 7807 Problem Details format.

## Output Format
Spring Boot application with layered packages, DTOs, entity mappings, repository interfaces, and configuration classes.

## Things to Avoid
- Anemic domain models with only getters/setters and all logic in services
- Catching and swallowing exceptions without logging
- Using @Transactional on controller methods instead of service methods
` },
  { id: 'go-http-server', name: 'Go HTTP Server Design', category: 'backend', description: 'Build efficient HTTP servers in Go using the standard library, middleware patterns, and proper error handling.', tags: ['golang', 'http', 'server', 'concurrency'], downloads: 4210, badge: '', date: '2026-02-20', content: `---
name: Go HTTP Server Design
trigger: When building HTTP servers or APIs in Go
version: 1.0.0
---

# Go HTTP Server Design

## Purpose
Build efficient, idiomatic Go HTTP servers using the standard library and minimal dependencies. Leverage Go's concurrency model and strong typing for reliable, high-performance services.

## Core Rules

1. **Use http.ServeMux (Go 1.22+) or chi router.** The new standard mux supports method matching and path parameters. Avoid heavy frameworks — Go's stdlib is production-ready for HTTP.
2. **Middleware as function wrappers.** Write middleware as func(http.Handler) http.Handler. Chain logging, auth, CORS, and recovery middleware. Keep middleware stateless and composable.
3. **Return errors, don't panic.** Use custom handler types that return errors: type appHandler func(w, r) error. Wrap them to convert errors into HTTP responses centrally.
4. **Use context for cancellation and values.** Pass request-scoped values (user ID, trace ID) via context. Respect ctx.Done() in long operations. Set server timeouts (Read, Write, Idle).
5. **Graceful shutdown is mandatory.** Listen for SIGTERM, call server.Shutdown(ctx) with a deadline. Drain in-flight requests before exiting. Use errgroup for managing multiple goroutines.

## Output Format
Go HTTP server with handler functions, middleware chain, structured error responses, and graceful shutdown.

## Things to Avoid
- Using global mutable state (pass dependencies via struct methods or closures)
- Goroutine leaks from missing context cancellation
- Ignoring the error return from http.ListenAndServe
` },
  { id: 'graphql-api', name: 'GraphQL API Design', category: 'backend', description: 'Design efficient GraphQL APIs with proper schema design, resolvers, DataLoader batching, and security controls.', tags: ['graphql', 'api-design', 'schema', 'resolvers'], downloads: 5630, badge: 'popular', date: '2026-01-22', content: `---
name: GraphQL API Design
trigger: When designing or implementing GraphQL APIs
version: 1.0.0
---

# GraphQL API Design

## Purpose
Design GraphQL APIs that are efficient, secure, and developer-friendly. Prevent common pitfalls like N+1 queries and unbounded queries while providing flexible data fetching for clients.

## Core Rules

1. **Design schema first.** Start with the client's data needs, not your database schema. Use domain language for type names. Connections (edges/nodes) for paginated lists, not bare arrays.
2. **Batch with DataLoader.** Every relationship resolver must use DataLoader to batch and cache DB calls within a request. This eliminates N+1 queries. Create one DataLoader per request context.
3. **Limit query complexity.** Implement depth limiting (max 7-10 levels), cost analysis (assign weights to fields), and rate limiting per client. Reject queries exceeding thresholds before execution.
4. **Use input types and enums.** Define dedicated Input types for mutations. Use enums for finite value sets. Add descriptions to all types and fields — they become API documentation.
5. **Mutations return affected objects.** Every mutation should return the created/updated entity plus any user errors as a union type or errors field. Never return bare booleans.

## Output Format
GraphQL schema with type definitions, resolvers with DataLoader integration, and mutation patterns with error handling.

## Things to Avoid
- Exposing database IDs directly (use opaque global IDs)
- Allowing unlimited nested queries without depth/cost limits
- Creating separate query fields when arguments on existing fields suffice
` },
  { id: 'grpc-services', name: 'gRPC Service Development', category: 'backend', description: 'Build high-performance gRPC services with Protocol Buffers, streaming patterns, and proper error handling.', tags: ['grpc', 'protobuf', 'microservices', 'rpc'], downloads: 3150, badge: '', date: '2026-03-01', content: `---
name: gRPC Service Development
trigger: When building gRPC services or working with Protocol Buffers
version: 1.0.0
---

# gRPC Service Development

## Purpose
Build efficient inter-service communication with gRPC using Protocol Buffers for schema-first API design. Leverage streaming, code generation, and strong typing for reliable microservice architectures.

## Core Rules

1. **Design protobufs carefully.** Use proto3 syntax. Package by domain (user.v1, order.v1). Reserve field numbers when removing fields. Add comments on every message and rpc.
2. **Choose the right streaming pattern.** Unary for simple request/response. Server streaming for feeds or large results. Client streaming for uploads. Bidirectional for chat or real-time sync.
3. **Use proper gRPC status codes.** NOT_FOUND (5), ALREADY_EXISTS (6), PERMISSION_DENIED (7), INVALID_ARGUMENT (3), INTERNAL (13). Attach error details with google.rpc.Status for rich errors.
4. **Implement interceptors for cross-cutting concerns.** Auth, logging, metrics, and tracing as unary/stream interceptors. They are the gRPC equivalent of HTTP middleware.
5. **Version your APIs.** Use package versioning (myapi.v1, myapi.v2). Never change field numbers or types in existing messages. Add new fields with new numbers for backward compatibility.

## Output Format
Proto file definitions, generated service stubs, server implementation with interceptors, and client usage examples.

## Things to Avoid
- Changing field numbers in published proto files (this breaks wire compatibility)
- Using proto maps when ordering matters (maps are unordered)
- Ignoring deadline propagation across service calls
` },
  { id: 'rest-versioning', name: 'REST API Versioning', category: 'backend', description: 'Implement sustainable REST API versioning strategies with proper deprecation, migration paths, and backward compatibility.', tags: ['rest', 'api-versioning', 'backward-compatibility', 'migration'], downloads: 2840, badge: '', date: '2026-03-08', content: `---
name: REST API Versioning
trigger: When planning API versioning strategies or managing breaking changes
version: 1.0.0
---

# REST API Versioning

## Purpose
Implement API versioning that balances evolution speed with consumer stability. Choose the right versioning strategy and manage breaking changes with clear deprecation policies.

## Core Rules

1. **Pick one versioning strategy.** URL path (/v1/users) is most visible and cacheable. Header versioning (Accept: application/vnd.api.v1+json) is cleaner but harder to test. Query param (?version=1) is pragmatic. Be consistent.
2. **Define what constitutes a breaking change.** Removing fields, renaming fields, changing types, altering validation rules, or changing error formats are breaking. Adding optional fields is not.
3. **Sunset with timelines.** Add Sunset and Deprecation headers to old versions. Give consumers 6-12 months notice. Provide migration guides. Log usage of deprecated endpoints to track adoption.
4. **Use additive-only changes for minor versions.** New optional fields, new endpoints, and new enum values can be added without a version bump if clients handle unknown fields gracefully.
5. **Transform at the boundary.** Keep internal logic version-agnostic. Use serializer layers to transform domain objects to version-specific response shapes. Route v1 and v2 to the same service layer.

## Output Format
Versioning strategy document with URL patterns, response transformation layers, deprecation header examples, and migration timeline.

## Things to Avoid
- Running more than 2-3 concurrent API versions (maintenance burden grows exponentially)
- Breaking changes without version bumps
- Coupling internal data models to API response shapes
` },
  { id: 'rate-limiting', name: 'API Rate Limiting', category: 'backend', description: 'Implement effective rate limiting with token bucket, sliding window, and tiered limit strategies for API protection.', tags: ['rate-limiting', 'api-security', 'throttling', 'redis'], downloads: 4670, badge: '', date: '2026-02-15', content: `---
name: API Rate Limiting
trigger: When implementing rate limiting, throttling, or API quota management
version: 1.0.0
---

# API Rate Limiting

## Purpose
Protect APIs from abuse and ensure fair usage with rate limiting. Implement the right algorithm for your use case and communicate limits clearly to API consumers.

## Core Rules

1. **Choose the right algorithm.** Token bucket for bursty traffic (allows short spikes). Sliding window for smooth enforcement. Fixed window is simplest but allows 2x burst at window boundaries. Leaky bucket for constant-rate processing.
2. **Use Redis for distributed limits.** Store counters in Redis with MULTI/EXEC for atomicity. Use Lua scripts for sliding window log. Set TTL on keys to auto-expire. Consider Redis Cluster for high availability.
3. **Return standard headers.** Include X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset (Unix timestamp), and Retry-After on 429 responses. Follow IETF draft-ietf-httpapi-ratelimit-headers.
4. **Tier limits by authentication.** Anonymous: 60/hour. Authenticated: 1000/hour. Premium: 10000/hour. Apply per-endpoint limits for expensive operations (search, export) separate from global limits.
5. **Rate limit by the right key.** API key for authenticated requests. IP address for anonymous (careful with shared IPs/proxies). Combine user+endpoint for fine-grained control.

## Output Format
Rate limiting middleware with configurable algorithm, Redis integration, response headers, and tiered limit configuration.

## Things to Avoid
- Fixed window counters without understanding the 2x boundary burst problem
- Rate limiting without clear 429 responses and Retry-After headers
- Blocking internal health checks or monitoring with rate limits
` },
  { id: 'jwt-auth', name: 'JWT Authentication', category: 'backend', description: 'Implement secure JWT-based authentication with proper token lifecycle, refresh tokens, and revocation strategies.', tags: ['jwt', 'authentication', 'security', 'tokens'], downloads: 7120, badge: 'popular', date: '2026-01-10', content: `---
name: JWT Authentication
trigger: When implementing JWT authentication or token-based auth systems
version: 1.0.0
---

# JWT Authentication

## Purpose
Implement secure JWT-based authentication with proper signing, validation, refresh token rotation, and revocation. Balance statelessness with security requirements.

## Core Rules

1. **Use RS256 or ES256, not HS256 for production.** Asymmetric algorithms let services verify tokens without the signing secret. Rotate keys via JWKS endpoint. Keep private keys in secrets management.
2. **Short-lived access tokens, long-lived refresh tokens.** Access tokens: 15 minutes. Refresh tokens: 7-30 days, stored httpOnly, secure, sameSite cookie. Rotate refresh tokens on each use (detect reuse as breach).
3. **Minimal claims in the payload.** Include sub (user ID), iat, exp, and roles. Never store sensitive data (email, PII) in JWTs — they are base64 encoded, not encrypted. Use token introspection for detailed user data.
4. **Validate everything on every request.** Check signature, exp, iat, iss, aud claims. Reject tokens with none algorithm. Maintain a short deny-list in Redis for revoked tokens (logout, password change).
5. **Handle token refresh securely.** Refresh endpoint should issue new access + refresh token pair. Invalidate old refresh token. If a refresh token is reused, invalidate all tokens for that user (breach detection).

## Output Format
Auth middleware, token service with sign/verify/refresh, login/logout endpoints, and JWKS key rotation setup.

## Things to Avoid
- Storing JWTs in localStorage (XSS vulnerable — use httpOnly cookies)
- Long-lived access tokens without refresh token rotation
- Accepting tokens with the "none" algorithm
` },
  { id: 'oauth2-integration', name: 'OAuth2 Provider Integration', category: 'backend', description: 'Integrate OAuth2 flows for third-party authentication with proper state management and token exchange.', tags: ['oauth2', 'authentication', 'social-login', 'openid-connect'], downloads: 4380, badge: '', date: '2026-02-08', content: `---
name: OAuth2 Provider Integration
trigger: When implementing OAuth2 login, social auth, or third-party API authorization
version: 1.0.0
---

# OAuth2 Provider Integration

## Purpose
Implement secure OAuth2 authorization flows for social login and third-party API access. Handle the full lifecycle from authorization request to token management.

## Core Rules

1. **Use Authorization Code + PKCE flow.** Generate a cryptographic code_verifier, hash it as code_challenge. Send challenge in auth request, verifier in token exchange. Required for SPAs and mobile, recommended everywhere.
2. **Validate the state parameter.** Generate a random state value, store it in session before redirect. Verify it matches on callback. This prevents CSRF attacks on the OAuth flow.
3. **Request minimal scopes.** Only request scopes you actually use. Users are more likely to approve narrow scope requests. Use incremental authorization to request additional scopes later when needed.
4. **Store tokens securely server-side.** Encrypt refresh tokens at rest. Associate with user accounts for re-authentication. Handle token expiry and refresh transparently.
5. **Handle all error cases.** User denial (access_denied), expired codes, invalid grants, provider outages. Show user-friendly messages and fallback to alternative auth methods.

## Output Format
OAuth2 client implementation with authorization URL generation, callback handler, token exchange, and user profile fetching.

## Things to Avoid
- Implicit flow (deprecated — use Authorization Code + PKCE instead)
- Passing tokens in URL query parameters (use POST body or headers)
- Hardcoding client secrets in frontend code
` },
  { id: 'session-management', name: 'Server Session Management', category: 'backend', description: 'Implement secure server-side sessions with proper storage, expiry, and security hardening.', tags: ['sessions', 'authentication', 'cookies', 'security'], downloads: 2960, badge: '', date: '2026-03-15', content: `---
name: Server Session Management
trigger: When implementing server-side sessions or cookie-based authentication
version: 1.0.0
---

# Server Session Management

## Purpose
Implement secure server-side session management with proper cookie configuration, storage backends, and lifecycle management. Sessions remain critical for web apps needing immediate revocation.

## Core Rules

1. **Configure cookies securely.** Set httpOnly (no JS access), secure (HTTPS only), sameSite: 'strict' or 'lax', path: '/', and reasonable maxAge. Use __Host- prefix for strictest cookie security.
2. **Use Redis or DB for session storage.** In-memory stores lose sessions on restart and do not scale. Redis with TTL gives fast access and automatic expiry. Set serialization format to JSON for debuggability.
3. **Regenerate session ID on privilege change.** After login, role change, or password reset, create a new session ID and delete the old one. This prevents session fixation attacks.
4. **Implement absolute and idle timeouts.** Absolute timeout: 8-24 hours max session lifetime. Idle timeout: 30-60 minutes of inactivity. Extend idle timeout on each request with sliding window.
5. **Support concurrent session management.** Track active sessions per user. Allow users to view and revoke sessions. Limit maximum concurrent sessions for security-sensitive apps.

## Output Format
Session middleware configuration, Redis store setup, login/logout handlers with session regeneration, and session listing endpoint.

## Things to Avoid
- Storing sensitive data in the session (store user ID only, fetch fresh data per request)
- Default cookie names that reveal the framework (change from connect.sid, PHPSESSID, etc.)
- Missing CSRF protection when using cookie-based sessions
` },
  { id: 'websocket-server', name: 'WebSocket Server Implementation', category: 'backend', description: 'Build real-time WebSocket servers with proper connection management, heartbeats, and scaling strategies.', tags: ['websocket', 'real-time', 'socket', 'pub-sub'], downloads: 4890, badge: '', date: '2026-01-30', content: `---
name: WebSocket Server Implementation
trigger: When building WebSocket servers or real-time communication features
version: 1.0.0
---

# WebSocket Server Implementation

## Purpose
Build reliable WebSocket servers for real-time features like chat, notifications, and live updates. Handle connection lifecycle, scaling, and failure recovery properly.

## Core Rules

1. **Authenticate on connection, not per message.** Validate JWT or session during the WebSocket upgrade handshake (via query param or first message). Reject unauthorized connections immediately.
2. **Implement heartbeat/ping-pong.** Send ping frames every 30 seconds. If no pong within 10 seconds, consider the connection dead and clean up. Clients should also detect server absence and reconnect.
3. **Use rooms/channels for targeted broadcasting.** Group connections by topic (chat room, user ID, document). Broadcast only to relevant subscribers, not all connections.
4. **Scale with Redis pub/sub.** In multi-server deployments, use Redis pub/sub or a message broker so a message published on server A reaches clients on server B. Sticky sessions are not sufficient alone.
5. **Handle reconnection gracefully.** Assign connection IDs. On reconnect, replay missed messages using a short buffer or sequence numbers. Implement exponential backoff on the client side.

## Output Format
WebSocket server with connection manager, room-based pub/sub, heartbeat mechanism, and Redis adapter for horizontal scaling.

## Things to Avoid
- Storing large state per WebSocket connection in memory (use external state store)
- Broadcasting to all connections when only a subset needs the message
- Missing cleanup of dead connections (memory leaks over time)
` },
  { id: 'server-sent-events', name: 'Server-Sent Events (SSE)', category: 'backend', description: 'Implement SSE for efficient server-to-client streaming with proper connection handling and reconnection.', tags: ['sse', 'real-time', 'streaming', 'events'], downloads: 2710, badge: '', date: '2026-03-22', content: `---
name: Server-Sent Events (SSE)
trigger: When implementing server-sent events or one-way server-to-client streaming
version: 1.0.0
---

# Server-Sent Events (SSE)

## Purpose
Implement SSE for efficient server-to-client event streaming. SSE is simpler than WebSockets when you only need server-to-client communication, with built-in reconnection and event ID tracking.

## Core Rules

1. **Set correct headers.** Content-Type: text/event-stream, Cache-Control: no-cache, Connection: keep-alive. Disable response buffering in proxies with X-Accel-Buffering: no for Nginx.
2. **Use event IDs for resumption.** Send id: field with each event. On reconnect, the browser sends Last-Event-ID header. Resume from that point, not from the beginning.
3. **Send periodic comments as keep-alive.** Send ': keep-alive\\n\\n' every 15-30 seconds to prevent proxy/load balancer timeout. This is an SSE comment and clients ignore it.
4. **Structure events with types.** Use event: field to name event types (event: user-update, event: notification). Clients listen with addEventListener() per type for clean handler separation.
5. **Handle connection limits.** Browsers limit SSE connections per domain (~6 in HTTP/1.1). Use HTTP/2 which multiplexes streams. For many event types, use a single connection with event type routing.

## Output Format
SSE endpoint with event formatting, ID tracking, keep-alive mechanism, and client-side EventSource setup.

## Things to Avoid
- Forgetting to flush the response buffer (events may batch instead of streaming)
- Using SSE when bidirectional communication is needed (use WebSockets instead)
- Ignoring the 6-connection limit on HTTP/1.1
` },
  { id: 'job-queue-design', name: 'Job Queue Architecture', category: 'backend', description: 'Design reliable background job processing with proper retry policies, dead letter queues, and monitoring.', tags: ['job-queue', 'background-jobs', 'async', 'worker'], downloads: 5140, badge: '', date: '2026-02-02', content: `---
name: Job Queue Architecture
trigger: When designing background job processing or task queue systems
version: 1.0.0
---

# Job Queue Architecture

## Purpose
Design reliable background job processing that handles failures gracefully. Decouple time-consuming operations from request handling with proper retry, monitoring, and scaling.

## Core Rules

1. **Make jobs idempotent.** Every job must be safe to retry. Use idempotency keys, check-before-write patterns, or database constraints to prevent duplicate effects. Assume jobs will run at least once.
2. **Configure retry with exponential backoff.** Start at 1s, multiply by 2-3 per attempt, cap at 1 hour. Add jitter (random 0-30%) to prevent thundering herd. Set max attempts (typically 5-10) then move to dead letter queue.
3. **Prioritize queues.** Separate high-priority (password resets, payment confirmations) from low-priority (analytics, reports). Use named queues with dedicated worker pools and different concurrency settings.
4. **Monitor queue health.** Track queue depth, processing time, failure rate, and age of oldest job. Alert when queue depth grows faster than processing rate. Dashboard with job status distribution.
5. **Design for graceful shutdown.** On SIGTERM, stop accepting new jobs, finish current ones within a timeout, then re-enqueue incomplete jobs. Worker should checkpoint long-running jobs.

## Output Format
Job queue setup with named queues, worker configuration, retry policies, dead letter handling, and monitoring queries.

## Things to Avoid
- Non-idempotent jobs without deduplication (double-charging, duplicate emails)
- Unbounded retry without backoff or max attempts
- Putting too much data in the job payload (store references, not full objects)
` },
  { id: 'message-queue-kafka', name: 'Kafka Message Queue Patterns', category: 'backend', description: 'Design event-driven architectures with Apache Kafka using proper topic design, consumer groups, and delivery guarantees.', tags: ['kafka', 'event-driven', 'streaming', 'message-queue'], downloads: 4560, badge: '', date: '2026-02-18', content: `---
name: Kafka Message Queue Patterns
trigger: When designing event-driven systems with Kafka or similar message brokers
version: 1.0.0
---

# Kafka Message Queue Patterns

## Purpose
Design event-driven architectures with Apache Kafka for reliable, high-throughput message processing. Configure topics, partitions, and consumer groups for your throughput and ordering requirements.

## Core Rules

1. **Design topics by event type.** One topic per event type (user-created, order-placed). Use consistent naming: domain.entity.action. Avoid mega-topics that mix unrelated events.
2. **Choose partition keys for ordering.** Messages with the same key go to the same partition and are ordered. Use user_id for user events, order_id for order events. No key means round-robin (no ordering).
3. **Consumer groups for parallel processing.** One consumer per partition within a group. Scale consumers up to partition count. More partitions = more parallelism but more overhead. Start with 2x expected consumer count.
4. **Handle offset commits carefully.** Auto-commit risks data loss; manual commit after processing ensures at-least-once. For exactly-once, use Kafka transactions or idempotent consumers with external dedup.
5. **Schema registry is mandatory.** Use Avro or Protobuf with Confluent Schema Registry. Enforce backward/forward compatibility modes. Never send unschema'd JSON to Kafka in production.

## Output Format
Kafka topic configuration, producer with serialization, consumer group setup, error handling, and schema definitions.

## Things to Avoid
- Too few partitions (cannot scale consumers later easily) or too many (excessive overhead)
- Processing messages without committing offsets (reprocessing on restart)
- Large messages in Kafka (keep under 1MB; store large payloads in S3, send reference)
` },
  { id: 'rabbitmq-patterns', name: 'RabbitMQ Message Patterns', category: 'backend', description: 'Implement reliable messaging with RabbitMQ using exchanges, queues, dead letter handling, and delivery guarantees.', tags: ['rabbitmq', 'amqp', 'message-queue', 'async'], downloads: 3280, badge: '', date: '2026-03-05', content: `---
name: RabbitMQ Message Patterns
trigger: When implementing messaging with RabbitMQ or AMQP
version: 1.0.0
---

# RabbitMQ Message Patterns

## Purpose
Implement reliable messaging with RabbitMQ using the right exchange types and delivery guarantees. Design queues and bindings for decoupled, resilient microservice communication.

## Core Rules

1. **Choose the right exchange type.** Direct for point-to-point routing by key. Fanout for broadcast to all bound queues. Topic for pattern-based routing (order.* matches order.created, order.updated). Headers for attribute-based routing.
2. **Enable publisher confirms and consumer acks.** Publisher confirms ensure the broker received the message. Manual consumer acknowledgment after processing prevents data loss. Reject and requeue on transient failures.
3. **Configure dead letter exchanges.** Set x-dead-letter-exchange on queues. Failed/rejected messages route to DLX for inspection and reprocessing. Add x-dead-letter-routing-key for DLX routing.
4. **Set TTL and queue limits.** Message TTL prevents stale data buildup. Queue length limits with overflow: reject-publish protect memory. Use lazy queues for high-volume, slow-consumer scenarios.
5. **Use durable queues and persistent messages.** Declare queues as durable. Publish with deliveryMode: 2 (persistent). This survives broker restarts but has I/O cost — skip for transient messages.

## Output Format
RabbitMQ topology with exchange/queue declarations, binding keys, consumer setup with ack/nack, and dead letter configuration.

## Things to Avoid
- Auto-ack mode in production (messages lost if consumer crashes mid-processing)
- Unbounded queues without TTL or length limits (memory exhaustion)
- Direct queue publishing without exchanges (loses routing flexibility)
` },
  { id: 'redis-caching', name: 'Redis Caching Strategies', category: 'backend', description: 'Implement effective caching with Redis using proper TTL, invalidation, and data structure strategies.', tags: ['redis', 'caching', 'performance', 'key-value'], downloads: 6540, badge: 'popular', date: '2026-01-08', content: `---
name: Redis Caching Strategies
trigger: When implementing caching with Redis or designing cache strategies
version: 1.0.0
---

# Redis Caching Strategies

## Purpose
Implement effective caching strategies with Redis to reduce database load and improve response times. Choose the right caching pattern and handle invalidation correctly.

## Core Rules

1. **Choose the right caching pattern.** Cache-aside (lazy loading): check cache, miss -> fetch DB, write cache. Write-through: write to cache and DB together. Write-behind: write to cache, async sync to DB. Cache-aside is safest for most use cases.
2. **Set appropriate TTLs.** Short TTL (1-5 min) for frequently changing data. Long TTL (1-24 hr) for stable data. Use randomized TTL offsets to prevent thundering herd on mass expiry.
3. **Use Redis data structures wisely.** Strings for simple key-value. Hashes for objects (HSET user:123 name email). Sorted sets for leaderboards and time-based feeds. Sets for tags and relationships.
4. **Invalidate proactively on writes.** Delete cache keys when underlying data changes. Use pub/sub or streams for cross-service cache invalidation. Prefer delete over update to avoid stale partial updates.
5. **Protect against cache stampede.** When a popular key expires, many requests hit DB simultaneously. Use locking (SETNX), early recomputation (refresh before expiry), or probabilistic early expiry.

## Output Format
Cache service with get/set/invalidate methods, TTL configuration, stampede protection, and monitoring of hit/miss rates.

## Things to Avoid
- Caching without TTL (stale data forever)
- Storing entire database rows when only a few fields are needed
- Using KEYS command in production (blocks Redis — use SCAN instead)
` },
  { id: 'connection-pooling', name: 'Database Connection Pooling', category: 'backend', description: 'Configure and manage database connection pools for optimal performance, resource usage, and failure handling.', tags: ['database', 'connection-pool', 'performance', 'postgres'], downloads: 2530, badge: '', date: '2026-03-28', content: `---
name: Database Connection Pooling
trigger: When configuring database connection pools or troubleshooting connection issues
version: 1.0.0
---

# Database Connection Pooling

## Purpose
Configure database connection pools to balance performance with resource constraints. Properly sized pools prevent both connection exhaustion and resource waste.

## Core Rules

1. **Size pools based on the formula.** Optimal pool size = (core_count * 2) + effective_spindle_count. For SSDs, start with core_count * 2 + 1. For most apps, 10-20 connections per app instance is a good start. Total connections across all instances must not exceed DB max_connections.
2. **Set timeouts appropriately.** Connection timeout: 5-10s (time to acquire from pool). Idle timeout: 10-30 min (return idle connections to reduce DB load). Max lifetime: 30-60 min (rotate to pick up DNS changes and prevent stale connections).
3. **Use PgBouncer for PostgreSQL at scale.** Transaction-level pooling allows hundreds of app connections to share a few DB connections. Place between app and database. Configure pool_mode=transaction for most apps.
4. **Monitor pool metrics.** Track active connections, idle connections, pending acquisitions, timeout events, and connection creation rate. Alert when pending acquisitions spike or pool is consistently full.
5. **Handle pool exhaustion gracefully.** Set a queue/wait timeout for acquiring connections. Return 503 with Retry-After when pool is exhausted rather than hanging indefinitely. Log pool state on timeout for debugging.

## Output Format
Pool configuration with sizing rationale, timeout settings, PgBouncer config (if applicable), and monitoring queries.

## Things to Avoid
- Pool size equal to max_connections (leave room for admin connections and monitoring)
- Leaking connections by not releasing them in finally blocks
- Setting pool size too high (increases DB memory usage and context switching)
` },
  { id: 'orm-patterns', name: 'ORM Best Practices', category: 'backend', description: 'Use ORMs effectively with proper query optimization, relationship loading, and migration strategies.', tags: ['orm', 'database', 'query-optimization', 'active-record'], downloads: 3740, badge: '', date: '2026-02-25', content: `---
name: ORM Best Practices
trigger: When working with ORMs like Sequelize, Prisma, SQLAlchemy, or ActiveRecord
version: 1.0.0
---

# ORM Best Practices

## Purpose
Use ORMs effectively to accelerate development without sacrificing query performance. Know when to use the ORM abstractions and when to drop to raw SQL.

## Core Rules

1. **Eager load relationships explicitly.** Never rely on lazy loading in request handlers — it causes N+1 queries. Use include/joinedload/prefetch_related upfront. Enable query logging in development to catch N+1s.
2. **Use the ORM's query builder for complex queries.** ORMs like Prisma, Knex, and SQLAlchemy's Core offer query builders that generate efficient SQL. Use them for aggregations, subqueries, and joins rather than loading everything into memory.
3. **Drop to raw SQL when needed.** For complex reporting queries, window functions, CTEs, or bulk operations, raw SQL is clearer and faster. ORMs should provide escape hatches (raw(), $queryRaw, execute()).
4. **Index based on query patterns.** Add indexes for columns in WHERE, JOIN, and ORDER BY clauses. Use composite indexes with leftmost prefix rule. Add partial indexes for common filtered queries.
5. **Migrations are code.** Track all schema changes in version-controlled migration files. Never modify the database schema manually. Test migrations on production-size data to catch slow migrations.

## Output Format
ORM model definitions with relationship declarations, optimized query examples, and migration files.

## Things to Avoid
- Lazy loading across serialization boundaries (triggers queries during JSON rendering)
- Using ORM for bulk inserts without batch mode (insert 1000 rows one at a time)
- Updating every column when only one changed (use partial updates)
` },
  { id: 'db-migrations', name: 'Database Migration Strategies', category: 'backend', description: 'Design and execute database migrations safely with zero-downtime deployment and rollback procedures.', tags: ['database', 'migrations', 'schema', 'zero-downtime'], downloads: 3390, badge: '', date: '2026-03-02', content: `---
name: Database Migration Strategies
trigger: When planning database schema changes or migration strategies
version: 1.0.0
---

# Database Migration Strategies

## Purpose
Execute database schema changes safely without downtime or data loss. Plan migrations for both schema evolution and data transformation with reliable rollback procedures.

## Core Rules

1. **Use expand-contract for zero-downtime migrations.** Phase 1 (expand): Add new column, keep old. Phase 2 (migrate): Backfill new column from old, update app to write both. Phase 3 (contract): Drop old column. Never rename or drop columns in a single step.
2. **Make every migration reversible.** Write explicit up() and down() methods. Test rollback before deploying. If a migration is irreversible (data deletion), document it and require manual approval.
3. **Time your migrations on production-size data.** A migration that takes 2 seconds on dev might take 2 hours on production. Use pt-online-schema-change or pg_repack for large table alterations.
4. **Separate schema migrations from data migrations.** Schema changes (add column, create index) and data backfills should be in separate migration files. Run schema first, deploy code, then backfill.
5. **Add indexes concurrently.** In PostgreSQL, use CREATE INDEX CONCURRENTLY to avoid locking the table. In MySQL, use ALTER TABLE with ALGORITHM=INPLACE. Never add indexes on large tables with default locking.

## Output Format
Migration files with up/down methods, deployment sequence, estimated execution time, and rollback plan.

## Things to Avoid
- Running long-running migrations inside transactions (holds locks for the entire duration)
- Adding NOT NULL columns without default values to existing tables with data
- Deploying code that depends on new schema before the migration completes
` },
  { id: 'file-upload-handling', name: 'File Upload Processing', category: 'backend', description: 'Handle file uploads securely with proper validation, streaming, storage strategies, and virus scanning.', tags: ['file-upload', 'storage', 's3', 'streaming'], downloads: 4020, badge: '', date: '2026-02-10', content: `---
name: File Upload Processing
trigger: When implementing file upload endpoints or file processing pipelines
version: 1.0.0
---

# File Upload Processing

## Purpose
Handle file uploads securely and efficiently with proper validation, virus scanning, and storage. Support both small uploads and large file streaming without consuming excessive memory.

## Core Rules

1. **Stream, never buffer entire files.** Use multipart form parsing that streams to disk or cloud storage. Set memory limits (e.g., 10MB) on body parsers. For large files, use presigned URLs to upload directly to S3.
2. **Validate files thoroughly.** Check file size (enforce max), MIME type (verify magic bytes, not just Content-Type header), and file extension. Reject executable files. Sanitize filenames (remove path traversal, special chars).
3. **Use presigned URLs for direct cloud upload.** Generate time-limited presigned PUT URLs from the backend. Client uploads directly to S3/GCS. Backend receives a callback or polls for completion. This offloads bandwidth from your servers.
4. **Process files asynchronously.** Virus scan, thumbnail generation, format conversion, and metadata extraction should happen in background jobs. Return 202 Accepted with a status polling endpoint.
5. **Store with content-addressed naming.** Use hash-based filenames (SHA-256) to prevent collisions and enable deduplication. Store original filename in metadata/database. Serve via CDN with Content-Disposition header.

## Output Format
Upload endpoint with streaming parser, validation middleware, presigned URL generation, and async processing job.

## Things to Avoid
- Trusting Content-Type header alone (clients can spoof it — check magic bytes)
- Storing uploads in the application directory (use dedicated storage with separate permissions)
- Missing virus scanning for user-uploaded files
` },
  { id: 'email-sending', name: 'Transactional Email Sending', category: 'backend', description: 'Send reliable transactional emails with proper templating, delivery tracking, and reputation management.', tags: ['email', 'smtp', 'sendgrid', 'transactional'], downloads: 3560, badge: '', date: '2026-03-10', content: `---
name: Transactional Email Sending
trigger: When implementing email sending for transactional or notification emails
version: 1.0.0
---

# Transactional Email Sending

## Purpose
Send reliable transactional emails that reach inboxes, not spam folders. Implement proper templating, delivery tracking, and sender reputation management.

## Core Rules

1. **Use an email service provider.** SendGrid, Postmark, or SES for transactional email. Never run your own SMTP server — deliverability requires IP reputation, DKIM, SPF, and DMARC that providers maintain.
2. **Queue emails, never send inline.** Send emails via background jobs. This prevents request timeouts, enables retry on failure, and allows rate limiting to stay within provider limits.
3. **Template with MJML or provider templates.** Use MJML for responsive email HTML that works across clients. Keep templates version-controlled. Use inline CSS (many email clients strip <style> tags).
4. **Configure authentication records.** Set up SPF (authorize sending IPs), DKIM (sign emails cryptographically), and DMARC (policy for failed checks). Verify domain ownership with your provider.
5. **Track deliverability metrics.** Monitor delivery rate, open rate, bounce rate, and spam complaints. Process webhooks from your provider for bounces and complaints. Remove hard bounced addresses immediately.

## Output Format
Email service wrapper with template rendering, background job integration, webhook handler for delivery events, and bounce management.

## Things to Avoid
- Sending from a no-reply address without monitoring bounces
- Including tracking pixels without privacy considerations (offer unsubscribe)
- Sending bulk marketing emails through transactional email infrastructure
` },
  { id: 'pdf-generation', name: 'PDF Generation Service', category: 'backend', description: 'Generate PDFs from templates with proper fonts, layouts, and performance for invoices, reports, and documents.', tags: ['pdf', 'generation', 'puppeteer', 'reporting'], downloads: 3180, badge: '', date: '2026-03-18', content: `---
name: PDF Generation Service
trigger: When implementing PDF generation for invoices, reports, or documents
version: 1.0.0
---

# PDF Generation Service

## Purpose
Generate professional PDFs for invoices, reports, certificates, and documents. Choose the right generation approach and optimize for quality and performance.

## Core Rules

1. **Choose the right approach.** HTML-to-PDF (Puppeteer/Playwright) for complex layouts already in HTML. Template-based (PDFKit, ReportLab, jsPDF) for programmatic layouts. Headless Chrome for pixel-perfect rendering of web content.
2. **Generate asynchronously.** PDF generation is CPU-intensive. Run in background jobs with timeout limits. Return a download URL when complete. For real-time needs, use a dedicated PDF microservice.
3. **Manage Puppeteer resources.** Reuse browser instances (launch once, create pages per request). Set --no-sandbox, --disable-gpu flags in containers. Limit concurrent pages. Close pages in finally blocks to prevent memory leaks.
4. **Handle fonts and i18n.** Bundle fonts in the project — do not rely on system fonts in containers. Use Unicode-capable fonts for international characters. Embed fonts in the PDF for consistent rendering.
5. **Optimize file size.** Compress images before embedding. Use vector graphics where possible. Set print media query for HTML-to-PDF. Subsetting fonts reduces size significantly.

## Output Format
PDF generation service with template rendering, async job processing, storage upload, and download endpoint.

## Things to Avoid
- Spawning a new Chrome/Puppeteer instance per PDF request (resource exhaustion)
- Missing page numbers, headers, and footers on multi-page documents
- Generating PDFs synchronously in request handlers (blocks event loop)
` },
  { id: 'image-processing', name: 'Image Processing Pipeline', category: 'backend', description: 'Process and transform images efficiently with sharp/ImageMagick for thumbnails, resizing, and format conversion.', tags: ['image', 'sharp', 'thumbnails', 'optimization'], downloads: 3840, badge: '', date: '2026-02-28', content: `---
name: Image Processing Pipeline
trigger: When implementing image processing, resizing, or optimization
version: 1.0.0
---

# Image Processing Pipeline

## Purpose
Process images efficiently for web delivery with proper resizing, format conversion, and optimization. Build pipelines that handle high throughput without excessive memory usage.

## Core Rules

1. **Use sharp for Node.js, Pillow for Python.** Sharp uses libvips (fast, low-memory). Avoid ImageMagick in Node — it shells out and is slower. For bulk processing, sharp's pipeline API processes without loading entire images into memory.
2. **Generate responsive sizes on upload.** Create predefined sizes (thumbnail: 150px, medium: 600px, large: 1200px). Store all variants. Serve appropriate size based on client viewport via srcset.
3. **Convert to modern formats.** Serve WebP (30% smaller than JPEG) with JPEG fallback. Use AVIF for even better compression where supported. Use <picture> element with format negotiation.
4. **Process asynchronously in workers.** Image processing is CPU-bound. Process in background jobs, not in request handlers. Use a queue with concurrency limits matching CPU cores available.
5. **Strip metadata and handle orientation.** Remove EXIF data (may contain location, device info) for privacy. Apply EXIF orientation before stripping so rotated images display correctly.

## Output Format
Image processing service with resize/format/optimize functions, background job integration, and CDN-friendly URL patterns.

## Things to Avoid
- Loading full-resolution images into memory for thumbnail generation (use streaming)
- Serving original uploads directly without processing (security risk, performance waste)
- Missing content-type sniffing protection (serve with X-Content-Type-Options: nosniff)
` },
  { id: 'stripe-integration', name: 'Stripe Payment Integration', category: 'backend', description: 'Integrate Stripe payments with proper checkout flows, webhook handling, and subscription management.', tags: ['stripe', 'payments', 'webhooks', 'subscriptions'], downloads: 6920, badge: 'popular', date: '2026-01-05', content: `---
name: Stripe Payment Integration
trigger: When integrating Stripe for payments, subscriptions, or checkout
version: 1.0.0
---

# Stripe Payment Integration

## Purpose
Integrate Stripe payments securely with proper checkout flows, webhook processing, and subscription lifecycle management. Handle edge cases like payment failures, refunds, and disputes.

## Core Rules

1. **Use Stripe Checkout or Payment Intents.** Checkout Session for hosted payment pages (fastest to implement, PCI-compliant by default). Payment Intents for custom UI with Stripe Elements. Never collect raw card numbers.
2. **Process webhooks idempotently.** Verify webhook signatures with stripe.webhooks.constructEvent(). Store processed event IDs to prevent duplicate handling. Process checkout.session.completed, invoice.paid, and customer.subscription.updated.
3. **Handle payment lifecycle events.** payment_intent.succeeded -> fulfill order. payment_intent.payment_failed -> notify customer, retry. invoice.payment_action_required -> send 3D Secure link. Subscription past_due -> grace period then cancel.
4. **Store Stripe IDs, not payment details.** Save customer_id, subscription_id, and price_id in your database. Never store card numbers, even tokenized ones. Use Stripe's Customer Portal for card management.
5. **Test with Stripe CLI and test clocks.** Use stripe listen --forward-to for local webhook testing. Use test clocks to simulate subscription lifecycle (trial -> active -> past_due -> canceled) without waiting.

## Output Format
Stripe integration with checkout session creation, webhook endpoint, subscription management, and error handling for payment failures.

## Things to Avoid
- Fulfilling orders before confirming payment (always wait for webhook confirmation)
- Hardcoding price amounts (use Stripe Price objects that can be updated without code changes)
- Missing webhook signature verification (anyone could POST fake events to your endpoint)
` },
  { id: 'webhook-processing', name: 'Webhook Processing System', category: 'backend', description: 'Build reliable webhook receivers and senders with verification, retry logic, and event processing.', tags: ['webhooks', 'events', 'async', 'integration'], downloads: 3650, badge: '', date: '2026-02-22', content: `---
name: Webhook Processing System
trigger: When implementing webhook receivers or building webhook delivery systems
version: 1.0.0
---

# Webhook Processing System

## Purpose
Build reliable webhook infrastructure for both receiving and sending events. Ensure delivery guarantees, proper verification, and graceful failure handling.

## Core Rules

1. **Verify webhook signatures.** For receiving: validate HMAC-SHA256 signature in headers against shared secret. Compute hash of raw body (not parsed JSON). Reject invalid signatures with 401.
2. **Respond fast, process async.** Return 200/202 within 5 seconds of receiving a webhook. Enqueue the payload for async processing. Providers retry on timeout, causing duplicate deliveries if you process synchronously.
3. **Implement idempotent processing.** Store event IDs and check before processing. Webhook providers retry on failures, so you will receive duplicates. Use database unique constraints on event_id.
4. **For sending webhooks: retry with exponential backoff.** Attempt delivery, wait 1m, 5m, 30m, 2h, 8h. After 5 failures, disable the endpoint and notify the subscriber. Log all attempts with status codes.
5. **Provide webhook management UI.** Let subscribers register endpoints, view delivery logs, see failure reasons, and manually retry failed deliveries. Include a test/ping endpoint for verification during setup.

## Output Format
Webhook receiver with signature verification, async processing queue, idempotency tracking, and delivery log.

## Things to Avoid
- Parsing the body before signature verification (use raw body for HMAC computation)
- Processing webhooks synchronously in the request handler
- Missing replay protection (check timestamp is within 5 minutes)
` },
  { id: 'api-gateway', name: 'API Gateway Design', category: 'backend', description: 'Design API gateways for request routing, authentication, rate limiting, and protocol translation.', tags: ['api-gateway', 'routing', 'microservices', 'proxy'], downloads: 3920, badge: '', date: '2026-03-12', content: `---
name: API Gateway Design
trigger: When designing or implementing an API gateway
version: 1.0.0
---

# API Gateway Design

## Purpose
Design API gateways that provide a unified entry point for microservices. Handle cross-cutting concerns like authentication, rate limiting, and request routing in one place.

## Core Rules

1. **Choose build vs buy wisely.** Kong, AWS API Gateway, or Traefik for standard needs. Custom gateway (Express/Fastify proxy) when you need deep integration with your auth system. Avoid building from scratch unless requirements are truly unique.
2. **Keep the gateway thin.** Route requests, validate auth tokens, apply rate limits, transform headers. Do NOT put business logic in the gateway. It should be a passthrough proxy, not a processing layer.
3. **Implement request/response transformation.** Aggregate multiple backend calls into a single client response (BFF pattern). Translate between protocols (REST to gRPC). Version API responses without changing backend services.
4. **Configure circuit breakers per upstream.** If a backend service is failing, stop sending traffic after N failures. Return 503 with cached response or degraded fallback. Auto-recover with half-open state.
5. **Log and trace at the gateway.** Assign a unique request ID (X-Request-ID) at the gateway. Log method, path, status, latency. Forward request ID to all backend services for distributed tracing.

## Output Format
API gateway configuration with routing rules, auth middleware, rate limiting, circuit breaker settings, and logging.

## Things to Avoid
- Making the gateway a single point of failure (deploy redundantly with health checks)
- Putting business validation in the gateway (belongs in backend services)
- Gateway becoming a bottleneck by doing too much processing
` },
  { id: 'middleware-design', name: 'Middleware Architecture', category: 'backend', description: 'Design composable middleware chains for request processing with proper ordering, error handling, and reusability.', tags: ['middleware', 'architecture', 'request-pipeline', 'express'], downloads: 2870, badge: '', date: '2026-04-01', content: `---
name: Middleware Architecture
trigger: When designing middleware chains or request processing pipelines
version: 1.0.0
---

# Middleware Architecture

## Purpose
Design clean, composable middleware pipelines that handle cross-cutting concerns without coupling. Build middleware that is reusable, testable, and correctly ordered.

## Core Rules

1. **Follow the single responsibility principle.** Each middleware does one thing: auth, logging, validation, compression, CORS. Never combine unrelated concerns in a single middleware.
2. **Order matters.** Security headers first (helmet), then CORS, then body parsing, then authentication, then authorization, then route handlers, then error handling. Logging wraps everything to capture timing.
3. **Pass control explicitly.** Always call next() or send a response — never do neither (request hangs). In error middleware, call next(err) to pass to the error handler. Async middleware must catch and forward errors.
4. **Make middleware configurable.** Export factory functions that accept options: rateLimit({ max: 100, window: '15m' }). This enables reuse with different configurations across routes.
5. **Test middleware in isolation.** Create mock req/res/next objects. Verify middleware calls next(), sets correct headers, or sends correct responses. Test both success and error paths.

## Output Format
Middleware functions with factory pattern, proper next() handling, error propagation, and unit tests.

## Things to Avoid
- Middleware that modifies the request body in surprising ways (document mutations clearly)
- Forgetting to call next() in conditional branches (causes hanging requests)
- Middleware with side effects that cannot be disabled in testing
` },
  { id: 'request-validation', name: 'Request Validation & Sanitization', category: 'backend', description: 'Validate and sanitize all incoming request data with schema validation, type coercion, and security filtering.', tags: ['validation', 'sanitization', 'security', 'zod'], downloads: 4430, badge: '', date: '2026-01-28', content: `---
name: Request Validation & Sanitization
trigger: When implementing input validation or request sanitization
version: 1.0.0
---

# Request Validation & Sanitization

## Purpose
Validate and sanitize all incoming data at the API boundary to prevent security vulnerabilities and data corruption. Use schema-based validation for consistent, maintainable rules.

## Core Rules

1. **Validate at the boundary, trust nothing.** Every request body, query parameter, URL parameter, and header must be validated before use. Use Zod, Joi, or class-validator for schema-based validation.
2. **Define schemas that match business rules.** email: z.string().email(). age: z.number().int().min(0).max(150). username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/). Be specific — string() alone is not validation.
3. **Return structured error responses.** Return 400 with field-level errors: { errors: [{ field: 'email', message: 'Invalid email format' }] }. Clients need to know which field failed and why.
4. **Sanitize for context.** HTML encode for web display, parameterize for SQL, escape for shell commands. Never use a single sanitization function for all contexts. Use prepared statements, never string interpolation for queries.
5. **Coerce types at the boundary.** Query parameters are always strings. Use schema coercion (z.coerce.number()) to convert '42' to 42. Validate after coercion. Reject values that cannot be coerced.

## Output Format
Validation middleware with Zod/Joi schemas, structured error response formatter, and sanitization utilities.

## Things to Avoid
- Validating only the request body while ignoring query params and URL params
- Returning raw validation library errors to clients (map to user-friendly messages)
- Relying on client-side validation as the only check
` },
  { id: 'openapi-docs', name: 'OpenAPI Documentation', category: 'backend', description: 'Generate and maintain accurate OpenAPI/Swagger documentation with proper schemas, examples, and versioning.', tags: ['openapi', 'swagger', 'documentation', 'api-docs'], downloads: 3080, badge: '', date: '2026-03-25', content: `---
name: OpenAPI Documentation
trigger: When creating or maintaining OpenAPI/Swagger API documentation
version: 1.0.0
---

# OpenAPI Documentation

## Purpose
Create accurate, maintainable OpenAPI documentation that serves as both reference and contract. Generate documentation from code annotations or maintain specification-first definitions.

## Core Rules

1. **Choose spec-first or code-first.** Spec-first: write OpenAPI YAML, generate server stubs and clients. Best for API-first design and external APIs. Code-first: annotate handlers, auto-generate spec. Best for rapid development. Be consistent.
2. **Document every response code.** 200 with schema, 400 with validation error schema, 401, 403, 404, 500. Include example responses for each. Clients need to handle all possible responses.
3. **Use components for reusability.** Define shared schemas in components/schemas, parameters in components/parameters, responses in components/responses. Reference with $ref to avoid duplication.
4. **Add realistic examples.** Every schema should have example values. Use multiple examples for different scenarios (success, partial, error). Examples are often more useful than schema descriptions.
5. **Version and publish.** Host interactive docs (Swagger UI, Redoc) alongside the API. Include in CI to detect spec drift. Publish versioned specs as artifacts for client code generation.

## Output Format
OpenAPI 3.1 specification with paths, schemas, security definitions, examples, and server definitions.

## Things to Avoid
- Documentation that drifts from actual API behavior (automate spec validation in CI)
- Missing authentication documentation (specify security schemes clearly)
- Overly generic schemas (use specific types, not just object or string)
` },
  { id: 'health-checks', name: 'Health Check Endpoints', category: 'backend', description: 'Implement comprehensive health check endpoints for liveness, readiness, and dependency monitoring.', tags: ['health-check', 'monitoring', 'kubernetes', 'observability'], downloads: 2460, badge: '', date: '2026-04-05', content: `---
name: Health Check Endpoints
trigger: When implementing health check or readiness endpoints
version: 1.0.0
---

# Health Check Endpoints

## Purpose
Implement health check endpoints that enable orchestrators and load balancers to make informed routing decisions. Distinguish between liveness (is the process running?) and readiness (can it serve traffic?).

## Core Rules

1. **Separate liveness from readiness.** /health/live: returns 200 if the process is running (no dependency checks). /health/ready: returns 200 if the service can handle requests (DB connected, cache available, dependencies healthy).
2. **Check all critical dependencies in readiness.** Database: run a simple query (SELECT 1). Redis: PING. External APIs: check with short timeout. Return 503 with details of which dependency failed.
3. **Keep liveness checks fast and simple.** Liveness should return in <100ms with no I/O. Kubernetes restarts pods that fail liveness. If liveness checks a hung DB, all pods restart during a DB outage — cascading failure.
4. **Include meaningful metadata.** Return service name, version, uptime, and dependency status. Example: { status: 'healthy', version: '1.2.3', uptime: '3d 4h', checks: { db: 'ok', redis: 'ok', stripe: 'degraded' } }.
5. **Use startup probes for slow-starting services.** K8s startup probe runs once during initialization. After success, liveness probe takes over. This prevents premature restarts during database migrations or cache warming.

## Output Format
Health check routes with liveness and readiness endpoints, dependency checking functions, and Kubernetes probe configuration.

## Things to Avoid
- Using liveness probes that check external dependencies (causes cascade restarts)
- Health endpoints that expose sensitive internal information
- Missing timeout on dependency checks (a hung check makes the health endpoint hang)
` },
  { id: 'graceful-shutdown', name: 'Graceful Shutdown Handling', category: 'backend', description: 'Implement proper graceful shutdown for servers to drain connections, finish jobs, and release resources cleanly.', tags: ['shutdown', 'lifecycle', 'deployment', 'reliability'], downloads: 2320, badge: '', date: '2026-04-08', content: `---
name: Graceful Shutdown Handling
trigger: When implementing graceful shutdown for servers or workers
version: 1.0.0
---

# Graceful Shutdown Handling

## Purpose
Implement graceful shutdown so services stop cleanly during deployments and scaling events. Drain in-flight requests, finish background jobs, and release resources without data loss.

## Core Rules

1. **Listen for termination signals.** Handle SIGTERM (Kubernetes, Docker) and SIGINT (Ctrl+C). On signal: stop accepting new connections, drain existing ones, close resources, then exit with code 0.
2. **Set a shutdown deadline.** Allow 25-30 seconds for drain (K8s default terminationGracePeriodSeconds is 30). If drain is not complete by deadline, force close remaining connections and exit.
3. **Drain HTTP connections.** Call server.close() which stops accepting new connections. Existing requests complete normally. Track in-flight request count. Respond to new connections with 503 if load balancer is slow to update.
4. **Stop background job consumers first.** Stop polling for new jobs. Wait for current jobs to complete (within deadline). If a job cannot finish in time, release the lock so another worker can pick it up after restart.
5. **Close resources in reverse order.** Close HTTP server first (stop incoming work), then job consumers, then external connections (message brokers, cache), then database pool last (other closures may need it).

## Output Format
Shutdown handler with signal listeners, connection draining, resource cleanup sequence, and deadline enforcement.

## Things to Avoid
- Calling process.exit() without draining connections (drops in-flight requests)
- Shutdown sequence that deadlocks (set absolute timeout as safety net)
- Forgetting to deregister from service discovery before draining
` },
  { id: 'structured-logging', name: 'Structured Logging', category: 'backend', description: 'Implement structured JSON logging with proper levels, context, correlation IDs, and log aggregation.', tags: ['logging', 'observability', 'json', 'monitoring'], downloads: 4780, badge: 'official', date: '2026-01-15', content: `---
name: Structured Logging
trigger: When implementing logging infrastructure or configuring log aggregation
version: 1.0.0
---

# Structured Logging

## Purpose
Implement structured JSON logging that enables efficient querying, alerting, and debugging in production. Move beyond console.log to queryable, contextual log events.

## Core Rules

1. **Log as JSON, not strings.** Use pino (Node.js), structlog (Python), or zerolog (Go). Every log entry is a JSON object with timestamp, level, message, and contextual fields. This enables querying: level=error AND service=payments.
2. **Include correlation IDs in every log.** Attach request_id, user_id, and trace_id to every log entry via async context (AsyncLocalStorage in Node, contextvars in Python). This links all logs for a single request.
3. **Use appropriate log levels.** ERROR: something failed, needs attention. WARN: something unexpected, degraded but functional. INFO: business events (user signed up, order placed). DEBUG: technical details, off in production.
4. **Log at boundaries, not inside loops.** Log when requests arrive and complete (with duration), when external calls are made, when errors occur. Do not log inside tight loops — it overwhelms systems and slows performance.
5. **Never log sensitive data.** Redact passwords, tokens, credit cards, PII. Use allowlists for what to log, not denylists. Implement a log sanitizer that scrubs known sensitive field names.

## Output Format
Logger configuration with JSON formatter, context propagation, log level settings, and sensitive data redaction.

## Things to Avoid
- Console.log in production code (unstructured, no levels, no context)
- Logging full request/response bodies (PII risk, storage cost)
- Using string interpolation in log messages (prevents efficient indexing)
` },
  { id: 'distributed-tracing', name: 'Distributed Tracing', category: 'backend', description: 'Implement distributed tracing across microservices with OpenTelemetry for request flow visualization and latency analysis.', tags: ['tracing', 'opentelemetry', 'observability', 'microservices'], downloads: 3470, badge: '', date: '2026-03-15', content: `---
name: Distributed Tracing
trigger: When implementing distributed tracing or OpenTelemetry instrumentation
version: 1.0.0
---

# Distributed Tracing

## Purpose
Implement distributed tracing to understand request flows across microservices. Visualize latency bottlenecks, error propagation, and service dependencies.

## Core Rules

1. **Use OpenTelemetry as the standard.** OTel SDKs instrument your code. Export to Jaeger, Zipkin, Tempo, or Datadog. Use auto-instrumentation libraries for HTTP clients, DB drivers, and message brokers to get traces without code changes.
2. **Propagate context across boundaries.** Use W3C Trace Context headers (traceparent, tracestate) for HTTP. For message queues, store trace context in message headers. Every service must extract and continue the trace.
3. **Create meaningful spans.** One span per HTTP handler, DB query, external API call, and significant business operation. Set span names as operation descriptions (GET /users/:id, db.users.findById). Add relevant attributes.
4. **Add business context as span attributes.** user.id, order.id, tenant.id, feature.flag on spans. This enables queries like: show me all traces for order 12345, or all slow traces for tenant X.
5. **Sample intelligently.** Trace 100% in staging, 1-10% in production. Use tail-based sampling to keep all error traces and slow traces (>2s). Head-based sampling is simpler but misses interesting traces.

## Output Format
OpenTelemetry setup with SDK initialization, auto-instrumentation, custom spans, context propagation, and exporter configuration.

## Things to Avoid
- Tracing every function call (too granular, creates massive traces — trace I/O boundaries)
- Missing context propagation in async operations (trace breaks)
- Sampling rate too high in production (storage cost, performance impact)
` },
  { id: 'circuit-breaker', name: 'Circuit Breaker Pattern', category: 'backend', description: 'Implement circuit breakers to prevent cascade failures when calling unreliable external services.', tags: ['circuit-breaker', 'resilience', 'fault-tolerance', 'microservices'], downloads: 3190, badge: '', date: '2026-02-28', content: `---
name: Circuit Breaker Pattern
trigger: When implementing circuit breakers or resilience patterns for external service calls
version: 1.0.0
---

# Circuit Breaker Pattern

## Purpose
Prevent cascade failures in distributed systems by implementing circuit breakers for external service calls. Fail fast when a dependency is unhealthy instead of waiting for timeouts.

## Core Rules

1. **Implement three states.** Closed: requests pass through, count failures. Open: requests fail immediately, return fallback. Half-open: allow one test request through; success closes circuit, failure reopens.
2. **Configure thresholds per service.** Failure threshold: 50% failures in 10-second window with minimum 5 requests. Open duration: 30-60 seconds before half-open. Adjust based on service SLA and criticality.
3. **Count the right failures.** 5xx errors and timeouts count. 4xx errors (client errors) do not — they indicate bad input, not service failure. Connection refused counts. Slow responses (>2x p99) count as half-failures.
4. **Provide meaningful fallbacks.** Cached data, default values, degraded functionality, or a clear error message. Return 503 with Retry-After header. Never return stale data without indicating it is stale.
5. **Monitor circuit state transitions.** Log and alert on state changes (closed->open, open->half-open->closed). Dashboard showing circuit state per dependency. Track fallback usage rate.

## Output Format
Circuit breaker wrapper with state management, configurable thresholds, fallback functions, and state transition events.

## Things to Avoid
- Opening circuits on client errors (4xx) — these are not service failures
- Setting thresholds too low (one failure opens circuit) or too high (cascade before opening)
- Missing circuit breaker on any external HTTP call or database call
` },
  { id: 'retry-logic', name: 'Retry & Backoff Strategies', category: 'backend', description: 'Implement intelligent retry logic with exponential backoff, jitter, and idempotency awareness.', tags: ['retry', 'backoff', 'resilience', 'error-handling'], downloads: 3050, badge: '', date: '2026-03-20', content: `---
name: Retry & Backoff Strategies
trigger: When implementing retry logic for network calls or transient failure handling
version: 1.0.0
---

# Retry & Backoff Strategies

## Purpose
Implement intelligent retry strategies that recover from transient failures without overwhelming failing services. Balance reliability with resource conservation.

## Core Rules

1. **Only retry transient failures.** Retry on: 429 (rate limited), 502/503/504 (server errors), connection reset, timeout. Do NOT retry: 400 (bad request), 401 (auth), 404 (not found), 409 (conflict). These will fail again.
2. **Use exponential backoff with jitter.** Base delay * 2^attempt + random jitter. Example: 1s, 2s, 4s, 8s, 16s. Full jitter: random(0, base * 2^attempt). This prevents thundering herd when many clients retry simultaneously.
3. **Set a maximum retry count and total timeout.** Max 3-5 retries. Total timeout budget: e.g., 30 seconds including all retries. If the budget is exhausted before max retries, stop. Return the last error.
4. **Respect Retry-After headers.** When receiving 429 or 503 with Retry-After, use that value instead of your backoff calculation. It tells you exactly when to retry.
5. **Make retried operations idempotent.** Use idempotency keys for POST requests (Idempotency-Key header). GET, PUT, DELETE are naturally idempotent. If an operation is not idempotent, do not retry it.

## Output Format
Retry wrapper/decorator with configurable strategy, backoff calculation, retry classification, and idempotency key support.

## Things to Avoid
- Retrying non-idempotent operations without idempotency keys
- Fixed retry intervals without backoff (hammers the failing service)
- Infinite retry loops or retry without maximum attempts
` },
  { id: 'idempotency', name: 'Idempotent API Design', category: 'backend', description: 'Design APIs that safely handle duplicate requests using idempotency keys, unique constraints, and conditional operations.', tags: ['idempotency', 'reliability', 'api-design', 'duplicate-prevention'], downloads: 2680, badge: 'new', date: '2026-04-02', content: `---
name: Idempotent API Design
trigger: When designing idempotent APIs or handling duplicate request prevention
version: 1.0.0
---

# Idempotent API Design

## Purpose
Design APIs that produce the same result regardless of how many times a request is made. This is critical for payment processing, order creation, and any operation where duplicates cause harm.

## Core Rules

1. **Require idempotency keys for non-idempotent endpoints.** Clients send an Idempotency-Key header (UUID) with POST/PATCH requests. Store the key with the response. On duplicate key, return the stored response.
2. **Use database constraints as the safety net.** Unique indexes on business keys (order_reference, payment_external_id) prevent duplicates even if the idempotency key system fails. Catch constraint violations and return the existing record.
3. **Lock on the idempotency key.** When processing a request with a key for the first time, acquire a lock (Redis SETNX or DB row lock). If another request with the same key arrives, wait or return 409. This prevents race conditions.
4. **Store idempotency records with TTL.** Keep key->response mappings for 24-48 hours. After that, the same key can be reused. Store the status code and full response body.
5. **GET, PUT, and DELETE are naturally idempotent.** GET never modifies state. PUT replaces the entire resource (same input = same result). DELETE of non-existent resource returns 404 or 204 — both are fine.

## Output Format
Idempotency middleware that stores keys, locks concurrent requests, returns cached responses for duplicates, and cleans up expired entries.

## Things to Avoid
- Relying solely on client-generated IDs without server-side deduplication
- Missing the race condition between duplicate concurrent requests
- Idempotency keys that never expire (storage grows unbounded)
` },
  { id: 'cors-config', name: 'CORS Configuration', category: 'backend', description: 'Configure CORS correctly for security with proper origins, methods, headers, and credential handling.', tags: ['cors', 'security', 'browser', 'http-headers'], downloads: 4150, badge: '', date: '2026-02-05', content: `---
name: CORS Configuration
trigger: When configuring CORS headers or debugging cross-origin request issues
version: 1.0.0
---

# CORS Configuration

## Purpose
Configure Cross-Origin Resource Sharing correctly to allow legitimate cross-origin requests while maintaining security. Understand preflight requests and credential handling.

## Core Rules

1. **Never use Access-Control-Allow-Origin: * with credentials.** If you need cookies or Authorization headers cross-origin, you must specify exact origins. Use a whitelist of allowed origins and dynamically set the header based on the request's Origin.
2. **Handle preflight requests.** Browsers send OPTIONS requests for non-simple requests (custom headers, PUT/DELETE methods). Respond to OPTIONS with correct CORS headers and 204 No Content. Cache preflight with Access-Control-Max-Age (86400 = 24 hours).
3. **Restrict allowed methods and headers.** Only allow methods your API actually uses (GET, POST, PUT, DELETE). Only allow headers your API expects (Authorization, Content-Type). Do not wildcard these.
4. **Expose response headers explicitly.** Browsers only expose simple response headers by default. To access X-Total-Count or X-RateLimit-Remaining in JavaScript, list them in Access-Control-Expose-Headers.
5. **Configure per route when possible.** Public APIs may allow broad origins. Admin APIs should restrict to your admin domain only. Use route-level or router-level CORS config, not just global.

## Output Format
CORS middleware configuration with origin whitelist, method/header restrictions, preflight caching, and credential handling.

## Things to Avoid
- Allow-Origin: * in production with credential-based APIs (security risk)
- Missing OPTIONS handler (preflight fails, requests blocked)
- Reflecting the Origin header without validation (effectively allows all origins)
` },
  { id: 'multitenancy', name: 'Multi-Tenant Architecture', category: 'backend', description: 'Design multi-tenant systems with proper data isolation, tenant resolution, and per-tenant customization.', tags: ['multitenancy', 'saas', 'data-isolation', 'architecture'], downloads: 3540, badge: '', date: '2026-02-15', content: `---
name: Multi-Tenant Architecture
trigger: When designing multi-tenant SaaS applications or tenant isolation strategies
version: 1.0.0
---

# Multi-Tenant Architecture

## Purpose
Design multi-tenant systems that properly isolate tenant data while sharing infrastructure efficiently. Choose the right tenancy model based on isolation requirements, cost, and complexity.

## Core Rules

1. **Choose the right isolation model.** Shared database + shared schema (column tenant_id): cheapest, hardest to isolate. Shared database + separate schemas: good isolation, moderate cost. Separate databases: strongest isolation, highest cost. Start with shared schema for most SaaS.
2. **Enforce tenant isolation at every layer.** Add tenant_id to every database query via middleware or ORM scope. Never trust client-supplied tenant_id — resolve from authentication token. Use row-level security in PostgreSQL for defense-in-depth.
3. **Resolve tenant early in the request.** Determine tenant from subdomain (acme.app.com), custom domain, path prefix, or JWT claim. Set tenant context in middleware before any data access. All subsequent queries must be scoped.
4. **Support per-tenant configuration.** Feature flags, branding, rate limits, and storage quotas per tenant. Store in a tenant config table. Cache aggressively with tenant-scoped cache keys.
5. **Plan for tenant data export and deletion.** GDPR and data portability require exporting all tenant data. Shared schema: SELECT WHERE tenant_id = X. Design schema so all tenant data is identifiable and deletable.

## Output Format
Tenant resolution middleware, database query scoping, tenant configuration service, and data isolation tests.

## Things to Avoid
- Queries without tenant scoping (data leak between tenants is a critical vulnerability)
- Shared caches without tenant-scoped keys (cache poisoning across tenants)
- Single large tenant affecting performance for others (implement per-tenant resource limits)
` },
  { id: 'serverless-functions', name: 'Serverless Function Design', category: 'backend', description: 'Design serverless functions for AWS Lambda, Vercel, or Cloudflare Workers with proper cold start optimization.', tags: ['serverless', 'lambda', 'cloud-functions', 'faas'], downloads: 4680, badge: '', date: '2026-01-20', content: `---
name: Serverless Function Design
trigger: When building serverless functions or Lambda handlers
version: 1.0.0
---

# Serverless Function Design

## Purpose
Design serverless functions that are fast, cost-effective, and reliable. Optimize for cold starts, manage state externally, and handle concurrency correctly.

## Core Rules

1. **Minimize cold start impact.** Keep deployment packages small (exclude dev dependencies, use tree shaking). Initialize DB connections outside the handler (reuse across invocations). Choose runtime carefully — Node.js and Python start faster than Java/C#.
2. **Design for statelessness.** No local file system state (ephemeral). No in-memory state between invocations (not guaranteed). Use external state: DynamoDB, Redis, S3. Each invocation is independent.
3. **Set appropriate timeouts and memory.** Lambda CPU scales with memory — 1769MB gets one full vCPU. Set timeout to 2-3x expected duration. Monitor actual usage and right-size. More memory can be cheaper if it reduces duration.
4. **Handle concurrency limits.** Set reserved concurrency to prevent a function from consuming all account capacity. Use provisioned concurrency for latency-sensitive functions (eliminates cold starts at a cost).
5. **Structure for testability.** Separate handler (event parsing) from business logic. Handler adapts the event shape, calls pure business functions. Business functions are testable without Lambda context.

## Output Format
Lambda handler with event parsing, business logic separation, external state management, and deployment configuration.

## Things to Avoid
- Storing state in global variables expecting persistence (execution context is not guaranteed)
- Large deployment packages with unused dependencies (increases cold start)
- Synchronous operations that waste Lambda execution time (billed per ms)
` },
  { id: 'edge-functions', name: 'Edge Function Development', category: 'backend', description: 'Build edge functions for Cloudflare Workers, Vercel Edge, or Deno Deploy with V8 isolate constraints.', tags: ['edge', 'cloudflare-workers', 'v8-isolates', 'cdn'], downloads: 2150, badge: 'new', date: '2026-04-10', content: `---
name: Edge Function Development
trigger: When building edge functions for Cloudflare Workers, Vercel Edge, or Deno Deploy
version: 1.0.0
---

# Edge Function Development

## Purpose
Build globally distributed edge functions that run close to users for minimal latency. Work within V8 isolate constraints for ultra-fast cold starts and efficient resource usage.

## Core Rules

1. **Understand the runtime constraints.** No Node.js APIs (no fs, no process, no Buffer in some runtimes). Use Web APIs: fetch, Request, Response, TextEncoder, crypto.subtle. Max execution time is typically 10-50ms for free tiers.
2. **Use edge-compatible data stores.** KV stores (Cloudflare KV, Vercel KV) for read-heavy key-value data. Durable Objects or D1 for consistency. Do not call distant databases from edge — defeats the purpose. Use data replication or caching at the edge.
3. **Optimize for cold start.** V8 isolates start in ~5ms (vs 100ms+ for Lambda). Keep code small. Avoid heavy initialization. Use the platform's module caching. Edge functions are ideal for low-latency requirements.
4. **Handle geolocation natively.** Request headers contain user location (cf-ipcountry, x-vercel-ip-country). Use for geo-routing, content localization, and compliance (serve from correct region).
5. **Use for the right workloads.** Auth token validation, A/B testing, URL rewriting, header manipulation, personalization, and API response caching. Not for CPU-heavy computation or long-running tasks.

## Output Format
Edge function with Web API request handling, KV/cache integration, geo-aware routing, and platform-specific deployment config.

## Things to Avoid
- Calling origin servers for every request (use edge caching)
- Heavy computation that exceeds CPU time limits
- Importing large libraries not designed for edge runtimes
` },
  { id: 'batch-processing', name: 'Batch Processing Design', category: 'backend', description: 'Design reliable batch processing systems for large data operations with checkpointing and error recovery.', tags: ['batch', 'etl', 'data-processing', 'scheduling'], downloads: 2890, badge: '', date: '2026-03-08', content: `---
name: Batch Processing Design
trigger: When designing batch processing jobs or bulk data operations
version: 1.0.0
---

# Batch Processing Design

## Purpose
Design reliable batch processing systems that handle large volumes of data with proper checkpointing, error handling, and monitoring. Process millions of records without failures losing progress.

## Core Rules

1. **Checkpoint progress regularly.** Save progress every N records or every M minutes. On restart, resume from the last checkpoint. Store checkpoint in database or external state, not in memory.
2. **Process in bounded chunks.** Fetch records in pages (LIMIT/OFFSET or cursor-based). Process one chunk at a time. This bounds memory usage and allows progress tracking. Cursor-based pagination is faster for large datasets.
3. **Handle errors per record, not per batch.** Log failed records to a dead letter table with error details. Continue processing remaining records. Provide a mechanism to retry failed records separately.
4. **Set up monitoring and alerting.** Track: records processed, records failed, processing rate (records/sec), estimated completion time. Alert if processing rate drops below threshold or error rate exceeds 1%.
5. **Make batch jobs idempotent.** Running the same batch twice should not corrupt data. Use upserts, check processed flags, or use timestamps to determine which records need processing.

## Output Format
Batch processor with chunked fetching, checkpoint management, per-record error handling, and progress monitoring.

## Things to Avoid
- Loading entire dataset into memory before processing
- One error aborting the entire batch (isolate failures per record)
- Running without progress monitoring (silent failures for hours)
` },
  { id: 'data-export-import', name: 'Data Export & Import Service', category: 'backend', description: 'Build robust data export/import systems with streaming, format handling, and validation for large datasets.', tags: ['export', 'import', 'csv', 'data-migration'], downloads: 2340, badge: '', date: '2026-03-30', content: `---
name: Data Export & Import Service
trigger: When building data export or import functionality for users
version: 1.0.0
---

# Data Export & Import Service

## Purpose
Build data export and import systems that handle large datasets reliably. Support common formats, validate imports thoroughly, and provide clear progress feedback.

## Core Rules

1. **Stream exports, never buffer.** For large datasets, stream rows directly to a file or cloud storage. Use Node.js streams, Python generators, or chunked DB queries. Never load millions of rows into memory to build a CSV.
2. **Generate exports asynchronously.** Start export job, return a job ID, poll for completion or send notification. Provide a signed download URL when ready. Set URL expiry (1-24 hours).
3. **Validate imports in two passes.** First pass: validate every row, collect all errors. Return error report without importing anything. Second pass: import validated data in a transaction. Users fix errors before import commits.
4. **Support common formats.** CSV (with proper escaping, BOM for Excel), JSON/JSONL (one object per line for streaming), and XLSX for business users. Auto-detect delimiter and encoding.
5. **Handle large imports with progress.** Process imports in background jobs. Show progress: X of Y rows processed, N errors. Allow cancellation. Use database transactions with savepoints for partial rollback.

## Output Format
Export/import service with streaming file generation, async job processing, validation pipeline, and progress tracking.

## Things to Avoid
- Synchronous export of large datasets in request handlers (timeout, memory)
- Importing without validation (corrupt data in database)
- CSV generation without proper quoting (fields with commas break the file)
` },
  { id: 'search-indexing', name: 'Search Index Management', category: 'backend', description: 'Design search indexing pipelines with Elasticsearch or Meilisearch for fast, relevant search experiences.', tags: ['search', 'elasticsearch', 'indexing', 'meilisearch'], downloads: 3710, badge: '', date: '2026-02-08', content: `---
name: Search Index Management
trigger: When implementing search functionality or managing search indexes
version: 1.0.0
---

# Search Index Management

## Purpose
Design search indexing pipelines that keep search indexes synchronized with your primary database. Build fast, relevant search experiences with proper ranking and filtering.

## Core Rules

1. **Choose the right search engine.** Elasticsearch for complex queries, aggregations, and large scale. Meilisearch or Typesense for simpler use cases with great developer experience. PostgreSQL full-text search for basic needs without extra infrastructure.
2. **Keep indexes in sync with DB.** Use Change Data Capture (Debezium) or application-level events to update the search index when data changes. Never rely on periodic full reindexing alone — it creates stale data windows.
3. **Design index mappings for queries.** Analyze common search patterns. Create fields for filtering (keyword type), full-text search (text type with analyzers), and sorting (numeric/date). Use multi-fields for different access patterns.
4. **Implement search relevance tuning.** Boost important fields (title > description > tags). Use function_score for freshness and popularity signals. A/B test ranking changes against click-through rate.
5. **Reindex without downtime.** Use index aliases. Create new index, populate it, then swap the alias. This allows schema changes and full reindexing without search interruption.

## Output Format
Search index configuration, mapping definitions, indexing pipeline, query builder, and alias management for zero-downtime reindexing.

## Things to Avoid
- Synchronous index updates in the request path (slows writes, couples search availability to write path)
- Mapping explosion from dynamic field creation (set strict mappings)
- Returning raw Elasticsearch results to clients (transform to clean API responses)
` },
  { id: 'full-text-search', name: 'Full-Text Search Implementation', category: 'backend', description: 'Implement full-text search with proper tokenization, stemming, fuzzy matching, and relevance ranking.', tags: ['full-text-search', 'nlp', 'relevance', 'postgres-fts'], downloads: 3240, badge: '', date: '2026-03-18', content: `---
name: Full-Text Search Implementation
trigger: When implementing full-text search features
version: 1.0.0
---

# Full-Text Search Implementation

## Purpose
Implement full-text search that returns relevant results quickly. Configure text analysis, ranking, and query features that users expect from modern search experiences.

## Core Rules

1. **Configure text analysis properly.** Tokenizer (split on whitespace/punctuation), lowercase filter, stemmer (running -> run), stop word removal (the, a, is). Use language-specific analyzers. Test with representative queries.
2. **Support user query features.** Phrase matching ("exact phrase"), fuzzy matching (typo tolerance), prefix matching (autocomplete), and boolean operators (AND, OR, NOT). Implement query parsing or use search engine query syntax.
3. **Rank results by relevance.** TF-IDF or BM25 for text relevance. Boost by field importance. Add business signals: popularity, freshness, user affinity. Combine with weighted scoring.
4. **PostgreSQL full-text search for simple cases.** Use tsvector columns with GIN indexes. to_tsvector('english', title || ' ' || body) for combined search. ts_rank for relevance scoring. plainto_tsquery or websearch_to_tsquery for user input.
5. **Add search suggestions and corrections.** Implement "did you mean" with edit distance or phonetic matching. Show search suggestions from popular queries. Use completion suggesters for autocomplete.

## Output Format
Search endpoint with query parsing, relevance ranking, highlighting, faceted filtering, and autocomplete.

## Things to Avoid
- Searching without indexes (full table scan on every query)
- Returning all fields when only title and snippet are needed
- Missing search analytics (track what users search for and click on)
` },
  { id: 'geolocation-service', name: 'Geolocation Service', category: 'backend', description: 'Implement geolocation features with geocoding, distance calculations, and spatial queries for location-based services.', tags: ['geolocation', 'geocoding', 'spatial', 'postgis'], downloads: 2570, badge: '', date: '2026-04-12', content: `---
name: Geolocation Service
trigger: When implementing geolocation, geocoding, or spatial query features
version: 1.0.0
---

# Geolocation Service

## Purpose
Implement location-based features with proper geocoding, distance calculations, and spatial queries. Use the right tools and data structures for efficient geographic operations.

## Core Rules

1. **Use PostGIS for spatial queries.** Store locations as geography(Point, 4326) type. Use ST_DWithin for radius queries (uses spatial index). ST_Distance for distance calculations. GiST indexes for spatial columns.
2. **Cache geocoding results.** Geocoding API calls (address -> lat/lng) are rate-limited and costly. Cache results in your database. Forward geocode on data entry, store coordinates. Batch geocode with rate limiting.
3. **Use the Haversine formula for simple distance.** For distances on Earth's surface between two points. Libraries: turf.js, geolib (JS), geopy (Python). For database queries, PostGIS functions are faster than application-level calculation.
4. **Implement bounding box pre-filtering.** For "nearby" queries, first filter by bounding box (latitude BETWEEN x1 AND x2, longitude BETWEEN y1 AND y2), then refine with exact distance. This leverages standard B-tree indexes.
5. **Handle timezone and locale correctly.** Use the latitude/longitude to determine timezone (timezonefinder library). Display distances in user's preferred units (km vs miles). Consider locale-specific address formats.

## Output Format
Geolocation service with geocoding, spatial queries, distance calculations, and location-based search.

## Things to Avoid
- Storing coordinates as separate float columns without spatial indexes
- Making geocoding API calls in real-time request handlers (cache and pre-process)
- Using Euclidean distance for geographic calculations (Earth is not flat)
` },
  { id: 'sms-integration', name: 'SMS Integration Service', category: 'backend', description: 'Integrate SMS messaging with Twilio or similar providers for notifications, verification codes, and two-factor auth.', tags: ['sms', 'twilio', 'messaging', '2fa'], downloads: 2980, badge: '', date: '2026-02-18', content: `---
name: SMS Integration Service
trigger: When integrating SMS messaging or phone verification features
version: 1.0.0
---

# SMS Integration Service

## Purpose
Integrate SMS messaging for transactional notifications, verification codes, and two-factor authentication. Handle provider integration, delivery tracking, and cost management.

## Core Rules

1. **Use Twilio Verify for OTP, not raw SMS.** Twilio Verify handles code generation, delivery, rate limiting, and verification in one API. Cheaper and more secure than building OTP logic yourself. Supports SMS, voice, and WhatsApp channels.
2. **Send SMS via background jobs.** Queue SMS sends asynchronously. Implement retry with exponential backoff for delivery failures. Track delivery status via webhooks (sent, delivered, failed, undelivered).
3. **Rate limit per phone number.** Max 1 verification code per 60 seconds per number. Max 5 per hour. This prevents abuse and reduces costs. Display cooldown timer on the frontend.
4. **Handle phone number formatting.** Always store and send in E.164 format (+1234567890). Use libphonenumber to parse and validate. Support international numbers. Validate carrier type (mobile vs landline) for SMS-only flows.
5. **Manage opt-out and compliance.** Honor STOP/UNSUBSCRIBE responses. Maintain a suppression list. Include opt-out instructions in marketing SMS. Follow TCPA (US), GDPR (EU) regulations for consent.

## Output Format
SMS service wrapper with send/verify methods, webhook handler, rate limiting, and phone number validation.

## Things to Avoid
- Sending verification codes longer than 6 digits (user experience)
- SMS for time-sensitive alerts without fallback channel (SMS delivery is not guaranteed)
- Logging full phone numbers in plain text (PII — hash or mask)
` },
  { id: 'push-notifications', name: 'Push Notification Server', category: 'backend', description: 'Build server-side push notification infrastructure for iOS, Android, and web with proper targeting and delivery.', tags: ['push-notifications', 'fcm', 'apns', 'web-push'], downloads: 3830, badge: '', date: '2026-01-28', content: `---
name: Push Notification Server
trigger: When implementing push notification infrastructure for mobile or web
version: 1.0.0
---

# Push Notification Server

## Purpose
Build reliable push notification infrastructure that delivers targeted, timely notifications across iOS, Android, and web platforms. Handle device registration, targeting, and delivery tracking.

## Core Rules

1. **Use Firebase Cloud Messaging (FCM) as the unified layer.** FCM handles delivery to both Android (natively) and iOS (via APNs proxy). Use FCM HTTP v1 API for the latest features. For iOS-specific features, use APNs directly alongside FCM.
2. **Store device tokens with metadata.** Save: token, platform (ios/android/web), user_id, app_version, last_active. Tokens expire and change — handle token refresh from clients. Remove invalid tokens on "not registered" errors.
3. **Implement notification preferences.** Let users control: which notification types, quiet hours, and channels (push, email, in-app). Check preferences server-side before sending. Store as a preference matrix per user.
4. **Send via background jobs with batching.** FCM supports multicast to 500 tokens per request. Batch notifications for efficiency. Process delivery receipts to track success/failure rates.
5. **Use topics and conditions for targeting.** Subscribe devices to topics (new-features, order-updates). Use conditions for complex targeting: 'topic-a' in topics && 'topic-b' in topics. This offloads targeting logic to FCM.

## Output Format
Notification service with device registration, preference management, send/batch APIs, and delivery tracking.

## Things to Avoid
- Sending notifications without user preference checks (leads to uninstalls)
- Storing stale device tokens without cleanup (increases errors and costs)
- Sending the same notification body to all platforms (customize for iOS vs Android)
` },
  { id: 'background-workers', name: 'Background Worker Architecture', category: 'backend', description: 'Design reliable background worker processes with proper job management, health monitoring, and scaling.', tags: ['workers', 'background-jobs', 'sidekiq', 'celery'], downloads: 3450, badge: '', date: '2026-02-25', content: `---
name: Background Worker Architecture
trigger: When designing background worker processes or job execution infrastructure
version: 1.0.0
---

# Background Worker Architecture

## Purpose
Design background worker systems that process jobs reliably at scale. Handle job lifecycle, failure recovery, and worker coordination for consistent, monitored job execution.

## Core Rules

1. **Choose the right tool for your stack.** Node.js: BullMQ (Redis-backed, full-featured). Python: Celery (with Redis or RabbitMQ) or arq (async). Ruby: Sidekiq (Redis, efficient). Go: Asynq or Machinery. Match the tool to your runtime.
2. **Design jobs as self-contained units.** A job should contain all data needed for execution (or references to fetch it). Jobs must be idempotent. Keep job payloads small — store large data externally and pass references.
3. **Implement dead letter queues.** After max retries (typically 3-5 with exponential backoff), move failed jobs to a DLQ. Provide UI or API to inspect, retry, or delete dead-lettered jobs. Alert on DLQ growth.
4. **Scale workers by queue priority.** Run separate worker pools for critical (payments, auth), standard (emails, sync), and low-priority (analytics, reports) queues. Scale each independently based on queue depth.
5. **Monitor worker health.** Track: jobs processed/minute, average processing time, failure rate, queue depth, oldest pending job age. Alert when queue depth grows or failure rate spikes. Implement worker heartbeats.

## Output Format
Worker setup with queue definitions, job classes, retry policies, DLQ handling, and monitoring dashboard queries.

## Things to Avoid
- Jobs that depend on in-memory state from the enqueueing process
- Running all job types in a single queue (priority inversion)
- Workers without health checks or heartbeats (zombie workers consume resources)
` },
  { id: 'task-scheduling', name: 'Task Scheduling & Cron Jobs', category: 'backend', description: 'Implement reliable task scheduling with cron-like systems, distributed locking, and execution monitoring.', tags: ['cron', 'scheduling', 'distributed-lock', 'periodic'], downloads: 3160, badge: '', date: '2026-03-05', content: `---
name: Task Scheduling & Cron Jobs
trigger: When implementing scheduled tasks, cron jobs, or periodic execution
version: 1.0.0
---

# Task Scheduling & Cron Jobs

## Purpose
Implement reliable task scheduling that runs periodic jobs exactly once, on time, with proper monitoring. Handle distributed environments where multiple instances must coordinate.

## Core Rules

1. **Use distributed locking for scheduled tasks.** In multi-instance deployments, use Redis SETNX with TTL or a database advisory lock to ensure only one instance runs each scheduled task. Release lock when complete.
2. **Choose the right scheduling approach.** node-cron or Agenda.js for Node.js. Celery Beat for Python. Spring @Scheduled for Java. For cloud: AWS EventBridge, Cloud Scheduler, or Kubernetes CronJobs.
3. **Monitor execution and alert on failure.** Log start/end/duration of every scheduled run. Alert if a job does not run within its expected window. Use dead man's switch services (Cronitor, Healthchecks.io) that alert on missed check-ins.
4. **Handle overlapping executions.** If a job takes longer than the interval, do not start a second instance. Use the distributed lock with TTL longer than expected duration. Log warnings when execution time approaches the interval.
5. **Store schedule configuration externally.** Cron expressions in environment variables or database, not hardcoded. This allows schedule changes without redeployment. Validate cron expressions on startup.

## Output Format
Scheduler setup with cron definitions, distributed lock implementation, execution logging, and monitoring integration.

## Things to Avoid
- Running cron jobs on every instance without distributed locking (duplicate execution)
- Cron jobs without monitoring (silent failures for days)
- Overlapping executions that race on shared data
` },
  { id: 'content-delivery', name: 'Content Delivery Optimization', category: 'backend', description: 'Optimize content delivery with caching strategies, CDN configuration, and efficient asset serving.', tags: ['cdn', 'caching', 'performance', 'static-assets'], downloads: 2760, badge: '', date: '2026-04-15', content: `---
name: Content Delivery Optimization
trigger: When optimizing content delivery, CDN configuration, or asset serving
version: 1.0.0
---

# Content Delivery Optimization

## Purpose
Optimize content delivery for fast global access with proper caching, CDN configuration, and efficient asset serving. Reduce latency and server load through intelligent caching at every layer.

## Core Rules

1. **Set Cache-Control headers correctly.** Static assets with content hashing: max-age=31536000, immutable. HTML pages: no-cache (always revalidate). API responses: max-age=0, s-maxage=60 (CDN caches, browsers do not). Private user data: private, no-store.
2. **Use content-based hashing for cache busting.** Include file hash in filenames (app.a1b2c3.js). This allows infinite max-age while ensuring updates are immediate. Build tools (Vite, Webpack) do this automatically.
3. **Configure CDN origin shield.** Place a shield layer between CDN edge and origin. Multiple edge servers fetch from shield, shield fetches from origin once. Reduces origin load by 90%+ for popular content.
4. **Compress at the right layer.** Brotli for static assets (pre-compress at build time). Gzip for dynamic responses. CDN can compress at edge. Do not double-compress. Set Vary: Accept-Encoding header.
5. **Use stale-while-revalidate for dynamic content.** Cache-Control: max-age=60, stale-while-revalidate=3600. Serve cached content immediately, refresh in background. Users get fast responses while content stays reasonably fresh.

## Output Format
Cache-Control header strategy per content type, CDN configuration, compression setup, and cache invalidation procedure.

## Things to Avoid
- no-cache on static assets (defeats caching entirely)
- CDN without origin shield (every cache miss hits your server)
- Missing Vary headers on content-negotiated responses (incorrect caching)
` },
];
