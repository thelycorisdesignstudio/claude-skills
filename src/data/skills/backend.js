export const BACKEND_SKILLS = [
  { id: 'node-express-api', name: 'Node.js Express API Design', category: 'backend', description: 'Build robust REST APIs with Express.js using proper middleware chains, error handling, and project structure.', tags: ['node', 'express', 'rest-api', 'javascript'], downloads: 7340, badge: 'popular', date: '2026-01-12', content: `---
name: Node.js Express API Design
trigger: When building REST APIs with Express.js or Node.js
version: 1.0.0
---

# Node.js Express API Design

## Purpose
Build production-grade REST APIs with Express.js that are maintainable, performant, and secure. Structure projects with clear separation between routes, controllers, services, and data access layers. A well-architected Express app scales across teams and survives production load without becoming a monolithic tangle of middleware and route handlers.

## When to Trigger
- Starting a new Node.js REST API project from scratch
- Refactoring an existing Express app that has grown disorganized
- Adding new feature domains (users, orders, payments) to an Express service
- Reviewing Express project structure and middleware configuration

## Context Gathering
Before starting, check:
- What Node.js version is being used (ESM vs CommonJS, native fetch support)?
- Is TypeScript being used, and if so, what are the tsconfig target/module settings?
- What database and ORM/query builder is in use (Prisma, Knex, Sequelize, raw pg)?
- Are there existing patterns in the codebase for error handling, validation, or middleware?

## Core Rules

1. **Layer your architecture.** Separate routes (URL mapping), controllers (request/response handling), services (business logic), and repositories (data access). Never put DB queries in route handlers because it couples HTTP concerns to data access, making both untestable and hard to reuse.
2. **Centralize error handling.** Create an error-handling middleware as the last app.use(). Throw custom AppError classes with statusCode and isOperational flag. This ensures consistent error response formatting and prevents unhandled rejections from crashing the process silently.
3. **Validate at the boundary.** Use Joi or Zod schemas to validate request body, params, and query before reaching controllers. Return 400 with structured error details so clients know exactly which fields failed and why.
4. **Use async/await with express-async-errors.** Wrap or patch route handlers so rejected promises flow to the error middleware automatically. This eliminates the need for manual try/catch in every handler, reducing boilerplate and preventing missed error cases.
5. **Configure middleware order correctly.** helmet() first for security headers, cors(), compression(), express.json() with size limits, then routes, then 404 handler, then error handler. Incorrect ordering causes security headers to be missing or errors to go unhandled.
6. **Use environment-based configuration.** Load config from environment variables using a validated config module (convict or dotenv + Zod). Never import process.env directly throughout the codebase because scattered env access is hard to audit and test.
7. **Implement request logging with correlation IDs.** Use morgan or pino-http for structured request logging. Generate a unique request ID via middleware and attach it to all logs and downstream service calls for traceability.
8. **Graceful shutdown is required.** Listen for SIGTERM and SIGINT, stop accepting new connections with server.close(), drain in-flight requests, close DB pools and Redis connections, then exit. This prevents dropped requests during deployments.
9. **Rate limit sensitive endpoints.** Apply express-rate-limit to auth endpoints (login, register, password reset) to prevent brute-force attacks. Use Redis-backed stores for distributed rate limiting across multiple instances.
10. **Test each layer independently.** Unit test services with mocked repositories. Integration test controllers with supertest against a running Express app. This layered testing catches bugs at the right level without slow end-to-end tests for everything.

## Output Format
Modular Express app with separate router files per domain, controller functions that delegate to services, service classes containing business logic, repository modules for data access, centralized error handling middleware, and a validated configuration module. Include startup and shutdown lifecycle management.

## Examples

### Example 1: Layered User Registration
**Prompt:** "Create a user registration endpoint with email validation and password hashing"
The route file defines POST /users and maps it to the controller. The controller calls the validation schema, then passes cleaned data to userService.register(). The service hashes the password, calls userRepository.create(), and returns the created user. If the email already exists, the repository throws a ConflictError which the centralized error handler maps to a 409 response.

## Advanced Techniques
- **Dependency injection with awilix** -- Use a DI container to wire services and repositories, making it trivial to swap implementations for testing and enabling constructor injection without manual wiring.
- **Request-scoped context with AsyncLocalStorage** -- Store request ID, user context, and tenant info in AsyncLocalStorage so any function in the call chain can access it without explicit parameter passing.
- **API versioning via router mounting** -- Mount versioned routers at /v1/ and /v2/ prefixes, each importing from the same service layer but using different controller/serializer pairs.
- **Health check and readiness separation** -- Expose /health/live (process running) and /health/ready (DB connected, dependencies available) as separate endpoints for Kubernetes probes.

## Common Mistakes
- Putting business logic inside route handlers, creating untestable monolithic functions that mix HTTP concerns with domain logic
- Using synchronous fs operations on the request path, which blocks the event loop and degrades throughput for all concurrent requests
- Returning stack traces to clients in production, leaking internal implementation details that aid attackers
- Forgetting to set express.json() size limits, allowing request body attacks that exhaust server memory
- Not handling promise rejections in route handlers, causing unhandled rejection warnings or silent failures instead of proper error responses
` },
  { id: 'fastapi-service', name: 'FastAPI Service Architecture', category: 'backend', description: 'Design high-performance async Python APIs with FastAPI using dependency injection, Pydantic models, and OpenAPI.', tags: ['python', 'fastapi', 'async', 'pydantic'], downloads: 6810, badge: 'popular', date: '2026-01-18', content: `---
name: FastAPI Service Architecture
trigger: When building APIs with FastAPI or async Python web services
version: 1.0.0
---

# FastAPI Service Architecture

## Purpose
Build high-performance asynchronous APIs with FastAPI that leverage Python type hints for automatic validation and documentation. Use dependency injection for clean, testable service composition. FastAPI's combination of speed (on par with Node.js and Go), automatic OpenAPI generation, and Pydantic validation makes it ideal for modern Python microservices.

## When to Trigger
- Starting a new Python API service that needs high async throughput
- Migrating from Flask or Django REST Framework to a faster async framework
- Building internal microservices that need auto-generated API documentation
- Designing a Python backend with complex dependency injection requirements

## Context Gathering
Before starting, check:
- What Python version is in use (3.10+ enables modern type hint syntax like X | None)?
- Which async database driver is planned (asyncpg for PostgreSQL, motor for MongoDB)?
- Is there an existing Pydantic v1 codebase that needs migration to v2?
- What deployment target is planned (uvicorn, gunicorn with uvicorn workers, Docker, serverless)?

## Core Rules

1. **Model everything with Pydantic.** Define separate schemas for create, update, and response operations. Use Field() for validation constraints and model_validator for cross-field rules. This enforces type safety at runtime and generates accurate OpenAPI schemas automatically.
2. **Use dependency injection extensively.** Declare dependencies with Depends() for DB sessions, auth, pagination, and feature flags. Dependencies are composable, cacheable, and testable, which eliminates global state and makes unit testing straightforward with overrides.
3. **Async all the way.** Use async def for route handlers and await for I/O. Use asyncpg or databases library instead of synchronous ORMs. Run CPU-bound work in thread pools via run_in_executor because blocking the event loop in an async handler kills throughput for all concurrent requests.
4. **Structure with APIRouter.** Group endpoints by domain (users, orders, products) in separate routers with prefixes and tags. Include router-level dependencies for shared auth so authorization is not accidentally omitted from individual endpoints.
5. **Background tasks for side effects.** Use BackgroundTasks for lightweight work like email and logging. For heavier jobs, delegate to Celery or arq with Redis because BackgroundTasks run in the same process and can starve request handling.
6. **Use lifespan events for resource management.** Define startup and shutdown logic using the lifespan context manager. Create DB connection pools on startup and close them on shutdown to prevent connection leaks and ensure clean process termination.
7. **Implement custom exception handlers.** Register exception handlers for domain-specific errors that return structured JSON responses. Map ValidationError to 422, NotFoundError to 404, and AuthorizationError to 403 consistently across all endpoints.
8. **Leverage response_model for output shaping.** Always set response_model on endpoints to control what fields are returned. This prevents accidental exposure of internal fields like password hashes or internal IDs, and it generates accurate response documentation.
9. **Use settings with pydantic-settings.** Load configuration from environment variables using a Pydantic BaseSettings class. This provides type-safe, validated configuration with sensible defaults and .env file support.
10. **Test with TestClient and dependency overrides.** Use FastAPI's built-in TestClient (based on httpx) and app.dependency_overrides to replace real dependencies with mocks. This enables fast, isolated integration tests without external services.

## Output Format
FastAPI app with typed Pydantic models for request and response, router modules grouped by domain, dependency functions for auth and DB sessions, lifespan events for startup/shutdown, custom exception handlers, and auto-generated OpenAPI docs. Include a settings module and test examples.

## Examples

### Example 1: User CRUD with Auth Dependencies
**Prompt:** "Create a FastAPI service for user management with role-based access control"
Define UserCreate, UserUpdate, and UserResponse Pydantic models with appropriate field constraints. Create a users router with endpoints protected by a get_current_user dependency. The dependency extracts and validates the JWT, returning the user object. A get_admin_user dependency composes on top to check for admin role, and is applied only to admin-only endpoints like DELETE.

## Advanced Techniques
- **Sub-dependencies for layered auth** -- Create composable dependencies like get_current_user -> get_verified_user -> get_admin_user, each adding a validation layer, so endpoints declare their exact auth requirement.
- **Custom APIRoute class for timing** -- Subclass APIRoute to add automatic request timing headers and structured logging without modifying individual endpoint code.
- **WebSocket support with dependency injection** -- FastAPI supports WebSocket endpoints with the same Depends() system, enabling authenticated real-time connections that share auth logic with HTTP endpoints.
- **Middleware for request ID propagation** -- Add middleware that generates a UUID per request, sets it in context vars, and includes it in all log entries and response headers for distributed tracing.

## Common Mistakes
- Mixing sync and async database calls in the same app, which causes the event loop to block on sync calls and degrades performance for all requests
- Defining response models that expose internal fields like password hashes or internal IDs, creating security vulnerabilities
- Skipping lifespan events for startup/shutdown of DB pools, leading to connection leaks and unclean shutdowns
- Using def instead of async def for I/O-bound handlers, which runs them in a thread pool unnecessarily and adds overhead
- Not setting response_model, allowing Pydantic model internals to leak into API responses and making the OpenAPI spec inaccurate
` },
  { id: 'django-backend', name: 'Django Backend Development', category: 'backend', description: 'Build scalable web backends with Django using its ORM, class-based views, signals, and admin customization.', tags: ['python', 'django', 'orm', 'web-framework'], downloads: 5420, badge: '', date: '2026-02-05', content: `---
name: Django Backend Development
trigger: When building web applications or APIs with Django
version: 1.0.0
---

# Django Backend Development

## Purpose
Build robust, scalable web backends with Django by leveraging its batteries-included ecosystem. Use the ORM efficiently, structure apps properly, and follow Django conventions for maintainable projects. Django's mature ecosystem provides authentication, admin, migrations, and security out of the box, making it ideal for applications where development speed and reliability matter more than raw throughput.

## When to Trigger
- Starting a new web application or API project with Python and Django
- Refactoring a Django project that has outgrown its initial structure
- Optimizing slow Django views and database queries
- Adding Django REST Framework serializers and viewsets to an existing project

## Context Gathering
Before starting, check:
- What Django version is in use (4.2+ for async view support, 5.0+ for latest features)?
- Is Django REST Framework being used for API endpoints, or is this a traditional template-rendered app?
- What database backend is configured (PostgreSQL, MySQL, SQLite)?
- Are there existing app boundaries and naming conventions to follow?

## Core Rules

1. **One app per domain concept.** Each Django app should own one bounded context (users, orders, inventory). Keep models, views, serializers, and tests within their app with app-level urls.py. This keeps apps independently deployable and prevents circular imports.
2. **Optimize ORM queries.** Use select_related() for FK joins and prefetch_related() for reverse/M2M relations. Always check queries with django-debug-toolbar during development. Use .only() or .defer() for large models to avoid fetching unnecessary columns.
3. **Use class-based views strategically.** Use generic views (ListView, CreateView) for standard CRUD. Switch to function views or custom mixins when generics add more complexity than they save. The wrong abstraction is worse than no abstraction.
4. **Manage migrations carefully.** One migration per logical change. Use RunPython for data migrations. Always test both forward and reverse migrations because a failed rollback during deployment can leave the database in an inconsistent state.
5. **Leverage signals sparingly.** Use post_save/pre_save only for cross-cutting concerns (audit logs, cache invalidation). For business logic, call service functions explicitly because signal chains create invisible coupling that is difficult to debug and test.
6. **Use a service layer for complex operations.** When business logic spans multiple models or involves external APIs, create service modules rather than putting logic in views or models. This keeps views thin, models focused on data, and business rules testable.
7. **Configure Django settings properly.** Use a settings package with base.py, development.py, and production.py. Load secrets from environment variables, never hardcode them. Use django-environ or python-decouple for clean environment variable handling.
8. **Customize the admin for operations.** Use list_display, list_filter, search_fields, and raw_id_fields to make the admin usable for support and operations teams. Add custom admin actions for bulk operations. This reduces the need for one-off management commands.
9. **Implement proper permission checks.** Use Django's permission framework or django-guardian for object-level permissions. Check permissions in views with PermissionRequiredMixin or @permission_required. Never rely solely on URL obscurity for access control.
10. **Use database indexes intentionally.** Add db_index=True on fields used in WHERE clauses and filtering. Create composite indexes with Meta.indexes for common query patterns. Run EXPLAIN ANALYZE on slow queries to verify index usage.

## Output Format
Django project with properly structured apps, model definitions with indexes and constraints, serializers for API responses, view classes or viewsets, a service layer for business logic, configured admin classes, and migration files. Include settings organized by environment.

## Examples

### Example 1: E-commerce Order Processing
**Prompt:** "Build a Django order management system with status tracking and inventory updates"
Create an orders app with Order and OrderItem models. The Order model includes status choices (pending, confirmed, shipped, delivered) and a status transition method. An OrderService class handles the create_order flow: validate inventory via InventoryService, create the order in a transaction with select_for_update on inventory rows, and queue a confirmation email. The admin registers OrderAdmin with list_display showing customer, status, and total, plus a custom "mark shipped" action.

## Advanced Techniques
- **Async views for I/O-bound endpoints** -- Django 4.2+ supports async def views that can await external API calls without blocking worker threads, ideal for aggregation endpoints that call multiple services.
- **Custom model managers for query encapsulation** -- Define managers like PublishedManager that add default filters (is_published=True), keeping query logic centralized and preventing forgotten filter conditions.
- **Database constraints for data integrity** -- Use Meta.constraints with CheckConstraint and UniqueConstraint to enforce business rules at the database level, catching violations that application code might miss.
- **Prefetch with custom querysets** -- Use Prefetch objects with custom querysets to filter and annotate related objects during prefetching, avoiding post-fetch filtering in Python.

## Common Mistakes
- N+1 queries from accessing related objects in templates or loops without prefetching, causing page loads to issue hundreds of queries
- Fat models with hundreds of methods that mix data access, business logic, and presentation concerns instead of using service layers
- Running migrations on deploy without testing reversibility, risking database inconsistency during rollback
- Using Django signals for business logic flow control, creating invisible dependencies that are nearly impossible to debug
- Forgetting to set db_index on foreign key fields used in WHERE clauses, causing slow queries on large tables
` },
  { id: 'rails-api', name: 'Ruby on Rails API Development', category: 'backend', description: 'Build RESTful APIs with Rails using ActiveRecord, serializers, concerns, and background jobs.', tags: ['ruby', 'rails', 'activerecord', 'rest-api'], downloads: 3870, badge: '', date: '2026-02-12', content: `---
name: Ruby on Rails API Development
trigger: When building APIs or web backends with Ruby on Rails
version: 1.0.0
---

# Ruby on Rails API Development

## Purpose
Build clean, conventional Rails APIs that leverage ActiveRecord patterns, proper serialization, and the Rails ecosystem. Follow convention over configuration to maximize developer productivity. Rails' opinionated structure enables teams to move fast while producing maintainable, well-organized codebases when conventions are followed properly.

## When to Trigger
- Starting a new API project with Ruby on Rails
- Converting a monolithic Rails app to API-only mode
- Adding API endpoints to an existing Rails application
- Reviewing Rails API code for performance and security best practices

## Context Gathering
Before starting, check:
- What Ruby and Rails versions are in use (Rails 7+ for modern defaults, Ruby 3.1+ for YJIT)?
- Is this an API-only app or a full Rails app that also serves APIs?
- What serialization library is already in use (Blueprinter, Alba, ActiveModel::Serializer, jbuilder)?
- What background job processor is configured (Sidekiq, GoodJob, Solid Queue)?

## Core Rules

1. **Use rails new --api for API-only apps.** Strip unnecessary middleware (cookies, sessions, flash). Include ActionCable only if WebSockets are needed. Configure CORS in the initializer to explicitly whitelist frontend origins.
2. **Serialize with care.** Use Blueprinter or Alba for JSON shaping. Never render model.to_json directly because it exposes internal columns and database structure. Define explicit attributes per serializer to control exactly what clients see.
3. **Scope queries in controllers.** Use current_user.posts.find(params[:id]) instead of Post.find(). This prevents IDOR (Insecure Direct Object Reference) vulnerabilities by ensuring all data access is scoped to the authenticated user.
4. **Use concerns for shared behavior.** Extract common model logic (Searchable, Auditable, SoftDeletable) into concerns. Keep each concern focused on one cross-cutting capability to maintain single responsibility.
5. **Background everything slow.** Use Sidekiq or GoodJob for emails, PDF generation, and external API calls. Define retry policies and dead letter queues. Monitor queue depth because unprocessed jobs indicate system health problems.
6. **Use service objects for complex operations.** When a controller action involves multiple models, external APIs, or conditional logic, extract it into a service object. This keeps controllers thin, makes business logic testable, and prevents callback chains.
7. **Version your API from day one.** Namespace routes under /api/v1/ with module-scoped controllers. This allows breaking changes in v2 without affecting existing clients, and costs almost nothing to set up initially.
8. **Use strong parameters rigorously.** Define permitted parameters explicitly in every controller. Use separate parameter methods for create and update actions because they often accept different fields. Never use permit! which allows everything.
9. **Implement authentication with devise-jwt or similar.** Use token-based auth for API-only apps. Set up refresh token rotation and token revocation. Store token deny lists in Redis for fast lookup.
10. **Test with RSpec request specs.** Write request specs that test the full stack from HTTP request to JSON response. Use FactoryBot for test data and shoulda-matchers for model validation tests. Aim for fast, isolated specs.

## Output Format
Rails API with resourceful routes namespaced under api/v1, controller actions with strong parameters, serializer classes for response shaping, model validations and scopes, service objects for business logic, Sidekiq job classes with retry policies, and RSpec request specs.

## Examples

### Example 1: Order Management API
**Prompt:** "Build a Rails API for managing customer orders with status transitions"
Define an Order model with status enum (pending, confirmed, shipped, delivered) and validations. Create an OrderSerializer with Blueprinter that includes nested line items. The OrdersController scopes all queries through current_user.orders and delegates status transitions to an OrderTransitionService that validates allowed transitions, updates inventory, and enqueues a StatusNotificationJob via Sidekiq.

## Advanced Techniques
- **Query objects for complex scoping** -- Extract complex ActiveRecord queries into dedicated query objects (OrdersByDateRangeQuery) that accept parameters and return relations, keeping models and controllers free of query complexity.
- **Interactor pattern for multi-step operations** -- Use the interactor gem to chain service steps (ValidateInventory, ChargePayment, CreateOrder) with automatic rollback on failure, providing transactional consistency across multiple operations.
- **Pagination with Pagy** -- Use Pagy instead of Kaminari for pagination because it is significantly faster and provides Link headers for API responses, following REST pagination conventions.
- **Caching with Russian Doll pattern** -- Nest cache keys so that updating an inner record automatically invalidates the outer cache, enabling aggressive caching without stale data for nested JSON responses.

## Common Mistakes
- Using ActiveRecord callbacks for business logic, creating invisible side effects that are difficult to test, debug, and reason about
- N+1 queries from not using includes() or preload(), which the bullet gem can detect in development but is often not installed
- Putting authorization logic directly in controllers instead of using Pundit policies, making authorization rules scattered and inconsistent
- Not scoping queries to the current user, allowing IDOR attacks where users can access other users' data by guessing IDs
- Returning all model attributes in API responses instead of using serializers, leaking internal database structure and sensitive fields
` },
  { id: 'spring-boot-service', name: 'Spring Boot Microservice', category: 'backend', description: 'Build production-ready Java microservices with Spring Boot using dependency injection, JPA, and actuator endpoints.', tags: ['java', 'spring-boot', 'microservices', 'jpa'], downloads: 4950, badge: '', date: '2026-01-25', content: `---
name: Spring Boot Microservice
trigger: When building microservices or APIs with Spring Boot or Java
version: 1.0.0
---

# Spring Boot Microservice

## Purpose
Build production-ready microservices with Spring Boot that leverage auto-configuration, dependency injection, and the Spring ecosystem. Follow clean architecture principles with proper layering. Spring Boot's mature ecosystem, strong typing, and extensive library support make it the standard choice for enterprise Java microservices that need reliability, observability, and long-term maintainability.

## When to Trigger
- Starting a new Java or Kotlin microservice with Spring Boot
- Migrating a legacy Java application to Spring Boot
- Adding REST or gRPC endpoints to an existing Spring Boot service
- Reviewing Spring Boot project structure, configuration, or dependency injection patterns

## Context Gathering
Before starting, check:
- What Java/Kotlin version is in use (Java 17+ for modern Spring Boot 3.x, virtual threads with Java 21)?
- Is Spring Boot 3.x (Jakarta EE) or 2.x (javax) in use, as this affects all annotations and dependencies?
- What database and persistence strategy is planned (Spring Data JPA, JDBC Template, R2DBC for reactive)?
- Are there existing patterns for error handling, DTOs, or service communication in the organization?

## Core Rules

1. **Layer strictly.** Controller -> Service -> Repository. Controllers handle HTTP concerns only. Services contain business logic and transaction boundaries. Repositories do data access via Spring Data JPA. This separation makes each layer independently testable and replaceable.
2. **Use constructor injection.** Prefer constructor injection over @Autowired field injection for testability and immutability. Lombok's @RequiredArgsConstructor reduces boilerplate. Field injection hides dependencies and makes classes impossible to construct in unit tests without Spring context.
3. **Configure profiles for environments.** Use application-{profile}.yml for dev/staging/prod. Externalize secrets with environment variables or Spring Cloud Config. Never hardcode connection strings because they differ across environments and secrets leak into version control.
4. **Enable actuator endpoints.** Expose /health, /info, /metrics, and /prometheus. Implement custom health indicators for external dependencies (DB, cache, message broker). These endpoints are critical for Kubernetes probes and monitoring systems.
5. **Handle exceptions globally.** Use @ControllerAdvice with @ExceptionHandler methods. Map domain exceptions to proper HTTP status codes and return RFC 7807 Problem Details format for consistent, machine-readable error responses.
6. **Use DTOs for API boundaries.** Never expose JPA entities directly in API responses because entity changes would break the API contract. Use separate request DTOs, response DTOs, and MapStruct or manual mappers to convert between layers.
7. **Configure transactions at the service layer.** Place @Transactional on service methods, not controllers or repositories. Use readOnly=true for queries to enable database optimizations. Understand proxy-based transaction behavior to avoid self-invocation bypassing transactions.
8. **Implement structured logging.** Use SLF4J with Logback or Log4j2. Include MDC (Mapped Diagnostic Context) for request IDs and user context. Output JSON format in production for log aggregation systems.
9. **Write tests at multiple levels.** Use @WebMvcTest for controller tests (no full context). @DataJpaTest for repository tests with embedded DB. @SpringBootTest sparingly for full integration tests. Testcontainers for realistic database testing.
10. **Use Spring Security for authentication and authorization.** Configure SecurityFilterChain beans for authentication. Use @PreAuthorize annotations for method-level authorization. Define security at the configuration level, not scattered across controllers.

## Output Format
Spring Boot application with layered packages (controller, service, repository, model, dto, config, exception), entity classes with JPA annotations, DTOs with validation annotations, repository interfaces extending JpaRepository, service classes with transaction annotations, a global exception handler, actuator configuration, and profile-specific YAML files.

## Examples

### Example 1: Product Catalog Service
**Prompt:** "Build a Spring Boot product catalog microservice with search and pagination"
Define a Product entity with JPA annotations and a ProductRepository extending JpaRepository with custom query methods. Create ProductCreateRequest and ProductResponse DTOs. The ProductService handles business rules (price validation, category assignment) with @Transactional. ProductController uses @PageableDefault for pagination and maps between DTOs and entities. A GlobalExceptionHandler catches ConstraintViolationException and maps it to a 400 Problem Details response.

## Advanced Techniques
- **Virtual threads for high-concurrency I/O** -- On Java 21+, configure Spring Boot to use virtual threads for request handling, dramatically increasing throughput for I/O-bound services without reactive programming complexity.
- **Spring Data Specifications for dynamic queries** -- Use JPA Specifications to build type-safe, composable query predicates, enabling dynamic filtering without writing raw JPQL or criteria queries for every search combination.
- **Flyway/Liquibase for schema management** -- Integrate database migration tools that run automatically on startup, ensuring schema is always in sync with code and migrations are version-controlled.
- **Spring Cloud OpenFeign for service calls** -- Use declarative HTTP clients with automatic load balancing and circuit breakers for inter-service communication, reducing boilerplate and centralizing resilience configuration.

## Common Mistakes
- Anemic domain models with only getters/setters and all logic in services, missing the opportunity to encapsulate business rules close to the data they protect
- Catching and swallowing exceptions without logging, creating silent failures that are nearly impossible to diagnose in production
- Using @Transactional on controller methods instead of service methods, coupling transaction boundaries to the HTTP layer and preventing reuse
- Exposing JPA entities in REST responses, causing LazyInitializationException and leaking internal database structure
- Not testing with realistic databases via Testcontainers, leading to tests that pass with H2 but fail against PostgreSQL due to dialect differences
` },
  { id: 'go-http-server', name: 'Go HTTP Server Design', category: 'backend', description: 'Build efficient HTTP servers in Go using the standard library, middleware patterns, and proper error handling.', tags: ['golang', 'http', 'server', 'concurrency'], downloads: 4210, badge: '', date: '2026-02-20', content: `---
name: Go HTTP Server Design
trigger: When building HTTP servers or APIs in Go
version: 1.0.0
---

# Go HTTP Server Design

## Purpose
Build efficient, idiomatic Go HTTP servers using the standard library and minimal dependencies. Leverage Go's concurrency model and strong typing for reliable, high-performance services. Go's compiled binary deployment, low memory footprint, and built-in concurrency make it ideal for high-throughput API servers and infrastructure services.

## When to Trigger
- Starting a new Go HTTP server or REST API project
- Building internal microservices that need high throughput and low latency
- Migrating from a framework-heavy setup to idiomatic Go patterns
- Reviewing Go server code for concurrency safety and proper resource management

## Context Gathering
Before starting, check:
- What Go version is in use (1.22+ for enhanced ServeMux with method routing, 1.21+ for slog)?
- Is a router library already in use (chi, gorilla/mux, or standard library)?
- What database driver and connection pool library is being used (pgx, database/sql)?
- Is this a standalone service or part of a larger microservice system with service discovery?

## Core Rules

1. **Use http.ServeMux (Go 1.22+) or chi router.** The new standard mux supports method matching and path parameters natively. Avoid heavy frameworks because Go's stdlib is production-ready for HTTP and adding frameworks obscures the simplicity that makes Go servers easy to reason about.
2. **Middleware as function wrappers.** Write middleware as func(http.Handler) http.Handler. Chain logging, auth, CORS, and recovery middleware. Keep middleware stateless and composable so they can be reordered and reused across different route groups.
3. **Return errors, don't panic.** Use custom handler types that return errors: type appHandler func(w, r) error. Wrap them to convert errors into HTTP responses centrally. Panics in handlers crash goroutines or produce incomplete responses.
4. **Use context for cancellation and values.** Pass request-scoped values (user ID, trace ID) via context. Respect ctx.Done() in long operations. Set server timeouts (ReadTimeout, WriteTimeout, IdleTimeout) to prevent slow client attacks.
5. **Graceful shutdown is mandatory.** Listen for SIGTERM, call server.Shutdown(ctx) with a deadline. Drain in-flight requests before exiting. Use errgroup for managing multiple goroutines because leaked goroutines accumulate memory over the lifetime of the process.
6. **Inject dependencies via struct methods.** Define a server or application struct that holds dependencies (DB pool, logger, config). Attach handler methods to this struct. This avoids global state and makes handlers testable with mock dependencies.
7. **Use structured logging with slog.** Go 1.21+ includes slog for structured, leveled logging. Create a logger in main, pass it via the server struct. Log request method, path, status, duration, and request ID as structured fields for queryability.
8. **Handle JSON encoding/decoding safely.** Use json.NewDecoder with DisallowUnknownFields and MaxBytesReader to prevent oversized payloads and unexpected fields. Define separate request and response structs rather than reusing domain types.
9. **Implement health check endpoints.** Expose /healthz (liveness) and /readyz (readiness). Liveness returns 200 with no I/O. Readiness checks database and cache connectivity. These are essential for Kubernetes pod management.
10. **Use database/sql or pgx with connection pooling.** Configure MaxOpenConns, MaxIdleConns, and ConnMaxLifetime on the pool. Always defer rows.Close() and check for rows.Err() after iteration. Use context-aware query methods (QueryContext, ExecContext).

## Output Format
Go HTTP server with a main function that sets up dependencies, a server struct with handler methods, middleware chain, structured JSON error responses, graceful shutdown with signal handling, and health check endpoints. Include Dockerfile for deployment.

## Examples

### Example 1: RESTful Resource API
**Prompt:** "Build a Go HTTP server for managing a bookstore catalog with CRUD operations"
Define a Server struct holding a *pgxpool.Pool and *slog.Logger. Register routes on http.ServeMux with method patterns (GET /books/{id}, POST /books). Each handler method decodes the request, calls a store method on the pool, and encodes the response. Errors are returned from handlers and converted to JSON error responses by a wrapper function. Middleware logs each request with duration and attaches a request ID via context.

## Advanced Techniques
- **errgroup for concurrent operations** -- Use golang.org/x/sync/errgroup to run multiple independent I/O operations concurrently within a handler, collecting results and errors safely without manual goroutine management.
- **Table-driven handler tests** -- Write table-driven tests using httptest.NewRequest and httptest.NewRecorder, parameterizing inputs and expected outputs for comprehensive handler coverage with minimal code.
- **Embed static files with go:embed** -- Use the embed package to bundle HTML templates, migration files, or OpenAPI specs directly into the binary, eliminating external file dependencies in deployment.
- **Middleware for request timeout enforcement** -- Wrap handlers with http.TimeoutHandler to enforce per-endpoint timeout policies, returning 503 if processing exceeds the deadline.

## Common Mistakes
- Using global mutable state instead of passing dependencies via struct methods or closures, making code untestable and race-condition-prone
- Goroutine leaks from missing context cancellation, causing memory growth that is difficult to diagnose without profiling
- Ignoring the error return from http.ListenAndServe, which means the server can fail to start without any error message
- Not setting server timeouts, allowing slow clients to hold connections open indefinitely (Slowloris attack)
- Forgetting to call rows.Close() or check rows.Err(), causing connection pool exhaustion and missed partial-result errors
` },
  { id: 'graphql-api', name: 'GraphQL API Design', category: 'backend', description: 'Design efficient GraphQL APIs with proper schema design, resolvers, DataLoader batching, and security controls.', tags: ['graphql', 'api-design', 'schema', 'resolvers'], downloads: 5630, badge: 'popular', date: '2026-01-22', content: `---
name: GraphQL API Design
trigger: When designing or implementing GraphQL APIs
version: 1.0.0
---

# GraphQL API Design

## Purpose
Design GraphQL APIs that are efficient, secure, and developer-friendly. Prevent common pitfalls like N+1 queries and unbounded queries while providing flexible data fetching for clients. GraphQL excels when clients have diverse data needs across related entities, reducing over-fetching and under-fetching compared to REST, but requires careful design to avoid performance and security traps.

## When to Trigger
- Designing a new GraphQL API schema from scratch
- Adding GraphQL to an existing backend alongside or replacing REST endpoints
- Optimizing GraphQL resolvers for performance (N+1 queries, batching)
- Implementing security controls (depth limiting, cost analysis) on a GraphQL API

## Context Gathering
Before starting, check:
- What GraphQL server library is in use (Apollo Server, graphql-yoga, Strawberry, graphql-java)?
- What client frameworks will consume this API (Apollo Client, Relay, urql)?
- What is the data model complexity and depth of relationships between entities?
- Are there existing REST APIs that this GraphQL layer will wrap or replace?

## Core Rules

1. **Design schema first.** Start with the client's data needs, not your database schema. Use domain language for type names. Use Connections (edges/nodes) for paginated lists instead of bare arrays, because bare arrays cannot support cursor-based pagination or metadata.
2. **Batch with DataLoader.** Every relationship resolver must use DataLoader to batch and cache DB calls within a request. This eliminates N+1 queries that would otherwise make deeply nested queries issue hundreds of database calls.
3. **Limit query complexity.** Implement depth limiting (max 7-10 levels), cost analysis (assign weights to fields), and rate limiting per client. Reject queries exceeding thresholds before execution to prevent malicious queries that could crash your server.
4. **Use input types and enums.** Define dedicated Input types for mutations. Use enums for finite value sets. Add descriptions to all types and fields because they become API documentation automatically via introspection.
5. **Mutations return affected objects.** Every mutation should return the created/updated entity plus any user errors as a union type or errors field. Never return bare booleans because clients need the updated data to refresh their cache.
6. **Implement field-level authorization.** Check permissions per field, not just per query. A user may be allowed to see their own profile but not the email field of other users. Use directives or resolver-level checks to enforce this.
7. **Use persisted queries in production.** Allow only pre-registered query hashes instead of arbitrary query strings. This prevents query injection attacks and enables CDN caching of GET-based GraphQL requests.
8. **Design for caching.** Add globally unique IDs to all types so clients can normalize and cache entities. Use @cacheControl directives to set max-age per type and field. Consider response-level caching with Redis for expensive queries.
9. **Handle errors with union types.** For mutations, return union types like CreateUserResult = User | ValidationError | NotFoundError. This makes error handling type-safe and forces clients to handle all cases, unlike throwing generic errors.
10. **Version via schema evolution, not URL versioning.** Add new fields and types without removing old ones. Mark deprecated fields with @deprecated(reason: "Use newField instead"). Monitor usage of deprecated fields before removal.

## Output Format
GraphQL schema with type definitions including Connection types for pagination, resolvers with DataLoader integration, mutation patterns with union type error handling, depth and cost limiting configuration, and field-level authorization directives.

## Examples

### Example 1: E-commerce Product Catalog
**Prompt:** "Design a GraphQL API for a product catalog with categories, reviews, and search"
Define Product, Category, and Review types with Connection-based pagination. The products query accepts filter arguments (category, priceRange, searchQuery) and returns a ProductConnection with edges, nodes, and pageInfo. Each Product has a reviews field that uses a ReviewDataLoader to batch-load reviews for all products in a single query. The addReview mutation returns AddReviewResult = Review | ValidationError | NotFoundError to give clients type-safe error handling.

## Advanced Techniques
- **Relay-style global IDs** -- Encode type and database ID into opaque global IDs (base64 of "Product:123") so clients can refetch any node without knowing the type, enabling generic cache normalization.
- **Schema stitching or federation** -- Use Apollo Federation to compose a single GraphQL API from multiple microservice subgraphs, each owning its domain types, enabling independent deployment and scaling.
- **Subscription with WebSocket** -- Implement GraphQL subscriptions for real-time features using graphql-ws protocol, with proper authentication during the connection init phase and clean connection lifecycle management.
- **Automatic persisted queries (APQ)** -- Clients send a query hash first; if the server has it cached, execute immediately. Otherwise, client sends the full query which gets cached. This reduces bandwidth for frequently used queries.

## Common Mistakes
- Exposing database IDs directly instead of using opaque global IDs, coupling clients to your database schema and making ID format changes impossible
- Allowing unlimited nested queries without depth or cost limits, enabling denial-of-service attacks via deeply nested or wide queries
- Creating separate query fields when arguments on existing fields would suffice, bloating the schema with redundant entry points
- Not using DataLoader for relationship resolvers, causing N+1 query problems that multiply with nesting depth
- Returning generic error strings from mutations instead of typed error unions, forcing clients into fragile string matching for error handling
` },
  { id: 'grpc-services', name: 'gRPC Service Development', category: 'backend', description: 'Build high-performance gRPC services with Protocol Buffers, streaming patterns, and proper error handling.', tags: ['grpc', 'protobuf', 'microservices', 'rpc'], downloads: 3150, badge: '', date: '2026-03-01', content: `---
name: gRPC Service Development
trigger: When building gRPC services or working with Protocol Buffers
version: 1.0.0
---

# gRPC Service Development

## Purpose
Build efficient inter-service communication with gRPC using Protocol Buffers for schema-first API design. Leverage streaming, code generation, and strong typing for reliable microservice architectures. gRPC's binary protocol, HTTP/2 multiplexing, and cross-language code generation make it the preferred choice for internal microservice communication where performance and strict contracts matter.

## When to Trigger
- Building service-to-service communication in a microservice architecture
- Implementing streaming APIs for real-time data feeds or file transfers
- Replacing REST-based internal APIs with a more efficient protocol
- Designing Protocol Buffer message schemas and service definitions

## Context Gathering
Before starting, check:
- What programming languages are used across services that will communicate (Go, Java, Python, Node.js)?
- Is there an existing protobuf style guide or schema registry in the organization?
- What are the latency and throughput requirements for inter-service calls?
- Is gRPC-Web or a gateway needed for browser client access?

## Core Rules

1. **Design protobufs carefully.** Use proto3 syntax. Package by domain (user.v1, order.v1). Reserve field numbers when removing fields. Add comments on every message and rpc because proto files are the canonical API documentation.
2. **Choose the right streaming pattern.** Unary for simple request/response. Server streaming for feeds or large results. Client streaming for uploads. Bidirectional for chat or real-time sync. Using the wrong pattern either wastes resources or limits functionality.
3. **Use proper gRPC status codes.** NOT_FOUND (5), ALREADY_EXISTS (6), PERMISSION_DENIED (7), INVALID_ARGUMENT (3), INTERNAL (13). Attach error details with google.rpc.Status for rich errors that clients can programmatically inspect.
4. **Implement interceptors for cross-cutting concerns.** Auth, logging, metrics, and tracing as unary/stream interceptors. They are the gRPC equivalent of HTTP middleware and keep handlers focused on business logic.
5. **Version your APIs.** Use package versioning (myapi.v1, myapi.v2). Never change field numbers or types in existing messages. Add new fields with new numbers for backward compatibility because changing numbers breaks all existing clients at the wire level.
6. **Set deadlines on every RPC call.** Every client call should include a deadline or timeout. Without deadlines, a slow downstream service can cause cascading resource exhaustion across the entire call chain. Propagate remaining deadline to downstream calls.
7. **Use buf for protobuf management.** Buf provides linting (enforcing style), breaking change detection, and code generation management. Integrate buf lint and buf breaking into CI to catch schema problems before they reach production.
8. **Implement health checking protocol.** Use the standard grpc.health.v1.Health service so load balancers and orchestrators can check service readiness. Return SERVING, NOT_SERVING, or per-service health status.
9. **Handle large payloads with streaming.** gRPC has a default 4MB message size limit. For larger data, use streaming instead of increasing the limit. Stream chunks of data and reassemble on the receiving side.
10. **Use reflection for debugging.** Enable gRPC server reflection in development and staging environments. This allows tools like grpcurl and Postman to discover services and test RPCs without proto files.

## Output Format
Proto file definitions with service and message types, buf.yaml configuration for linting, generated service stubs, server implementation with interceptors for auth and logging, client wrapper with deadline management, and health check service registration.

## Examples

### Example 1: Order Processing Service
**Prompt:** "Design a gRPC service for order processing with status streaming"
Define order.v1 package with OrderService containing CreateOrder (unary), GetOrder (unary), and WatchOrderStatus (server streaming) RPCs. CreateOrder takes CreateOrderRequest with line items and returns CreateOrderResponse with order ID. WatchOrderStatus streams OrderStatusUpdate messages as the order progresses through states. Implement a server-side interceptor that extracts the auth token from metadata, validates it, and injects user context.

## Advanced Techniques
- **gRPC-Gateway for REST compatibility** -- Generate a REST API proxy from proto annotations so browser clients can call gRPC services via REST, getting the best of both worlds without maintaining two API definitions.
- **Client-side load balancing** -- Use gRPC's built-in client-side load balancing with a service resolver (DNS, xDS) to distribute calls across server instances without a separate load balancer for internal traffic.
- **Channelz for debugging** -- Enable channelz to expose internal gRPC state (connections, subchannel health, call statistics) for debugging connectivity and performance issues in production.
- **Protobuf field masks** -- Use google.protobuf.FieldMask in update RPCs so clients specify exactly which fields to modify, enabling partial updates without overwriting unspecified fields.

## Common Mistakes
- Changing field numbers in published proto files, which breaks wire compatibility silently and corrupts data in transit
- Using proto maps when ordering matters, because maps are unordered by specification and the iteration order varies across languages
- Ignoring deadline propagation across service calls, causing downstream calls to continue executing after the original caller has timed out
- Not reserving removed field numbers, allowing future developers to accidentally reuse numbers with different types
- Sending large payloads as single messages instead of streaming, hitting size limits and consuming excessive memory on both sides
` },
  { id: 'rest-versioning', name: 'REST API Versioning', category: 'backend', description: 'Implement sustainable REST API versioning strategies with proper deprecation, migration paths, and backward compatibility.', tags: ['rest', 'api-versioning', 'backward-compatibility', 'migration'], downloads: 2840, badge: '', date: '2026-03-08', content: `---
name: REST API Versioning
trigger: When planning API versioning strategies or managing breaking changes
version: 1.0.0
---

# REST API Versioning

## Purpose
Implement API versioning that balances evolution speed with consumer stability. Choose the right versioning strategy and manage breaking changes with clear deprecation policies. Proper versioning prevents you from being stuck with early design decisions forever while protecting existing consumers from unexpected breakage.

## When to Trigger
- Planning a versioning strategy for a new public or partner API
- Introducing a breaking change to an existing API and needing a migration path
- Setting up deprecation timelines and sunset policies for old API versions
- Evaluating whether a change qualifies as breaking or additive

## Context Gathering
Before starting, check:
- Is this a public API consumed by external developers, or an internal API between owned services?
- How many active consumers exist and can they be coordinated for migration?
- What is the current versioning approach (if any) and what tools support it?
- Are there contractual SLAs or partner agreements that mandate backward compatibility windows?

## Core Rules

1. **Pick one versioning strategy.** URL path (/v1/users) is most visible and cacheable. Header versioning (Accept: application/vnd.api.v1+json) is cleaner but harder to test. Query param (?version=1) is pragmatic. Be consistent across all endpoints.
2. **Define what constitutes a breaking change.** Removing fields, renaming fields, changing types, altering validation rules, or changing error formats are breaking. Adding optional fields is not. Document this definition so all team members apply it consistently.
3. **Sunset with timelines.** Add Sunset and Deprecation headers to old versions. Give consumers 6-12 months notice. Provide migration guides. Log usage of deprecated endpoints to track adoption and identify consumers who need outreach.
4. **Use additive-only changes for minor versions.** New optional fields, new endpoints, and new enum values can be added without a version bump if clients handle unknown fields gracefully. This is the preferred way to evolve an API.
5. **Transform at the boundary.** Keep internal logic version-agnostic. Use serializer layers to transform domain objects to version-specific response shapes. Route v1 and v2 to the same service layer so business logic is never duplicated.
6. **Test backward compatibility in CI.** Run contract tests that verify old API versions still return expected shapes. Use tools like Pact or OpenAPI diff to detect breaking changes automatically before they reach production.
7. **Communicate changes through a changelog.** Maintain a developer-facing changelog that documents every API change with the version it appears in, whether it is breaking or additive, and what action consumers should take.
8. **Redirect removed endpoints, don't 404.** When an endpoint moves from v1 to v2 with a different structure, return a 301 or a clear 410 Gone with a Link header pointing to the new endpoint. This helps developers discover the migration path.
9. **Plan for emergency breaking changes.** Security vulnerabilities may require immediate breaking changes. Have a fast-track process: patch the vulnerability, notify consumers with a tight deadline, and provide automated migration tooling where possible.
10. **Default unversioned requests to the latest stable version.** If a client does not specify a version, route to the current stable version (not bleeding edge). Document this behavior clearly so clients opt into newer versions explicitly.

## Output Format
Versioning strategy document with URL patterns, response transformation layer architecture, deprecation header examples, migration timeline for each version, backward compatibility CI test configuration, and a consumer communication plan.

## Examples

### Example 1: User Profile API v2 Migration
**Prompt:** "Our user API needs to change from a single name field to firstName/lastName"
This is a breaking change requiring a new version. In v2, add firstName and lastName fields and remove name. During migration, add both name (deprecated) and firstName/lastName to v1 responses by transforming at the serializer layer. Set Sunset header on v1 user endpoints to 6 months out. Log v1 usage to identify consumers. The v1 and v2 controllers both call the same UserService which always works with firstName/lastName internally.

## Advanced Techniques
- **Content negotiation versioning** -- Use Accept header with vendor MIME types (application/vnd.myapi.v2+json) for clean URLs while still supporting version-specific response shapes, ideal for APIs where URL versioning feels wrong.
- **Feature flags instead of versions for internal APIs** -- For internal service-to-service APIs, use capability flags instead of version numbers, allowing gradual rollout of new fields without coordinating version bumps across services.
- **API diff tools in CI** -- Run openapi-diff or similar tools in CI that compare the current OpenAPI spec against the last released version, automatically flagging breaking changes that need a version bump.
- **Consumer-driven contract testing** -- Use Pact or similar tools where API consumers publish their expectations, and the provider verifies all contracts on every build, catching compatibility issues before deployment.

## Common Mistakes
- Running more than 2-3 concurrent API versions, causing the maintenance burden to grow exponentially as each version needs testing, documentation, and bug fixes
- Making breaking changes without version bumps, blindsiding consumers with unexpected failures in production
- Coupling internal data models to API response shapes, forcing a new API version every time the database schema changes
- Not logging usage of deprecated endpoints, making it impossible to know when it is safe to remove old versions
- Sunsetting versions without adequate notice or migration tooling, destroying trust with API consumers
` },
  { id: 'rate-limiting', name: 'API Rate Limiting', category: 'backend', description: 'Implement effective rate limiting with token bucket, sliding window, and tiered limit strategies for API protection.', tags: ['rate-limiting', 'api-security', 'throttling', 'redis'], downloads: 4670, badge: '', date: '2026-02-15', content: `---
name: API Rate Limiting
trigger: When implementing rate limiting, throttling, or API quota management
version: 1.0.0
---

# API Rate Limiting

## Purpose
Protect APIs from abuse and ensure fair usage with rate limiting. Implement the right algorithm for your use case and communicate limits clearly to API consumers. Without rate limiting, a single misbehaving client or attacker can consume all server resources, degrading the experience for every other user.

## When to Trigger
- Adding rate limiting to a new or existing API
- Choosing between rate limiting algorithms for specific traffic patterns
- Debugging 429 responses or configuring rate limit headers
- Designing tiered API access plans with different rate limits per tier

## Context Gathering
Before starting, check:
- What is the expected traffic pattern (steady, bursty, seasonal spikes)?
- Is the application deployed across multiple instances requiring distributed rate limiting?
- Are there different client tiers (anonymous, free, premium, partner) with different limits?
- Which endpoints are most expensive and need separate per-endpoint limits?

## Core Rules

1. **Choose the right algorithm.** Token bucket for bursty traffic (allows short spikes). Sliding window for smooth enforcement. Fixed window is simplest but allows 2x burst at window boundaries. Leaky bucket for constant-rate processing. The wrong algorithm either blocks legitimate traffic or fails to prevent abuse.
2. **Use Redis for distributed limits.** Store counters in Redis with MULTI/EXEC for atomicity. Use Lua scripts for sliding window log. Set TTL on keys to auto-expire. Consider Redis Cluster for high availability because rate limiting must survive Redis failures gracefully.
3. **Return standard headers.** Include X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset (Unix timestamp), and Retry-After on 429 responses. Follow IETF draft-ietf-httpapi-ratelimit-headers so clients can implement backoff automatically.
4. **Tier limits by authentication.** Anonymous: 60/hour. Authenticated: 1000/hour. Premium: 10000/hour. Apply per-endpoint limits for expensive operations (search, export) separate from global limits because a single expensive endpoint can dominate resource usage.
5. **Rate limit by the right key.** API key for authenticated requests. IP address for anonymous (careful with shared IPs/proxies). Combine user+endpoint for fine-grained control. Incorrect key selection either blocks legitimate shared-IP users or fails to limit individual abusers.
6. **Implement graceful degradation on Redis failure.** If Redis is unavailable, fall back to allowing requests (fail open) rather than blocking all traffic. Log the failure and alert immediately. A rate limiter outage should not become a total service outage.
7. **Exempt critical paths from rate limiting.** Health check endpoints, internal service-to-service calls, and monitoring probes should bypass rate limits. Use a whitelist of IP ranges or service accounts for exemption.
8. **Log rate limit events for analysis.** Record when clients hit rate limits, which endpoints are most limited, and which clients are consistently at their limits. This data informs limit tuning and identifies clients that need higher tiers.
9. **Apply rate limits early in the middleware chain.** Rate limiting should happen before expensive operations like authentication token validation, request body parsing, and database queries. Rejecting excess requests early conserves maximum resources.
10. **Support burst allowances.** Allow short bursts above the sustained rate (e.g., 100 requests in 10 seconds against a 500/hour limit) using token bucket or sliding window with burst configuration. This accommodates legitimate batch operations without raising the sustained limit.

## Output Format
Rate limiting middleware with configurable algorithm selection, Redis integration with Lua scripts for atomicity, standard response headers on all responses, tiered limit configuration per authentication level, per-endpoint overrides for expensive operations, and graceful fallback on Redis failure.

## Examples

### Example 1: Tiered API Rate Limiting
**Prompt:** "Implement rate limiting for a public API with free and paid tiers"
Configure a sliding window rate limiter backed by Redis. Free tier gets 100 requests per hour per API key, paid tier gets 5000. The /search endpoint has an additional per-endpoint limit of 20/minute for free and 200/minute for paid because it is computationally expensive. On 429 responses, return Retry-After header with seconds until the window resets. Include X-RateLimit-* headers on every successful response so clients can monitor their usage proactively.

## Advanced Techniques
- **Sliding window log with Lua** -- Use a Redis sorted set with timestamp scores and a Lua script to atomically count and trim entries, providing precise sliding window rate limiting without the boundary burst problem of fixed windows.
- **Adaptive rate limiting** -- Dynamically adjust rate limits based on server load (CPU, memory, response latency). When the server is under stress, temporarily reduce limits for non-critical endpoints to protect core functionality.
- **Client-specific rate limit overrides** -- Allow support teams to temporarily increase limits for specific clients via an admin API, useful when a client has a legitimate one-time need for higher throughput.
- **Rate limit with quotas and burst** -- Combine long-term quotas (10000/day) with short-term burst limits (100/minute) using nested rate limiters, preventing both sustained abuse and sudden spikes.

## Common Mistakes
- Using fixed window counters without understanding the 2x boundary burst problem, where a client can send double the intended rate by splitting requests across the window boundary
- Rate limiting without clear 429 responses and Retry-After headers, leaving clients guessing when they can retry
- Blocking internal health checks or monitoring with rate limits, causing false alarms in orchestration systems
- Using IP-only rate limiting for authenticated APIs, punishing all users behind a corporate NAT or VPN
- Making rate limits too aggressive initially, blocking legitimate usage patterns and creating a poor developer experience
` },
  { id: 'jwt-auth', name: 'JWT Authentication', category: 'backend', description: 'Implement secure JWT-based authentication with proper token lifecycle, refresh tokens, and revocation strategies.', tags: ['jwt', 'authentication', 'security', 'tokens'], downloads: 7120, badge: 'popular', date: '2026-01-10', content: `---
name: JWT Authentication
trigger: When implementing JWT authentication or token-based auth systems
version: 1.0.0
---

# JWT Authentication

## Purpose
Implement secure JWT-based authentication with proper signing, validation, refresh token rotation, and revocation. Balance statelessness with security requirements. JWTs enable scalable, stateless authentication across distributed services, but their security depends entirely on correct implementation of signing, validation, storage, and revocation.

## When to Trigger
- Implementing token-based authentication for an API or SPA
- Setting up refresh token rotation and revocation strategies
- Migrating from session-based authentication to JWT
- Reviewing JWT implementation for security vulnerabilities

## Context Gathering
Before starting, check:
- Is this a single service or a microservice architecture where multiple services need to validate tokens?
- What client types will consume the API (SPA, mobile app, server-to-server)?
- Is there an existing identity provider (Auth0, Cognito, Keycloak) or is this custom auth?
- What secrets management solution is available for storing signing keys?

## Core Rules

1. **Use RS256 or ES256, not HS256 for production.** Asymmetric algorithms let services verify tokens without the signing secret. Rotate keys via JWKS endpoint. Keep private keys in secrets management because a leaked HS256 secret lets anyone forge tokens.
2. **Short-lived access tokens, long-lived refresh tokens.** Access tokens: 15 minutes. Refresh tokens: 7-30 days, stored httpOnly, secure, sameSite cookie. Rotate refresh tokens on each use and detect reuse as a breach because it indicates token theft.
3. **Minimal claims in the payload.** Include sub (user ID), iat, exp, and roles. Never store sensitive data (email, PII) in JWTs because they are base64 encoded, not encrypted, and anyone can decode the payload.
4. **Validate everything on every request.** Check signature, exp, iat, iss, aud claims. Reject tokens with none algorithm. Maintain a short deny-list in Redis for revoked tokens (logout, password change) to handle the gap between revocation and expiry.
5. **Handle token refresh securely.** Refresh endpoint should issue new access + refresh token pair. Invalidate old refresh token. If a refresh token is reused, invalidate all tokens for that user because reuse means the token was stolen.
6. **Implement key rotation without downtime.** Publish multiple keys in the JWKS endpoint. Sign new tokens with the newest key. Verify tokens against all active keys. Retire old keys only after all tokens signed with them have expired.
7. **Use audience (aud) claim for multi-service environments.** Each service should check that the token's aud claim matches its own identifier. This prevents tokens issued for one service from being used on another.
8. **Add fingerprint binding for additional security.** Hash a random value stored in a secure cookie and include the hash in the JWT. On verification, recompute the hash from the cookie and compare. This binds the token to the browser, preventing stolen tokens from being used elsewhere.
9. **Handle clock skew in token validation.** Allow 30-60 seconds of clock skew when checking exp and iat claims because server clocks are never perfectly synchronized, especially across cloud regions.
10. **Log all authentication events.** Log successful logins, failed attempts, token refreshes, and logouts with IP address and user agent. Alert on anomalous patterns like rapid login attempts from different IPs or refresh token reuse.

## Output Format
Auth middleware that validates JWT on every request, a token service with sign/verify/refresh methods, login and logout endpoints, JWKS key rotation setup with multiple active keys, refresh token storage with rotation and breach detection, and a Redis-based token deny-list for revocation.

## Examples

### Example 1: SPA Authentication Flow
**Prompt:** "Implement JWT auth for a React SPA with secure token storage"
The login endpoint validates credentials and returns an access token in the response body (for Authorization header use) and a refresh token in an httpOnly, secure, sameSite=strict cookie. The auth middleware extracts the access token from the Authorization header, validates it against the JWKS endpoint, checks the Redis deny-list, and injects the user context. When the access token expires, the client calls /auth/refresh which reads the refresh cookie, validates it, rotates it, and returns a new access token.

## Advanced Techniques
- **Token families for cascade revocation** -- Assign a family ID to each refresh token chain. When reuse is detected, revoke the entire family. This ensures that even if an attacker got one token, they cannot continue using any token from that chain.
- **Sliding window refresh token expiry** -- Reset the refresh token expiry on each use so active users never need to re-login, while inactive users' tokens expire naturally after the configured period.
- **Encrypted JWTs (JWE) for sensitive claims** -- When tokens must pass through untrusted intermediaries and claims contain sensitive data, use JWE to encrypt the payload. This adds overhead but prevents claim inspection.
- **Service-to-service JWT with short expiry** -- For machine-to-machine auth, issue JWTs with 5-minute expiry and no refresh tokens. Services request new tokens as needed. This eliminates the need for token revocation in service meshes.

## Common Mistakes
- Storing JWTs in localStorage, which is vulnerable to XSS attacks because any JavaScript on the page can read and exfiltrate the token
- Using long-lived access tokens without refresh token rotation, meaning a stolen token grants access for days or weeks
- Accepting tokens with the "none" algorithm, which is a well-known attack that bypasses signature verification entirely
- Not validating the iss and aud claims, allowing tokens from different environments or services to be accepted
- Putting sensitive user data in JWT claims, forgetting that JWTs are merely base64 encoded and anyone can decode the payload
` },
  { id: 'oauth2-integration', name: 'OAuth2 Provider Integration', category: 'backend', description: 'Integrate OAuth2 flows for third-party authentication with proper state management and token exchange.', tags: ['oauth2', 'authentication', 'social-login', 'openid-connect'], downloads: 4380, badge: '', date: '2026-02-08', content: `---
name: OAuth2 Provider Integration
trigger: When implementing OAuth2 login, social auth, or third-party API authorization
version: 1.0.0
---

# OAuth2 Provider Integration

## Purpose
Implement secure OAuth2 authorization flows for social login and third-party API access. Handle the full lifecycle from authorization request to token management. OAuth2 is the industry standard for delegated authorization, enabling users to grant limited access to their data on external platforms without sharing passwords.

## When to Trigger
- Adding "Sign in with Google/GitHub/Microsoft" social login to an application
- Integrating with third-party APIs that require OAuth2 authorization (Slack, Salesforce, etc.)
- Implementing an OAuth2 authorization server for your own platform
- Debugging OAuth2 redirect flows, token exchanges, or scope issues

## Context Gathering
Before starting, check:
- Which OAuth2 providers need to be integrated (Google, GitHub, Microsoft, custom)?
- Is this social login only, or does the app also need ongoing API access to the provider?
- Is there an existing auth library or passport strategy already in use?
- Does the app need to link multiple OAuth2 providers to a single user account?

## Core Rules

1. **Use Authorization Code + PKCE flow.** Generate a cryptographic code_verifier, hash it as code_challenge. Send challenge in auth request, verifier in token exchange. Required for SPAs and mobile, and recommended everywhere because it prevents authorization code interception attacks.
2. **Validate the state parameter.** Generate a random state value, store it in session before redirect. Verify it matches on callback. This prevents CSRF attacks on the OAuth flow where an attacker could link their account to a victim's session.
3. **Request minimal scopes.** Only request scopes you actually use. Users are more likely to approve narrow scope requests. Use incremental authorization to request additional scopes later when specific features need them.
4. **Store tokens securely server-side.** Encrypt refresh tokens at rest using AES-256 or equivalent. Associate with user accounts for re-authentication. Handle token expiry and refresh transparently so upstream features never see expired token errors.
5. **Handle all error cases.** User denial (access_denied), expired codes, invalid grants, provider outages. Show user-friendly messages and fallback to alternative auth methods because OAuth redirects fail in ways users cannot diagnose.
6. **Link accounts safely.** When a user logs in with a new provider, check if the email already exists. If so, require the user to authenticate with their existing method before linking. Never auto-merge accounts based solely on email because email verification varies across providers.
7. **Handle provider-specific quirks.** Each provider has slightly different token formats, scope naming, and profile endpoint structures. Abstract provider-specific logic behind a common interface so adding new providers does not require changes throughout the codebase.
8. **Implement token refresh before expiry.** Check token expiry proactively and refresh before it expires rather than waiting for a 401 response. This eliminates one round-trip failure per expired token and provides a smoother user experience.
9. **Use nonce for OpenID Connect.** When using OIDC (ID tokens), include a nonce parameter in the auth request and verify it in the ID token. This prevents replay attacks where a captured ID token is resubmitted.
10. **Revoke tokens on account deletion or unlinking.** When a user deletes their account or unlinks a provider, call the provider's token revocation endpoint to clean up. This is both a security measure and a courtesy to the user.

## Output Format
OAuth2 client implementation with authorization URL generation including PKCE, callback handler with state validation, token exchange and storage, user profile fetching and account linking logic, token refresh management, and provider-agnostic abstraction layer.

## Examples

### Example 1: GitHub Social Login
**Prompt:** "Add GitHub login to our Express app with account linking"
Generate an authorization URL with code_challenge (S256), state, and requested scopes (read:user, user:email). On callback, validate state, exchange code for tokens with code_verifier, and fetch the GitHub user profile. Check if a local user exists with the same email. If yes and they are already logged in, link the GitHub identity. If not logged in, prompt them to authenticate first before linking. If no existing user, create a new account. Store the GitHub access token encrypted in the database for future GitHub API calls.

## Advanced Techniques
- **PKCE with S256 challenge method** -- Always use S256 (SHA-256) instead of plain challenge method because plain only prevents the simplest interception attacks while S256 prevents code interception even if the attacker can observe the authorization request.
- **Dynamic client registration** -- For platforms that support it, use RFC 7591 dynamic client registration to programmatically create OAuth2 clients, useful for multi-tenant SaaS where each tenant needs their own provider configuration.
- **Token exchange (RFC 8693)** -- Exchange one token type for another (e.g., exchange an external provider token for an internal service token), enabling federated identity across internal microservices without direct provider integration in each service.
- **Proof of Possession (DPoP)** -- Bind access tokens to a client's cryptographic key pair so stolen tokens cannot be used by another client, providing an additional layer of security beyond standard bearer tokens.

## Common Mistakes
- Using the deprecated Implicit flow instead of Authorization Code + PKCE, which exposes tokens in browser history and URL fragments
- Passing tokens in URL query parameters where they appear in server logs, browser history, and referrer headers
- Hardcoding client secrets in frontend code where they can be extracted by anyone viewing the source
- Auto-merging accounts based on matching email without verification, allowing account takeover if a provider does not verify email
- Not handling the case where a user denies the OAuth consent, leaving them stuck on an error page with no way back
` },
  { id: 'session-management', name: 'Server Session Management', category: 'backend', description: 'Implement secure server-side sessions with proper storage, expiry, and security hardening.', tags: ['sessions', 'authentication', 'cookies', 'security'], downloads: 2960, badge: '', date: '2026-03-15', content: `---
name: Server Session Management
trigger: When implementing server-side sessions or cookie-based authentication
version: 1.0.0
---

# Server Session Management

## Purpose
Implement secure server-side session management with proper cookie configuration, storage backends, and lifecycle management. Sessions remain critical for web apps needing immediate revocation capability. Unlike JWTs, server-side sessions can be revoked instantly because the server controls the session store, making them the better choice for applications with strict security requirements.

## When to Trigger
- Implementing server-side session management for a web application
- Configuring secure cookie settings for authentication
- Setting up Redis or database-backed session storage
- Adding session listing, revocation, or concurrent session limits

## Context Gathering
Before starting, check:
- Is this a traditional server-rendered app or an SPA with API backend?
- What session store is available (Redis, PostgreSQL, DynamoDB)?
- Are there compliance requirements for session duration or concurrent session limits?
- Is the app deployed behind a load balancer that requires sticky sessions or shared session storage?

## Core Rules

1. **Configure cookies securely.** Set httpOnly (no JS access), secure (HTTPS only), sameSite: 'strict' or 'lax', path: '/', and reasonable maxAge. Use __Host- prefix for the strictest cookie security because it enforces HTTPS, exact domain, and root path.
2. **Use Redis or DB for session storage.** In-memory stores lose sessions on restart and do not scale across instances. Redis with TTL gives fast access and automatic expiry. Set serialization format to JSON for debuggability and cross-language compatibility.
3. **Regenerate session ID on privilege change.** After login, role change, or password reset, create a new session ID and delete the old one. This prevents session fixation attacks where an attacker pre-sets a session ID before the victim authenticates.
4. **Implement absolute and idle timeouts.** Absolute timeout: 8-24 hours max session lifetime regardless of activity. Idle timeout: 30-60 minutes of inactivity. Extend idle timeout on each request with sliding window. Both are needed because absolute prevents indefinite sessions.
5. **Support concurrent session management.** Track active sessions per user. Allow users to view and revoke sessions from a security settings page. Limit maximum concurrent sessions for security-sensitive apps to detect account sharing.
6. **Encrypt session data at rest.** If session data contains anything beyond a user ID, encrypt it before storing in Redis or database. Use AES-256-GCM with a key stored in secrets management because session stores are high-value targets for attackers.
7. **Implement CSRF protection with sessions.** Cookie-based sessions are vulnerable to CSRF. Use the synchronizer token pattern (hidden form field) or double-submit cookie pattern. SameSite=Strict cookies provide partial CSRF protection but should not be relied upon alone.
8. **Handle session store failures gracefully.** If Redis is temporarily unavailable, return 503 rather than creating sessions in memory that will be lost. Monitor session store connectivity and alert on connection failures immediately.
9. **Clean up expired sessions proactively.** Do not rely solely on lazy expiry (check on access). Run a periodic cleanup job that removes expired sessions from the store. This prevents the session store from growing unbounded with abandoned sessions.
10. **Log session lifecycle events.** Record session creation (with IP, user agent), session revocation, and session expiry. This audit trail is essential for security incident investigation and compliance requirements.

## Output Format
Session middleware configuration with secure cookie settings, Redis store setup with TTL and serialization, login handler with session regeneration, logout handler with session destruction, session listing endpoint for user self-service, concurrent session enforcement, and CSRF protection middleware.

## Examples

### Example 1: Secure Banking Session Management
**Prompt:** "Implement session management for a banking application with strict security requirements"
Configure Redis-backed sessions with a 15-minute idle timeout and 4-hour absolute timeout. Set cookies with __Host- prefix, httpOnly, secure, sameSite=strict. On login, regenerate the session ID, store user ID and login timestamp, and record the session in a user_sessions table with IP and user agent. Limit concurrent sessions to 3 per user. When a 4th session is created, invalidate the oldest one and notify the user. Provide a /account/sessions endpoint that lists active sessions and allows individual revocation.

## Advanced Techniques
- **Session pinning to client fingerprint** -- Hash the user agent and IP subnet into the session, and verify on each request. If the fingerprint changes, force re-authentication. This detects session hijacking from a different device or network.
- **Graduated session expiry** -- Use shorter idle timeouts for sensitive operations (5 minutes for payment pages) and longer ones for browsing. Step down security level as the session ages, requiring re-authentication for high-risk actions.
- **Session data versioning** -- Include a version number in session data format so that schema changes to session contents can be handled gracefully, migrating or invalidating old-format sessions without breaking existing users.
- **Distributed session store with write-through** -- Use Redis as the primary session store with write-through to a database for durability. On Redis failure, fall back to database reads for active sessions.

## Common Mistakes
- Storing sensitive data in the session such as full user profiles or permissions, which should be fetched fresh per request to ensure they reflect current state
- Using default cookie names like connect.sid or PHPSESSID that reveal the framework, giving attackers information about potential vulnerabilities
- Missing CSRF protection when using cookie-based sessions, making the application vulnerable to cross-site request forgery attacks
- Not regenerating the session ID after login, enabling session fixation attacks where the attacker knows the session ID before authentication
- Relying on in-memory session stores in production, losing all sessions on server restart and preventing horizontal scaling
` },
  { id: 'websocket-server', name: 'WebSocket Server Implementation', category: 'backend', description: 'Build real-time WebSocket servers with proper connection management, heartbeats, and scaling strategies.', tags: ['websocket', 'real-time', 'socket', 'pub-sub'], downloads: 4890, badge: '', date: '2026-01-30', content: `---
name: WebSocket Server Implementation
trigger: When building WebSocket servers or real-time communication features
version: 1.0.0
---

# WebSocket Server Implementation

## Purpose
Build reliable WebSocket servers for real-time features like chat, notifications, and live updates. Handle connection lifecycle, scaling, and failure recovery properly. WebSockets provide persistent, bidirectional communication channels that are essential for features requiring sub-second updates, but they introduce complexity around connection management, scaling, and state that HTTP-based APIs do not have.

## When to Trigger
- Building real-time features like chat, live notifications, or collaborative editing
- Implementing live dashboards or real-time data feeds
- Adding WebSocket support to an existing HTTP API server
- Scaling a WebSocket server to multiple instances with shared state

## Context Gathering
Before starting, check:
- What WebSocket library is in use (ws for Node.js, socket.io, gorilla/websocket for Go)?
- How many concurrent connections are expected (hundreds, thousands, millions)?
- Is there an existing Redis or message broker infrastructure for pub/sub?
- Does the application need message delivery guarantees or is best-effort acceptable?

## Core Rules

1. **Authenticate on connection, not per message.** Validate JWT or session during the WebSocket upgrade handshake (via query param or first message). Reject unauthorized connections immediately because authenticating per message wastes resources and complicates message handling.
2. **Implement heartbeat/ping-pong.** Send ping frames every 30 seconds. If no pong within 10 seconds, consider the connection dead and clean up. Clients should also detect server absence and reconnect because TCP keepalive alone is too slow to detect dead connections.
3. **Use rooms/channels for targeted broadcasting.** Group connections by topic (chat room, user ID, document). Broadcast only to relevant subscribers, not all connections. This is critical for efficiency at scale where broadcasting to all connections wastes bandwidth and CPU.
4. **Scale with Redis pub/sub.** In multi-server deployments, use Redis pub/sub or a message broker so a message published on server A reaches clients on server B. Sticky sessions alone are not sufficient because they break on rebalancing and do not handle inter-server messaging.
5. **Handle reconnection gracefully.** Assign connection IDs. On reconnect, replay missed messages using a short buffer or sequence numbers. Implement exponential backoff on the client side to prevent reconnection storms.
6. **Implement message queuing for offline clients.** For critical notifications, queue messages for disconnected users and deliver them on reconnection. Use Redis lists or a database table with TTL to prevent unbounded queue growth.
7. **Rate limit incoming messages.** Limit the rate at which clients can send messages (e.g., 10 messages per second per connection). This prevents spam, abuse, and denial-of-service via message flooding from a single client.
8. **Use binary protocols for high-throughput scenarios.** For gaming, IoT, or streaming applications, use Protocol Buffers or MessagePack instead of JSON. Binary serialization reduces message size and parse time, which matters at thousands of messages per second.
9. **Monitor connection metrics.** Track total connections, connections per server, message throughput, message latency, and reconnection rate. Alert when connection count approaches server limits or reconnection rate spikes.
10. **Implement graceful connection migration.** During deployments, notify connected clients to reconnect to a new server instance before shutting down the old one. Send a "reconnect" message, wait for drain, then close remaining connections.

## Output Format
WebSocket server with connection manager tracking authenticated users, room-based pub/sub for targeted broadcasting, heartbeat mechanism with dead connection cleanup, Redis adapter for horizontal scaling, message queuing for offline delivery, and rate limiting per connection.

## Examples

### Example 1: Real-Time Chat System
**Prompt:** "Build a WebSocket chat server with rooms and message history"
On connection, validate the JWT from the upgrade request query parameter. Register the connection in a ConnectionManager keyed by user ID. When a user joins a room, subscribe them to the Redis channel for that room. Incoming messages are published to Redis, which fans them out to all server instances. Each server delivers the message to locally connected subscribers. Store messages in the database for history. On reconnection, the client sends its last seen message ID, and the server replays missed messages from the database.

## Advanced Techniques
- **WebSocket compression (permessage-deflate)** -- Enable per-message deflation to reduce bandwidth usage by 60-80% for text-heavy messages like JSON, trading CPU for network efficiency on high-throughput connections.
- **Connection coalescing with multiplexing** -- Multiplex multiple logical channels over a single WebSocket connection using message type prefixes, reducing the number of connections per client and staying within browser connection limits.
- **Presence detection** -- Track online/offline status per user by monitoring connection state. Broadcast presence changes to relevant subscribers. Use a heartbeat-based presence system with a short TTL in Redis for accuracy.
- **Backpressure handling** -- Monitor the send buffer per connection. If a slow client falls behind, buffer messages up to a limit, then disconnect the client rather than accumulating unbounded memory per slow connection.

## Common Mistakes
- Storing large state per WebSocket connection in memory, causing memory exhaustion as connections scale up instead of using external state stores
- Broadcasting to all connections when only a subset needs the message, wasting CPU and bandwidth that grows linearly with connection count
- Missing cleanup of dead connections, causing memory leaks that accumulate over the lifetime of the server process
- Not implementing reconnection with message replay, causing users to miss events during brief network interruptions
- Using socket.io when raw WebSockets suffice, adding unnecessary protocol overhead and client library dependencies
` },
  { id: 'server-sent-events', name: 'Server-Sent Events (SSE)', category: 'backend', description: 'Implement SSE for efficient server-to-client streaming with proper connection handling and reconnection.', tags: ['sse', 'real-time', 'streaming', 'events'], downloads: 2710, badge: '', date: '2026-03-22', content: `---
name: Server-Sent Events (SSE)
trigger: When implementing server-sent events or one-way server-to-client streaming
version: 1.0.0
---

# Server-Sent Events (SSE)

## Purpose
Implement SSE for efficient server-to-client event streaming. SSE is simpler than WebSockets when you only need server-to-client communication, with built-in reconnection and event ID tracking. SSE uses standard HTTP, works through most proxies and firewalls without special configuration, and the browser handles reconnection automatically, making it the pragmatic choice for notification feeds, live updates, and streaming responses.

## When to Trigger
- Implementing server-to-client notifications or live update feeds
- Building a streaming API response (e.g., AI chat streaming, log tailing)
- Adding real-time dashboard updates without full WebSocket complexity
- Replacing polling endpoints with push-based event delivery

## Context Gathering
Before starting, check:
- Is communication strictly server-to-client, or is bidirectional messaging needed?
- What proxy/load balancer sits in front of the application (Nginx, CloudFront, ALB)?
- Is HTTP/2 available, or is the application limited to HTTP/1.1 connection limits?
- How many concurrent SSE connections are expected per user and globally?

## Core Rules

1. **Set correct headers.** Content-Type: text/event-stream, Cache-Control: no-cache, Connection: keep-alive. Disable response buffering in proxies with X-Accel-Buffering: no for Nginx because buffered responses delay events until the buffer fills.
2. **Use event IDs for resumption.** Send id: field with each event. On reconnect, the browser sends Last-Event-ID header automatically. Resume from that point, not from the beginning, so clients never miss events during brief disconnections.
3. **Send periodic comments as keep-alive.** Send ': keep-alive\\n\\n' every 15-30 seconds to prevent proxy/load balancer timeout. This is an SSE comment that clients ignore, but it keeps the TCP connection alive through intermediaries.
4. **Structure events with types.** Use event: field to name event types (event: user-update, event: notification). Clients listen with addEventListener() per type for clean handler separation instead of parsing a generic message type field.
5. **Handle connection limits.** Browsers limit SSE connections per domain to approximately 6 on HTTP/1.1. Use HTTP/2 which multiplexes streams over a single connection. For many event types, use a single SSE connection with event type routing rather than one connection per feature.
6. **Flush the response buffer explicitly.** In many frameworks, response data is buffered before sending. Call res.flush() or equivalent after each event write. Without flushing, events batch up and arrive in bursts instead of streaming in real time.
7. **Authenticate SSE connections.** Pass the authentication token via query parameter or cookie since EventSource does not support custom headers. Validate the token on connection and close the stream if authentication fails.
8. **Handle client disconnection cleanly.** Detect when the client closes the connection (request close event) and clean up server-side resources like database listeners, Redis subscriptions, and interval timers to prevent resource leaks.
9. **Set retry interval for clients.** Send retry: 3000 to tell the browser to wait 3 seconds before reconnecting. Adjust based on your use case. Too short causes unnecessary load during outages; too long delays recovery.
10. **Scale with Redis pub/sub.** In multi-instance deployments, subscribe each SSE handler to a Redis channel so events published by any instance reach all connected clients regardless of which server they are connected to.

## Output Format
SSE endpoint with event formatting helpers, event ID tracking for resumption, keep-alive comment interval, flush management, client disconnection cleanup, and client-side EventSource setup with type-based event listeners.

## Examples

### Example 1: Live Notification Feed
**Prompt:** "Build an SSE endpoint for real-time user notifications"
Create a GET /events/notifications endpoint that validates the user from a cookie. Set SSE headers and flush. Subscribe to a Redis channel keyed by user ID. On each Redis message, format it as an SSE event with a unique ID and event type (notification). Send keep-alive comments every 20 seconds. On client disconnect, unsubscribe from Redis and clear the keep-alive interval. On reconnect, the client sends Last-Event-ID and the server replays missed notifications from the database.

## Advanced Techniques
- **Event compression with data batching** -- For high-frequency events (stock tickers, metrics), batch multiple updates into a single SSE event sent at fixed intervals, reducing connection overhead while maintaining near-real-time updates.
- **Multiplexed event streams** -- Send multiple event types over a single SSE connection with different event: names. Clients subscribe to specific types with addEventListener(), avoiding the connection-per-feature problem.
- **SSE with fetch API for custom headers** -- Use the fetch API with ReadableStream instead of EventSource to support custom Authorization headers, though this requires manual reconnection and event parsing logic.
- **Progressive loading with SSE** -- Stream initial page data via SSE events during page load, delivering content progressively as it becomes available rather than waiting for all data before rendering.

## Common Mistakes
- Forgetting to flush the response buffer, causing events to batch instead of streaming and appearing to arrive all at once after a delay
- Using SSE when bidirectional communication is needed, requiring a separate POST endpoint for client-to-server messages when WebSockets would be cleaner
- Ignoring the 6-connection limit on HTTP/1.1, causing SSE connections from one tab to block other requests to the same domain
- Not handling client disconnection events, leaving orphaned Redis subscriptions and timers that leak memory over time
- Missing keep-alive comments, allowing proxy servers to time out idle connections and disconnect clients unexpectedly
` },
  { id: 'job-queue-design', name: 'Job Queue Architecture', category: 'backend', description: 'Design reliable background job processing with proper retry policies, dead letter queues, and monitoring.', tags: ['job-queue', 'background-jobs', 'async', 'worker'], downloads: 5140, badge: '', date: '2026-02-02', content: `---
name: Job Queue Architecture
trigger: When designing background job processing or task queue systems
version: 1.0.0
---

# Job Queue Architecture

## Purpose
Design reliable background job processing that handles failures gracefully. Decouple time-consuming operations from request handling with proper retry, monitoring, and scaling. Background job queues are the backbone of any production application, handling everything from email delivery to payment processing to data synchronization without blocking user-facing requests.

## When to Trigger
- Adding background processing for email, payments, file processing, or external API calls
- Designing a job queue system from scratch or evaluating queue libraries
- Troubleshooting job failures, retries, or queue backlogs
- Scaling job processing to handle increased load

## Context Gathering
Before starting, check:
- What job queue library is in use or being considered (BullMQ, Sidekiq, Celery, Bee-Queue)?
- What backing store is available (Redis, RabbitMQ, PostgreSQL)?
- What are the job processing latency requirements (real-time, minutes, hours)?
- Are there existing job types that need to be migrated or integrated?

## Core Rules

1. **Make jobs idempotent.** Every job must be safe to retry. Use idempotency keys, check-before-write patterns, or database constraints to prevent duplicate effects. Assume jobs will run at least once because queues guarantee at-least-once delivery, not exactly-once.
2. **Configure retry with exponential backoff.** Start at 1s, multiply by 2-3 per attempt, cap at 1 hour. Add jitter (random 0-30%) to prevent thundering herd. Set max attempts (typically 5-10) then move to dead letter queue because retrying forever wastes resources on permanently failed jobs.
3. **Prioritize queues.** Separate high-priority (password resets, payment confirmations) from low-priority (analytics, reports). Use named queues with dedicated worker pools and different concurrency settings so a backlog of reports does not delay password reset emails.
4. **Monitor queue health.** Track queue depth, processing time, failure rate, and age of oldest job. Alert when queue depth grows faster than processing rate. Build a dashboard with job status distribution to spot problems before they become incidents.
5. **Design for graceful shutdown.** On SIGTERM, stop accepting new jobs, finish current ones within a timeout, then re-enqueue incomplete jobs. Worker should checkpoint long-running jobs so progress is not lost on restart.
6. **Keep job payloads minimal.** Store references (user ID, order ID) in the job payload, not full objects. Fetch current data when the job executes because data may change between enqueue and execution, and large payloads consume Redis memory.
7. **Set job TTL and age limits.** Discard jobs older than a threshold (e.g., send-welcome-email after 24 hours is pointless). Set per-job-type TTL to prevent stale jobs from wasting worker cycles on irrelevant work.
8. **Implement job progress tracking.** For long-running jobs (data export, video transcoding), report progress percentage and status. Expose this via an API so users can see their job's status and estimated completion time.
9. **Use unique job IDs for deduplication.** Generate deterministic job IDs based on the operation (e.g., hash of user_id + action + timestamp). The queue library can reject duplicates automatically, preventing the same work from being enqueued multiple times.
10. **Test jobs in isolation.** Job handler functions should be pure functions that accept parameters and return results. Test them without the queue infrastructure by calling the handler directly. Integration tests should verify enqueue/dequeue behavior separately.

## Output Format
Job queue setup with named queues per priority level, worker configuration with concurrency settings, retry policies with exponential backoff and jitter, dead letter queue handling with inspection UI, job progress tracking, monitoring queries for queue health dashboards, and graceful shutdown implementation.

## Examples

### Example 1: E-commerce Order Fulfillment Pipeline
**Prompt:** "Design a job queue for processing orders after payment confirmation"
Create three queues: critical (payment confirmations, fraud checks), standard (order fulfillment, inventory updates, notification emails), and low (analytics events, report generation). When payment succeeds, enqueue a ProcessOrderJob on the critical queue with order_id. The job handler fetches the current order state, validates inventory, updates stock, and enqueues child jobs: SendConfirmationEmailJob on standard and TrackConversionJob on low. Each job is idempotent using the order ID as idempotency key. DLQ jobs are reviewed daily by the ops team via a dashboard.

## Advanced Techniques
- **Job chaining and workflows** -- Use BullMQ's flow producer or Celery's chain/chord to define multi-step workflows where job B starts after job A completes, with automatic error propagation and partial completion tracking.
- **Rate-limited queues** -- Configure per-queue rate limits (e.g., max 10 email jobs per second) to respect external API rate limits without building rate limiting into each job handler.
- **Scheduled and recurring jobs** -- Use built-in scheduling (BullMQ repeatable jobs, Celery Beat) for periodic tasks like daily report generation, combining cron-like scheduling with the retry and monitoring benefits of the job queue.
- **Job batching for efficiency** -- Group multiple small jobs into a single batch job that processes them together, reducing overhead for high-volume, low-latency operations like notification aggregation.

## Common Mistakes
- Non-idempotent jobs without deduplication, causing double-charging customers, sending duplicate emails, or creating duplicate records
- Unbounded retry without backoff or max attempts, hammering a failing service indefinitely and consuming worker capacity
- Putting too much data in the job payload instead of storing references, consuming excessive Redis memory and causing serialization issues
- Running all job types in a single queue, allowing a flood of low-priority analytics jobs to delay critical payment processing
- Not monitoring queue depth trends, missing the early warning signs that processing capacity is insufficient for incoming job volume
` },
  { id: 'message-queue-kafka', name: 'Kafka Message Queue Patterns', category: 'backend', description: 'Design event-driven architectures with Apache Kafka using proper topic design, consumer groups, and delivery guarantees.', tags: ['kafka', 'event-driven', 'streaming', 'message-queue'], downloads: 4560, badge: '', date: '2026-02-18', content: `---
name: Kafka Message Queue Patterns
trigger: When designing event-driven systems with Kafka or similar message brokers
version: 1.0.0
---

# Kafka Message Queue Patterns

## Purpose
Design event-driven architectures with Apache Kafka for reliable, high-throughput message processing. Configure topics, partitions, and consumer groups for your throughput and ordering requirements. Kafka excels at handling millions of events per second with durable, replayable message storage, making it the backbone of event-driven microservice architectures and real-time data pipelines.

## When to Trigger
- Designing an event-driven architecture for microservice communication
- Setting up Kafka topics, producers, and consumer groups for a new domain
- Troubleshooting message ordering, consumer lag, or rebalancing issues
- Planning a data streaming pipeline for analytics or real-time processing

## Context Gathering
Before starting, check:
- What is the expected event throughput (events per second) and data retention requirement?
- What serialization format is standard in the organization (Avro, Protobuf, JSON)?
- Is Confluent Platform, AWS MSK, or self-managed Kafka in use?
- What are the ordering guarantees needed (per-entity ordering, global ordering, none)?

## Core Rules

1. **Design topics by event type.** One topic per event type (user-created, order-placed). Use consistent naming: domain.entity.action. Avoid mega-topics that mix unrelated events because they force all consumers to filter irrelevant messages.
2. **Choose partition keys for ordering.** Messages with the same key go to the same partition and are ordered. Use user_id for user events, order_id for order events. No key means round-robin distribution with no ordering guarantees.
3. **Consumer groups for parallel processing.** One consumer per partition within a group. Scale consumers up to partition count. More partitions equals more parallelism but more overhead. Start with 2x expected consumer count to leave room for scaling.
4. **Handle offset commits carefully.** Auto-commit risks data loss if processing fails after commit. Manual commit after processing ensures at-least-once delivery. For exactly-once, use Kafka transactions or idempotent consumers with external dedup.
5. **Schema registry is mandatory.** Use Avro or Protobuf with Confluent Schema Registry. Enforce backward/forward compatibility modes. Never send unschema'd JSON to Kafka in production because schema evolution without a registry leads to deserialization failures.
6. **Configure retention and compaction per topic.** Use time-based retention (7-30 days) for event streams and log compaction for state topics (latest value per key). Compacted topics act as materialized views that consumers can rebuild from.
7. **Handle consumer rebalancing gracefully.** Implement a rebalance listener that commits offsets and closes resources before partitions are revoked. Use cooperative sticky assignor to minimize partition movement during rebalances.
8. **Use dead letter topics for poison messages.** When a message cannot be processed after retries, publish it to a DLT (dead letter topic) with the original message, error details, and source topic. Monitor DLT size and alert on growth.
9. **Monitor consumer lag.** Track the difference between the latest offset and the consumer's committed offset per partition. Alert when lag exceeds a threshold (e.g., 10000 messages or 5 minutes of data). Lag growth indicates consumers cannot keep up.
10. **Idempotent producers for reliability.** Enable idempotence (enable.idempotence=true) on producers to prevent duplicate messages from retries. Combined with transactional producers, this provides exactly-once semantics for produce-consume pipelines.

## Output Format
Kafka topic configuration with partition count and retention settings, producer with schema registry serialization and idempotence, consumer group setup with manual offset commits, dead letter topic handling, consumer lag monitoring queries, and schema definitions with compatibility rules.

## Examples

### Example 1: Order Event Streaming
**Prompt:** "Design Kafka topics and consumers for an order processing pipeline"
Create topics: orders.order.created (12 partitions, 30-day retention), orders.order.updated (12 partitions), and orders.order.dlq (3 partitions). Use order_id as the partition key so all events for an order are ordered. Define OrderCreated and OrderUpdated Avro schemas in the schema registry with BACKWARD compatibility. The order-fulfillment consumer group processes order.created events, validating inventory and publishing to orders.order.updated. On processing failure after 3 retries, publish to the DLQ with the original event, error message, and retry count.

## Advanced Techniques
- **Kafka Streams for stream processing** -- Use Kafka Streams or ksqlDB for stateful stream processing (joins, aggregations, windowing) directly on Kafka topics, eliminating the need for a separate processing framework.
- **Event sourcing with Kafka** -- Use compacted topics as event stores where each entity's events are keyed by entity ID. Rebuild state by consuming from the beginning. This provides a complete audit trail and enables temporal queries.
- **Change Data Capture (CDC)** -- Use Debezium to capture database changes as Kafka events, enabling real-time data synchronization between services without dual-write problems or application-level event publishing.
- **Headers for metadata** -- Attach trace IDs, source service, and timestamp as Kafka message headers rather than in the payload, keeping the message body clean and enabling infrastructure-level routing and tracing.

## Common Mistakes
- Too few partitions that cannot scale consumers later, or too many that create excessive overhead and longer rebalancing times
- Processing messages without committing offsets, causing full reprocessing from the last committed position on consumer restart
- Large messages in Kafka (keep under 1MB), which degrades broker performance; store large payloads in S3 and send a reference in the message
- Not monitoring consumer lag, allowing processing to fall hours behind without anyone noticing until users report stale data
- Skipping schema registry, causing deserialization failures when producers and consumers evolve their message formats independently
` },
  { id: 'rabbitmq-patterns', name: 'RabbitMQ Message Patterns', category: 'backend', description: 'Implement reliable messaging with RabbitMQ using exchanges, queues, dead letter handling, and delivery guarantees.', tags: ['rabbitmq', 'amqp', 'message-queue', 'async'], downloads: 3280, badge: '', date: '2026-03-05', content: `---
name: RabbitMQ Message Patterns
trigger: When implementing messaging with RabbitMQ or AMQP
version: 1.0.0
---

# RabbitMQ Message Patterns

## Purpose
Implement reliable messaging with RabbitMQ using the right exchange types and delivery guarantees. Design queues and bindings for decoupled, resilient microservice communication. RabbitMQ's flexible routing model with exchanges, queues, and bindings makes it ideal for complex message routing patterns, while its mature protocol (AMQP) provides strong delivery guarantees.

## When to Trigger
- Implementing message-based communication between microservices
- Designing routing topologies for event distribution (fanout, topic-based, direct)
- Setting up reliable message delivery with acknowledgments and dead letter handling
- Troubleshooting message loss, redelivery, or queue buildup issues

## Context Gathering
Before starting, check:
- What messaging patterns are needed (pub/sub, work queue, RPC, routing)?
- What are the durability requirements (can messages be lost on broker restart)?
- What is the expected message volume and consumer processing speed?
- Is there an existing RabbitMQ cluster or is this a new deployment?

## Core Rules

1. **Choose the right exchange type.** Direct for point-to-point routing by key. Fanout for broadcast to all bound queues. Topic for pattern-based routing (order.* matches order.created, order.updated). Headers for attribute-based routing. The wrong exchange type either over-delivers or under-delivers messages.
2. **Enable publisher confirms and consumer acks.** Publisher confirms ensure the broker received the message. Manual consumer acknowledgment after processing prevents data loss. Reject and requeue on transient failures, and reject without requeue for permanent failures.
3. **Configure dead letter exchanges.** Set x-dead-letter-exchange on queues. Failed/rejected messages route to DLX for inspection and reprocessing. Add x-dead-letter-routing-key for DLX routing so different failure types can be handled differently.
4. **Set TTL and queue limits.** Message TTL prevents stale data buildup. Queue length limits with overflow: reject-publish protect memory. Use lazy queues for high-volume, slow-consumer scenarios because lazy queues store messages on disk to reduce memory usage.
5. **Use durable queues and persistent messages.** Declare queues as durable. Publish with deliveryMode: 2 (persistent). This survives broker restarts but has I/O cost, so skip persistence for transient messages where loss is acceptable.
6. **Use prefetch count to control consumer load.** Set channel prefetch (QoS) to limit how many unacknowledged messages a consumer holds. A prefetch of 10-50 balances throughput with fairness. Without prefetch, one fast consumer grabs all messages while others starve.
7. **Design for consumer failure recovery.** If a consumer crashes, unacknowledged messages are redelivered to another consumer. Make consumers idempotent to handle redelivery safely. Check the redelivered flag to detect and handle retried messages differently if needed.
8. **Use quorum queues for high availability.** Quorum queues (replicated across nodes) replace classic mirrored queues for durability. They provide better data safety guarantees and are the recommended queue type for any message that must not be lost.
9. **Implement topology as code.** Define exchanges, queues, bindings, and policies in code that runs on application startup. This ensures topology is version-controlled, reproducible, and consistent across environments.
10. **Monitor queue depth and consumer count.** Track queue depth, message rates (publish/deliver/ack), consumer count, and unacknowledged message count. Alert when queues grow without consumers or when the unacknowledged count approaches prefetch limits.

## Output Format
RabbitMQ topology with exchange and queue declarations, binding keys, consumer setup with manual ack/nack and prefetch configuration, dead letter exchange and queue for failed messages, quorum queue configuration for critical messages, and monitoring queries for queue health.

## Examples

### Example 1: Order Event Distribution
**Prompt:** "Design RabbitMQ topology for distributing order events to multiple services"
Create a topic exchange named order.events. Bind queues: fulfillment.orders (routing key order.created), notifications.orders (routing key order.*), and analytics.orders (routing key order.#). Each queue is durable with a dead letter exchange (order.events.dlx). The fulfillment consumer processes order.created events with prefetch of 10, acknowledging after successful processing. If processing fails 3 times (tracked via message headers), reject without requeue so it routes to the DLX for manual inspection.

## Advanced Techniques
- **Delayed message exchange plugin** -- Use the rabbitmq-delayed-message-exchange plugin to schedule messages for future delivery, enabling retry delays, scheduled notifications, and time-based workflows without external scheduling infrastructure.
- **Priority queues** -- Set x-max-priority on a queue and publish messages with different priority levels. Higher priority messages are delivered first, useful for ensuring VIP customer requests are processed ahead of standard ones.
- **RPC over RabbitMQ** -- Implement request/reply patterns using reply-to and correlation-id properties. The requester creates an exclusive callback queue, sends a message with reply-to set, and the responder publishes the result back.
- **Shovel and federation for multi-datacenter** -- Use RabbitMQ Shovel to replicate messages between clusters in different datacenters, enabling geo-distributed architectures with local message processing and cross-region synchronization.

## Common Mistakes
- Using auto-ack mode in production, causing messages to be lost if a consumer crashes mid-processing because the broker considers them delivered
- Unbounded queues without TTL or length limits, causing memory exhaustion that can crash the entire broker and affect all queues
- Publishing directly to queues without exchanges, losing the routing flexibility that makes topology changes possible without modifying producers
- Not setting prefetch count, allowing a single consumer to buffer thousands of messages while other consumers sit idle
- Using classic mirrored queues instead of quorum queues for critical data, as mirrored queues have known data safety issues during network partitions
` },
  { id: 'redis-caching', name: 'Redis Caching Strategies', category: 'backend', description: 'Implement effective caching with Redis using proper TTL, invalidation, and data structure strategies.', tags: ['redis', 'caching', 'performance', 'key-value'], downloads: 6540, badge: 'popular', date: '2026-01-08', content: `---
name: Redis Caching Strategies
trigger: When implementing caching with Redis or designing cache strategies
version: 1.0.0
---

# Redis Caching Strategies

## Purpose
Implement effective caching strategies with Redis to reduce database load and improve response times. Choose the right caching pattern and handle invalidation correctly. A well-designed caching layer can reduce database load by 90%+ and cut response times from hundreds of milliseconds to single-digit milliseconds, but incorrect caching leads to stale data bugs that are notoriously difficult to reproduce and debug.

## When to Trigger
- Adding a caching layer to reduce database load and improve API response times
- Choosing between caching patterns (cache-aside, write-through, write-behind)
- Troubleshooting cache stampede, stale data, or cache invalidation issues
- Designing cache key structures and TTL strategies for a new feature

## Context Gathering
Before starting, check:
- What data access patterns exist (read-heavy, write-heavy, mixed)?
- What is the acceptable staleness window for different data types?
- Is Redis already deployed, and is it standalone or clustered?
- Are multiple application instances sharing the same cache that need coordinated invalidation?

## Core Rules

1. **Choose the right caching pattern.** Cache-aside (lazy loading): check cache, miss then fetch DB and write cache. Write-through: write to cache and DB together. Write-behind: write to cache, async sync to DB. Cache-aside is safest for most use cases because it only caches data that is actually requested.
2. **Set appropriate TTLs.** Short TTL (1-5 min) for frequently changing data. Long TTL (1-24 hr) for stable data. Use randomized TTL offsets to prevent thundering herd on mass expiry, where all keys expire simultaneously and flood the database.
3. **Use Redis data structures wisely.** Strings for simple key-value. Hashes for objects (HSET user:123 name email). Sorted sets for leaderboards and time-based feeds. Sets for tags and relationships. Using the right structure reduces memory and enables atomic operations.
4. **Invalidate proactively on writes.** Delete cache keys when underlying data changes. Use pub/sub or streams for cross-service cache invalidation. Prefer delete over update to avoid stale partial updates from race conditions between concurrent writes.
5. **Protect against cache stampede.** When a popular key expires, many requests hit DB simultaneously. Use locking (SETNX), early recomputation (refresh before expiry), or probabilistic early expiry to ensure only one request rebuilds the cache.
6. **Design cache keys with namespacing.** Use a consistent key format: service:entity:id:field (e.g., users:123:profile). Include a version prefix for schema changes. Namespaced keys prevent collisions across services and enable targeted invalidation with SCAN patterns.
7. **Monitor hit/miss ratios.** Track cache hit rate per key pattern. Aim for 90%+ hit rate on cached endpoints. Low hit rates indicate poor TTL configuration, overly specific cache keys, or data that changes too frequently for caching to help.
8. **Implement cache warming for predictable traffic.** Pre-populate cache for known-popular keys before traffic arrives (product pages before a sale, user sessions on deploy). This prevents a cache miss storm after a deployment or cache flush.
9. **Use Redis pipelining for batch operations.** When reading or writing multiple cache keys, use pipelining to send all commands in one round-trip. This reduces network latency from N round-trips to 1, critical for operations like caching a page with 20 component queries.
10. **Handle Redis failures gracefully.** If Redis is unavailable, fall back to serving from the database (fail open). Never let a cache failure become an application failure. Log the cache miss and alert on sustained Redis connectivity issues.

## Output Format
Cache service with get/set/invalidate methods, namespaced key generation, TTL configuration per data type, stampede protection with locking, cache warming for popular keys, hit/miss rate monitoring, and graceful fallback on Redis failure.

## Examples

### Example 1: Product Catalog Caching
**Prompt:** "Implement Redis caching for a product catalog with category browsing"
Use cache-aside pattern. Cache individual products (products:123:detail, TTL 1 hour) and category product lists (categories:electronics:products:page1, TTL 5 minutes). When a product is updated, invalidate the product key and all category list keys that include it. Use a sorted set (categories:electronics:products:ranked) for sorted browsing. Protect popular category pages with SETNX locking to prevent stampede. Pipeline reads when a category page needs 20 product details. Monitor hit rates and alert if they drop below 85%.

## Advanced Techniques
- **Two-tier caching** -- Use an in-process cache (LRU map) as L1 and Redis as L2. L1 avoids network round-trips for hot keys. Invalidate L1 via Redis pub/sub when data changes, giving microsecond reads with distributed consistency.
- **Probabilistic early expiry** -- Each cache read has a small probability of triggering a background refresh before the TTL expires. As keys age, the probability increases. This eliminates stampede without explicit locking.
- **Cache tagging for group invalidation** -- Associate cache entries with tags (e.g., tag a product cache with its category). When a category changes, invalidate all entries with that tag. Use Redis sets to track tag-to-key mappings.
- **Read-through with cache loader** -- Implement a cache client that automatically loads from the database on miss, writes to cache, and returns the result. This centralizes caching logic and prevents duplicate cache-miss handling code.

## Common Mistakes
- Caching without TTL, causing stale data to persist forever until someone manually flushes the cache
- Storing entire database rows when only a few fields are needed, wasting Redis memory and increasing serialization overhead
- Using the KEYS command in production, which blocks Redis for the duration of the scan and can cause timeouts across all clients
- Caching error responses or empty results without a short TTL, propagating transient failures as cached data
- Not accounting for cache invalidation in write paths, causing users to see stale data after making changes
` },
  { id: 'connection-pooling', name: 'Database Connection Pooling', category: 'backend', description: 'Configure and manage database connection pools for optimal performance, resource usage, and failure handling.', tags: ['database', 'connection-pool', 'performance', 'postgres'], downloads: 2530, badge: '', date: '2026-03-28', content: `---
name: Database Connection Pooling
trigger: When configuring database connection pools or troubleshooting connection issues
version: 1.0.0
---

# Database Connection Pooling

## Purpose
Configure database connection pools to balance performance with resource constraints. Properly sized pools prevent both connection exhaustion and resource waste. A misconfigured pool either starves the application of database connections (too small) or overwhelms the database with context switching and memory usage (too large), both leading to degraded performance under load.

## When to Trigger
- Setting up database connection pooling for a new application
- Troubleshooting connection exhaustion, timeouts, or database performance issues
- Scaling an application to multiple instances that share a database
- Configuring PgBouncer or similar connection proxy for PostgreSQL

## Context Gathering
Before starting, check:
- What database is in use (PostgreSQL, MySQL, MongoDB) and what is its max_connections setting?
- How many application instances are running and how many are planned at scale?
- What is the mix of short transactional queries versus long-running queries?
- Is there an existing connection proxy (PgBouncer, ProxySQL) in the architecture?

## Core Rules

1. **Size pools based on the formula.** Optimal pool size = (core_count * 2) + effective_spindle_count. For SSDs, start with core_count * 2 + 1. For most apps, 10-20 connections per app instance is a good start. Total connections across all instances must not exceed DB max_connections minus a reserve for admin access.
2. **Set timeouts appropriately.** Connection timeout: 5-10s (time to acquire from pool). Idle timeout: 10-30 min (return idle connections to reduce DB load). Max lifetime: 30-60 min (rotate to pick up DNS changes and prevent stale connections). Each timeout serves a different purpose and all three are needed.
3. **Use PgBouncer for PostgreSQL at scale.** Transaction-level pooling allows hundreds of app connections to share a few DB connections. Place between app and database. Configure pool_mode=transaction for most apps because it releases the server connection back to the pool between transactions.
4. **Monitor pool metrics.** Track active connections, idle connections, pending acquisitions, timeout events, and connection creation rate. Alert when pending acquisitions spike or pool is consistently full because these are leading indicators of imminent outage.
5. **Handle pool exhaustion gracefully.** Set a queue/wait timeout for acquiring connections. Return 503 with Retry-After when pool is exhausted rather than hanging indefinitely. Log pool state on timeout for debugging.
6. **Always release connections in finally blocks.** In every code path that acquires a connection, use try/finally (or defer in Go, using in C#) to ensure the connection is returned to the pool. A single leaked connection per request exhausts the pool within minutes under load.
7. **Separate pools for different workloads.** Use separate pools for OLTP (short, frequent queries) and OLAP (long-running reports). This prevents a slow report from holding connections that short queries need, and allows independent sizing.
8. **Validate connections before use.** Configure the pool to test connections before returning them (testOnBorrow or validation query). Stale connections that have been broken by network issues or database restarts will fail on the first query otherwise.
9. **Right-size pool minimum connections.** Set a minimum pool size (min idle connections) to avoid cold-start latency when traffic arrives after quiet periods. But do not set it too high because idle connections consume database memory and count against max_connections.
10. **Account for connection overhead.** Each PostgreSQL connection uses approximately 5-10MB of memory on the server. With 200 connections, that is 1-2GB just for connection overhead. Factor this into database server memory planning.

## Output Format
Pool configuration with sizing rationale and calculation, timeout settings for acquire/idle/max-lifetime, PgBouncer configuration (if applicable), connection validation settings, monitoring queries for pool health, and alerting thresholds for pool exhaustion.

## Examples

### Example 1: Multi-Instance Node.js App with PostgreSQL
**Prompt:** "Configure connection pooling for a Node.js app with 4 instances connecting to PostgreSQL"
The database server has 8 cores (SSD) and max_connections=200. Using the formula: per-instance pool = 8 * 2 + 1 = 17. With 4 instances: 17 * 4 = 68 connections. Reserve 10 for admin/monitoring. Total: 78 out of 200. Configure pgx or pg pool with max: 17, min: 5, idleTimeoutMillis: 300000, connectionTimeoutMillis: 5000, maxLifetimeMillis: 1800000. Add PgBouncer in front with pool_mode=transaction and max_client_conn=400 for future scaling.

## Advanced Techniques
- **Connection pool per-tenant** -- In multi-tenant apps, use separate pools per tenant with independent size limits. This prevents one tenant's heavy queries from exhausting connections for others.
- **Adaptive pool sizing** -- Monitor connection wait times and dynamically adjust pool size between min and max bounds. Increase when wait times spike, decrease when idle connections accumulate.
- **Statement-level pooling with PgBouncer** -- Use pool_mode=statement for completely stateless queries (no transactions, no prepared statements). This maximizes connection sharing but restricts which PostgreSQL features you can use.
- **Connection affinity for prepared statements** -- When using prepared statements, pin connections to specific workers so that statements do not need to be re-prepared on each request. This reduces query planning overhead.

## Common Mistakes
- Setting pool size equal to max_connections, leaving no room for admin connections, monitoring, and migration tools
- Leaking connections by not releasing them in finally blocks, causing gradual pool exhaustion that manifests as intermittent timeouts
- Setting pool size too high per instance without considering total connections across all instances, overwhelming the database with context switching
- Not setting max connection lifetime, causing connections to become stale after database failover or DNS changes
- Ignoring connection validation, leading to application errors when the pool returns a broken connection that was severed during a network interruption
` },
  { id: 'orm-patterns', name: 'ORM Best Practices', category: 'backend', description: 'Use ORMs effectively with proper query optimization, relationship loading, and migration strategies.', tags: ['orm', 'database', 'query-optimization', 'active-record'], downloads: 3740, badge: '', date: '2026-02-25', content: `---
name: ORM Best Practices
trigger: When working with ORMs like Sequelize, Prisma, SQLAlchemy, or ActiveRecord
version: 1.0.0
---

# ORM Best Practices

## Purpose
Use ORMs effectively to accelerate development without sacrificing query performance. Know when to use the ORM abstractions and when to drop to raw SQL. ORMs provide a huge productivity boost for standard CRUD operations and schema management, but they can also hide catastrophic performance problems behind innocent-looking code if used without understanding the SQL they generate.

## When to Trigger
- Setting up ORM models and relationships for a new project
- Optimizing slow queries that use ORM abstractions
- Deciding between ORM query builder and raw SQL for a complex query
- Writing database migrations for schema changes

## Context Gathering
Before starting, check:
- What ORM is in use (Prisma, Sequelize, SQLAlchemy, ActiveRecord, TypeORM, Drizzle)?
- What database is backing the ORM (PostgreSQL, MySQL, SQLite)?
- Is query logging enabled in development to inspect generated SQL?
- Are there existing migration patterns and naming conventions?

## Core Rules

1. **Eager load relationships explicitly.** Never rely on lazy loading in request handlers because it causes N+1 queries. Use include/joinedload/prefetch_related upfront. Enable query logging in development to catch N+1s before they reach production.
2. **Use the ORM's query builder for complex queries.** ORMs like Prisma, Knex, and SQLAlchemy's Core offer query builders that generate efficient SQL. Use them for aggregations, subqueries, and joins rather than loading everything into memory and filtering in application code.
3. **Drop to raw SQL when needed.** For complex reporting queries, window functions, CTEs, or bulk operations, raw SQL is clearer and faster. ORMs should provide escape hatches (raw(), $queryRaw, execute()). Fighting the ORM for complex queries wastes more time than writing SQL.
4. **Index based on query patterns.** Add indexes for columns in WHERE, JOIN, and ORDER BY clauses. Use composite indexes with leftmost prefix rule. Add partial indexes for common filtered queries. Use EXPLAIN ANALYZE to verify index usage.
5. **Migrations are code.** Track all schema changes in version-controlled migration files. Never modify the database schema manually. Test migrations on production-size data to catch slow migrations that lock tables for minutes.
6. **Use partial updates, not full saves.** When updating one field, use update() with only the changed fields rather than loading the full model and saving it. Full saves overwrite concurrent changes and generate unnecessarily large UPDATE statements.
7. **Leverage model scopes and query methods.** Define commonly used query patterns as model scopes or class methods (active(), withRecentOrders()). This encapsulates query logic, prevents duplication, and makes queries self-documenting.
8. **Use transactions for multi-step operations.** Wrap related writes in a transaction so they succeed or fail atomically. Use the ORM's transaction API rather than raw BEGIN/COMMIT because it handles connection management and error rollback.
9. **Batch operations for bulk data.** Use createMany, bulkCreate, or insertAll for bulk inserts. Use updateMany for bulk updates. Processing records one at a time is orders of magnitude slower for large datasets.
10. **Test queries against realistic data volumes.** A query that returns in 1ms on 100 rows may take 30 seconds on 10 million rows. Test with production-scale data in a staging environment to catch slow queries before they become incidents.

## Output Format
ORM model definitions with relationship declarations and indexes, optimized query examples showing eager loading and query builder usage, raw SQL examples for complex cases, migration files with up/down methods, and performance benchmarks for critical queries.

## Examples

### Example 1: E-commerce Product Query Optimization
**Prompt:** "Optimize a slow product listing page that loads products with categories and reviews"
Replace lazy loading with eager loading: include categories (belongsToMany) and aggregate review scores in the query. Use a query builder to add WHERE filters for price range and category, ORDER BY with index support, and LIMIT/OFFSET for pagination. For the review summary (average rating, count), use a raw SQL subquery or database-level aggregation rather than loading all reviews into memory. Add a composite index on (category_id, price, created_at) to support the filtered, sorted listing.

## Advanced Techniques
- **Read replicas via ORM configuration** -- Configure the ORM to route read queries to replicas and writes to the primary. Prisma and ActiveRecord support this natively, reducing primary database load for read-heavy applications.
- **Soft deletes with global scopes** -- Implement soft deletion via a deleted_at column and a global scope that excludes soft-deleted records by default. Provide an unscoped method for admin queries that need to see everything.
- **Optimistic locking for concurrent updates** -- Add a version column and check it on update. If the version changed since the read, reject the update with a conflict error. This prevents lost updates without pessimistic locking.
- **Query result caching at the ORM level** -- Cache frequently accessed query results with a TTL. Invalidate on writes to the affected models. ORMs like Prisma support this with extensions.

## Common Mistakes
- Lazy loading across serialization boundaries, triggering queries during JSON rendering when the ORM tries to load unloaded relationships
- Using ORM for bulk inserts without batch mode, inserting 1000 rows one at a time instead of a single bulk insert
- Updating every column when only one changed, overwriting concurrent modifications and generating inefficient SQL
- Not using transactions for related writes, leaving the database in an inconsistent state if the second write fails
- Trusting the ORM to generate efficient SQL without inspecting the actual queries, missing obvious optimization opportunities
` },
  { id: 'db-migrations', name: 'Database Migration Strategies', category: 'backend', description: 'Design and execute database migrations safely with zero-downtime deployment and rollback procedures.', tags: ['database', 'migrations', 'schema', 'zero-downtime'], downloads: 3390, badge: '', date: '2026-03-02', content: `---
name: Database Migration Strategies
trigger: When planning database schema changes or migration strategies
version: 1.0.0
---

# Database Migration Strategies

## Purpose
Execute database schema changes safely without downtime or data loss. Plan migrations for both schema evolution and data transformation with reliable rollback procedures. Database migrations are one of the highest-risk operations in production systems because mistakes can cause downtime, data loss, or corruption that affects all users simultaneously.

## When to Trigger
- Planning a database schema change for a production system
- Implementing zero-downtime migrations for a high-availability application
- Adding indexes, columns, or constraints to large tables
- Designing a data backfill or transformation migration

## Context Gathering
Before starting, check:
- What database is in use and what are its specific DDL locking behaviors?
- What is the size of the affected tables (row count, data size)?
- Is zero-downtime required, or is a maintenance window available?
- What migration tool is in use (Flyway, Liquibase, Alembic, Rails migrations, Prisma Migrate)?

## Core Rules

1. **Use expand-contract for zero-downtime migrations.** Phase 1 (expand): Add new column, keep old. Phase 2 (migrate): Backfill new column from old, update app to write both. Phase 3 (contract): Drop old column. Never rename or drop columns in a single step because the old code is still running during deployment.
2. **Make every migration reversible.** Write explicit up() and down() methods. Test rollback before deploying. If a migration is irreversible (data deletion), document it clearly and require manual approval before execution.
3. **Time your migrations on production-size data.** A migration that takes 2 seconds on dev might take 2 hours on production. Use pt-online-schema-change (MySQL) or pg_repack (PostgreSQL) for large table alterations that would otherwise lock the table.
4. **Separate schema migrations from data migrations.** Schema changes (add column, create index) and data backfills should be in separate migration files. Run schema first, deploy code, then backfill. Mixing them creates large transactions that hold locks too long.
5. **Add indexes concurrently.** In PostgreSQL, use CREATE INDEX CONCURRENTLY to avoid locking the table. In MySQL, use ALTER TABLE with ALGORITHM=INPLACE. Never add indexes on large tables with default locking because it blocks all writes for the duration.
6. **Test migrations on a production clone.** Run the migration against a database with production-scale data and measure execution time, lock duration, and disk space usage. Automated CI tests against small datasets do not catch lock timeout issues.
7. **Add NOT NULL constraints safely.** First add the column as nullable with a default. Backfill existing rows. Then add the NOT NULL constraint with a CHECK constraint (PostgreSQL) or ALTER TABLE (MySQL). Adding NOT NULL to a populated table without a default fails immediately.
8. **Use advisory locks to prevent concurrent migration execution.** In multi-instance deployments, only one instance should run migrations. Use database advisory locks or a distributed lock to prevent race conditions where two instances try to migrate simultaneously.
9. **Monitor migration progress.** For long-running migrations, log progress (percentage complete, rows processed, estimated time remaining). This allows operators to decide whether to continue or abort during a maintenance window.
10. **Keep a migration runbook.** For complex migrations, write a runbook that documents: pre-migration checks, execution steps, expected duration, rollback procedure, and verification queries. This ensures anyone on the team can execute or troubleshoot the migration.

## Output Format
Migration files with up/down methods, deployment sequence showing which steps happen before/during/after code deployment, estimated execution time based on production-scale testing, rollback plan for each phase, and verification queries to confirm migration success.

## Examples

### Example 1: Rename a Column with Zero Downtime
**Prompt:** "Rename the users.name column to users.full_name without downtime"
Phase 1: Migration adds full_name column (nullable). Phase 2: Deploy code that writes to both name and full_name. Run a data backfill migration: UPDATE users SET full_name = name WHERE full_name IS NULL (in batches of 10000). Phase 3: Deploy code that reads from full_name only. Phase 4: Migration adds NOT NULL constraint to full_name. Phase 5: Migration drops the name column. Each phase is a separate deployment with its own migration file.

## Advanced Techniques
- **Ghost tables for large table migrations** -- Use gh-ost (GitHub) for MySQL to perform schema changes by creating a shadow table, syncing via binlog, and atomically swapping. This avoids table locks entirely.
- **Backfill in batches with throttling** -- Process rows in batches of 1000-10000 with a sleep between batches. This prevents the backfill from overwhelming the database and causing latency spikes for production traffic.
- **Feature flags for migration coordination** -- Use feature flags to control which code path reads from old vs new schema. This decouples code deployment from migration timing and allows instant rollback without a re-deployment.
- **Canary migration verification** -- After migration, route a small percentage of traffic to code that reads the new schema. Compare results against the old schema reads. Promote to 100% only after verification.

## Common Mistakes
- Running long-running migrations inside transactions, holding locks for the entire duration and blocking all writes to the table
- Adding NOT NULL columns without default values to existing tables with data, causing the migration to fail immediately
- Deploying code that depends on new schema before the migration completes, causing application errors during the deployment window
- Not testing migration rollback procedures, discovering that down() is broken only during an actual incident
- Estimating migration time from development databases, being surprised when a 2-second migration takes 2 hours on production-scale data
` },
  { id: 'file-upload-handling', name: 'File Upload Processing', category: 'backend', description: 'Handle file uploads securely with proper validation, streaming, storage strategies, and virus scanning.', tags: ['file-upload', 'storage', 's3', 'streaming'], downloads: 4020, badge: '', date: '2026-02-10', content: `---
name: File Upload Processing
trigger: When implementing file upload endpoints or file processing pipelines
version: 1.0.0
---

# File Upload Processing

## Purpose
Handle file uploads securely and efficiently with proper validation, virus scanning, and storage. Support both small uploads and large file streaming without consuming excessive memory. File uploads are one of the most common attack vectors for web applications, making proper validation and sandboxed storage critical for security.

## When to Trigger
- Building file upload endpoints for user-generated content (avatars, documents, media)
- Implementing direct-to-cloud upload with presigned URLs
- Adding virus scanning and file validation to an upload pipeline
- Optimizing large file upload handling for performance

## Context Gathering
Before starting, check:
- What file types need to be supported and what are the maximum file sizes?
- What storage backend is in use (S3, GCS, Azure Blob, local filesystem)?
- Is there a virus scanning service available (ClamAV, VirusTotal API)?
- Are there compliance requirements for file storage (data residency, encryption at rest)?

## Core Rules

1. **Stream, never buffer entire files.** Use multipart form parsing that streams to disk or cloud storage. Set memory limits (e.g., 10MB) on body parsers. For large files, use presigned URLs to upload directly to S3 because buffering a 2GB file in server memory causes out-of-memory crashes.
2. **Validate files thoroughly.** Check file size (enforce max), MIME type (verify magic bytes, not just Content-Type header), and file extension. Reject executable files. Sanitize filenames by removing path traversal sequences and special characters.
3. **Use presigned URLs for direct cloud upload.** Generate time-limited presigned PUT URLs from the backend. Client uploads directly to S3/GCS. Backend receives a callback or polls for completion. This offloads bandwidth from your servers and reduces latency.
4. **Process files asynchronously.** Virus scan, thumbnail generation, format conversion, and metadata extraction should happen in background jobs. Return 202 Accepted with a status polling endpoint so the upload request completes quickly.
5. **Store with content-addressed naming.** Use hash-based filenames (SHA-256) to prevent collisions and enable deduplication. Store original filename in metadata/database. Serve via CDN with Content-Disposition header for proper download naming.
6. **Serve uploads from a separate domain.** Serve user-uploaded content from a different domain (uploads.example.com) or a CDN. This prevents uploaded HTML/SVG files from executing JavaScript in the context of your main domain (XSS via file upload).
7. **Set restrictive Content-Type on serving.** When serving uploaded files, set Content-Type based on your validated file type, not the user-provided one. Add X-Content-Type-Options: nosniff and Content-Disposition: attachment for non-image files.
8. **Implement resumable uploads for large files.** Use the tus protocol or S3 multipart upload for files over 100MB. This allows uploads to resume after network interruptions without restarting from the beginning.
9. **Enforce per-user storage quotas.** Track total storage usage per user and reject uploads that would exceed the quota. This prevents a single user from consuming excessive storage and incurring unbounded costs.
10. **Generate audit trails for uploads.** Log every upload with user ID, filename, file size, hash, and timestamp. This supports security investigations, compliance requirements, and abuse detection.

## Output Format
Upload endpoint with streaming multipart parser, file validation middleware checking magic bytes and size limits, presigned URL generation for direct cloud upload, async processing job for virus scanning and thumbnail generation, content-addressed storage with metadata tracking, and serving configuration with security headers.

## Examples

### Example 1: Profile Image Upload Pipeline
**Prompt:** "Build a secure image upload flow for user profile pictures"
Create a POST /users/me/avatar endpoint that accepts multipart uploads up to 5MB. Validate magic bytes for JPEG, PNG, and WebP. Stream the file to a temporary S3 location. Return 202 with a processing job ID. The background job runs ClamAV virus scan, strips EXIF metadata, resizes to standard dimensions (150px thumbnail, 600px display), converts to WebP, and uploads final versions to the permanent S3 bucket with content-addressed names. Update the user record with the new avatar URL. Serve via CloudFront with Cache-Control: max-age=31536000, immutable.

## Advanced Techniques
- **Client-side hash verification** -- Have the client compute and send the file hash before upload. After upload, compare server-side hash to detect corruption during transfer. This is especially important for large files over unreliable networks.
- **Image processing at the CDN edge** -- Use services like Cloudflare Images or imgix to resize and transform images on-the-fly at the CDN edge, eliminating the need to pre-generate multiple sizes while serving optimized formats per device.
- **Chunked upload with progress tracking** -- Split large files into chunks on the client, upload each chunk with a sequence number, and reassemble on the server. Track per-chunk progress for accurate upload progress bars.
- **Signed download URLs with expiry** -- For sensitive files, generate time-limited signed download URLs instead of serving from a public bucket. This ensures only authorized users can access the file and access expires automatically.

## Common Mistakes
- Trusting Content-Type header alone, as clients can spoof it to upload executable files disguised as images
- Storing uploads in the application directory, where a path traversal vulnerability could overwrite application code
- Missing virus scanning for user-uploaded files, allowing malware distribution through your platform
- Not sanitizing filenames, enabling path traversal attacks (../../etc/passwd) or filename-based XSS in download links
- Allowing unlimited file sizes without streaming, causing server memory exhaustion on large uploads
` },
  { id: 'email-sending', name: 'Transactional Email Sending', category: 'backend', description: 'Send reliable transactional emails with proper templating, delivery tracking, and reputation management.', tags: ['email', 'smtp', 'sendgrid', 'transactional'], downloads: 3560, badge: '', date: '2026-03-10', content: `---
name: Transactional Email Sending
trigger: When implementing email sending for transactional or notification emails
version: 1.0.0
---

# Transactional Email Sending

## Purpose
Send reliable transactional emails that reach inboxes, not spam folders. Implement proper templating, delivery tracking, and sender reputation management. Transactional emails (password resets, order confirmations, account verifications) are critical user-facing communications where delivery failure directly impacts user experience and trust.

## When to Trigger
- Setting up transactional email sending for a new application
- Configuring email authentication records (SPF, DKIM, DMARC)
- Building email templates with responsive design for multiple clients
- Troubleshooting email deliverability or bounce issues

## Context Gathering
Before starting, check:
- What email service provider is in use or being considered (SendGrid, Postmark, SES, Resend)?
- What types of transactional emails are needed (verification, password reset, receipts, notifications)?
- Is there an existing template system or design system for email branding?
- What is the expected email volume (affects provider choice and pricing)?

## Core Rules

1. **Use an email service provider.** SendGrid, Postmark, or SES for transactional email. Never run your own SMTP server because deliverability requires IP reputation, DKIM, SPF, and DMARC that providers maintain at scale.
2. **Queue emails, never send inline.** Send emails via background jobs. This prevents request timeouts, enables retry on failure, and allows rate limiting to stay within provider limits. A failed email send should never block a user action.
3. **Template with MJML or provider templates.** Use MJML for responsive email HTML that works across clients. Keep templates version-controlled. Use inline CSS because many email clients strip style tags, and preview all templates across major email clients.
4. **Configure authentication records.** Set up SPF (authorize sending IPs), DKIM (sign emails cryptographically), and DMARC (policy for failed checks). Verify domain ownership with your provider. Without these records, emails go directly to spam.
5. **Track deliverability metrics.** Monitor delivery rate, open rate, bounce rate, and spam complaints. Process webhooks from your provider for bounces and complaints. Remove hard bounced addresses immediately to protect sender reputation.
6. **Use a dedicated sending domain.** Send transactional emails from a subdomain (mail.example.com) rather than your primary domain. This isolates sender reputation so that deliverability issues with marketing emails do not affect transactional emails.
7. **Implement unsubscribe for non-essential emails.** Even transactional services may send notification emails that users want to control. Provide granular notification preferences and one-click unsubscribe via List-Unsubscribe header to comply with email regulations.
8. **Handle template variables safely.** Escape all user-provided data in email templates to prevent HTML injection. A malicious username should not be able to inject scripts or phishing links into emails sent to other users.
9. **Test email rendering across clients.** Use Litmus or Email on Acid to preview emails across Gmail, Outlook, Apple Mail, and mobile clients. Email rendering is notoriously inconsistent across clients, especially for complex layouts.
10. **Implement email rate limiting per recipient.** Limit how many emails a single recipient receives per hour/day. This prevents abuse (triggering password reset floods) and protects sender reputation from being flagged as spam.

## Output Format
Email service wrapper with template rendering using MJML, background job integration for async sending, webhook handler for delivery events and bounces, bounce and suppression list management, DNS authentication record configuration guide, and rate limiting per recipient.

## Examples

### Example 1: Order Confirmation Email System
**Prompt:** "Build a transactional email system for e-commerce order confirmations"
Create an EmailService that renders MJML templates with order data (items, prices, shipping address). Enqueue a SendOrderConfirmationJob via BullMQ with order_id. The job fetches current order data, renders the template, and sends via SendGrid API. Register a webhook endpoint for bounce and complaint events. On hard bounce, add the address to a suppression list. On complaint, flag the user's email preferences. Monitor delivery rate per template type and alert if it drops below 95%.

## Advanced Techniques
- **Template versioning with A/B testing** -- Version email templates and A/B test subject lines and layouts. Track open rates per variant to optimize engagement without changing application code.
- **Preheader text optimization** -- Include a hidden preheader text element that appears in email client previews next to the subject line. This doubles the effective messaging space and improves open rates.
- **Dynamic content with conditional blocks** -- Use template conditionals to personalize email content (different content for free vs paid users, locale-specific promotions) from a single template definition.
- **Email preference center** -- Build a self-service page where users manage their notification preferences by category (orders, marketing, product updates), reducing unsubscribes by giving users control.

## Common Mistakes
- Sending from a no-reply address without monitoring bounces, missing delivery failures and letting sender reputation degrade
- Including tracking pixels without privacy considerations, violating GDPR and user trust when unsubscribe is not easy to find
- Sending bulk marketing emails through transactional email infrastructure, causing reputation damage that affects critical emails like password resets
- Not testing email templates across clients, discovering that Outlook renders the layout completely broken after sending to thousands of users
- Hardcoding email content instead of using templates, making it impossible for non-developers to update email copy
` },
  { id: 'pdf-generation', name: 'PDF Generation Service', category: 'backend', description: 'Generate PDFs from templates with proper fonts, layouts, and performance for invoices, reports, and documents.', tags: ['pdf', 'generation', 'puppeteer', 'reporting'], downloads: 3180, badge: '', date: '2026-03-18', content: `---
name: PDF Generation Service
trigger: When implementing PDF generation for invoices, reports, or documents
version: 1.0.0
---

# PDF Generation Service

## Purpose
Generate professional PDFs for invoices, reports, certificates, and documents. Choose the right generation approach and optimize for quality and performance. PDFs are the standard format for business documents that need consistent rendering across devices, making PDF generation a critical capability for applications that produce invoices, contracts, reports, or certificates.

## When to Trigger
- Building invoice, report, or certificate generation features
- Setting up a PDF generation microservice for an organization
- Optimizing PDF generation performance (memory, speed, file size)
- Choosing between HTML-to-PDF and programmatic PDF generation approaches

## Context Gathering
Before starting, check:
- What type of documents need to be generated (invoices, reports, certificates, contracts)?
- What is the expected volume (PDFs per hour) and size (pages per PDF)?
- Is there an existing HTML template system that could be reused for PDF layout?
- What deployment environment is in use (Docker, serverless, traditional servers)?

## Core Rules

1. **Choose the right approach.** HTML-to-PDF (Puppeteer/Playwright) for complex layouts already in HTML. Template-based (PDFKit, ReportLab, jsPDF) for programmatic layouts. Headless Chrome for pixel-perfect rendering of web content. Match the approach to your team's expertise and document complexity.
2. **Generate asynchronously.** PDF generation is CPU-intensive. Run in background jobs with timeout limits. Return a download URL when complete. For real-time needs, use a dedicated PDF microservice because blocking the main app's event loop or thread pool degrades all requests.
3. **Manage Puppeteer resources.** Reuse browser instances (launch once, create pages per request). Set --no-sandbox, --disable-gpu flags in containers. Limit concurrent pages. Close pages in finally blocks to prevent memory leaks that accumulate over time.
4. **Handle fonts and i18n.** Bundle fonts in the project rather than relying on system fonts in containers. Use Unicode-capable fonts for international characters. Embed fonts in the PDF for consistent rendering regardless of the viewer's installed fonts.
5. **Optimize file size.** Compress images before embedding. Use vector graphics where possible. Set print media query for HTML-to-PDF. Font subsetting reduces size significantly by including only the characters actually used.
6. **Add page numbers, headers, and footers.** Multi-page documents need consistent headers, footers, and page numbers. In Puppeteer, use the headerTemplate and footerTemplate options with displayHeaderFooter: true. In PDFKit, track page events.
7. **Implement template versioning.** Store PDF templates with version numbers. When generating a document, use the template version that was active when the document was created. This ensures historical documents match their original format.
8. **Set up a PDF generation pool.** For Puppeteer-based generation, maintain a pool of browser pages (similar to connection pooling). Check pages in and out, limit concurrency, and recreate pages after N uses to prevent memory accumulation.
9. **Cache generated PDFs.** Store generated PDFs with a deterministic key (document type + data hash). If the same document is requested again, serve from cache. Set a TTL appropriate to the document type (invoices: permanent, reports: 1 hour).
10. **Support PDF/A for archival.** For documents that need long-term preservation (invoices, contracts), generate PDF/A compliant files that embed all fonts and avoid external dependencies. This is a legal requirement in many jurisdictions.

## Output Format
PDF generation service with template rendering (HTML or programmatic), async job processing with timeout limits, Puppeteer browser pool management, storage upload to S3 with signed download URLs, template versioning, and file size optimization.

## Examples

### Example 1: Monthly Invoice Generation
**Prompt:** "Build a service that generates PDF invoices from order data"
Create an InvoiceGenerator service that accepts an order object. Render an HTML template with MJML-like table layouts for line items, tax calculations, and company branding. Use a Puppeteer page pool (max 5 concurrent pages) to convert HTML to PDF with @page CSS for margins and a footer template with page numbers. Upload the PDF to S3 with key invoices/{year}/{month}/{invoice_number}.pdf. Store the S3 URL and generation metadata in the database. Return a signed download URL with 24-hour expiry.

## Advanced Techniques
- **Streaming PDF generation for large reports** -- For reports with thousands of pages, stream PDF content directly to S3 using PDFKit or ReportLab, writing pages as they are generated rather than building the entire document in memory.
- **PDF merge and assembly** -- Combine multiple single-page PDFs (cover page, body, appendix) into a final document using pdf-lib, enabling parallel generation of sections for faster processing.
- **Digital signatures for legal documents** -- Sign PDFs with a digital certificate using node-signpdf or equivalent, providing tamper-evidence and legal validity for contracts and official documents.
- **Watermarking and access control** -- Add user-specific watermarks (email address, timestamp) to PDFs containing sensitive data, deterring unauthorized sharing and enabling leak tracing.

## Common Mistakes
- Spawning a new Chrome/Puppeteer instance per PDF request, causing resource exhaustion and 10x slower generation than reusing browser instances
- Missing page numbers, headers, and footers on multi-page documents, making printed documents unprofessional and difficult to navigate
- Generating PDFs synchronously in request handlers, blocking the event loop or thread pool and degrading performance for all other requests
- Not bundling fonts in the Docker container, causing PDFs to render with fallback fonts that look different from the design
- Ignoring PDF file size, embedding full-resolution images when thumbnails would suffice, creating multi-megabyte documents that are slow to download
` },
  { id: 'image-processing', name: 'Image Processing Pipeline', category: 'backend', description: 'Process and transform images efficiently with sharp/ImageMagick for thumbnails, resizing, and format conversion.', tags: ['image', 'sharp', 'thumbnails', 'optimization'], downloads: 3840, badge: '', date: '2026-02-28', content: `---
name: Image Processing Pipeline
trigger: When implementing image processing, resizing, or optimization
version: 1.0.0
---

# Image Processing Pipeline

## Purpose
Process images efficiently for web delivery with proper resizing, format conversion, and optimization. Build pipelines that handle high throughput without excessive memory usage. Unoptimized images are typically the largest assets on a web page, and a well-designed processing pipeline can reduce image transfer sizes by 70-90% while improving visual quality through proper resizing and format selection.

## When to Trigger
- Building image upload processing with automatic resizing and optimization
- Setting up responsive image generation for multiple device sizes
- Converting an image serving pipeline to modern formats (WebP, AVIF)
- Optimizing an existing image processing system for throughput and memory usage

## Context Gathering
Before starting, check:
- What is the expected image upload volume (images per day) and average file sizes?
- What runtime is in use (Node.js with sharp, Python with Pillow, Go with imaging)?
- What are the target output sizes and formats needed for the frontend?
- Is there a CDN in front of the image serving layer?

## Core Rules

1. **Use sharp for Node.js, Pillow for Python.** Sharp uses libvips (fast, low-memory). Avoid ImageMagick in Node because it shells out and is slower. For bulk processing, sharp's pipeline API processes images without loading entire files into memory.
2. **Generate responsive sizes on upload.** Create predefined sizes (thumbnail: 150px, medium: 600px, large: 1200px). Store all variants. Serve appropriate size based on client viewport via srcset. This prevents mobile devices from downloading desktop-sized images.
3. **Convert to modern formats.** Serve WebP (30% smaller than JPEG) with JPEG fallback. Use AVIF for even better compression where supported. Use the picture element with format negotiation so browsers receive the best format they support.
4. **Process asynchronously in workers.** Image processing is CPU-bound. Process in background jobs, not in request handlers. Use a queue with concurrency limits matching available CPU cores to prevent thread pool exhaustion.
5. **Strip metadata and handle orientation.** Remove EXIF data (may contain GPS location, device info) for user privacy. Apply EXIF orientation before stripping so rotated images display correctly after metadata removal.
6. **Set quality based on content type.** Use quality 80 for photographs (JPEG/WebP), quality 90 for images with text, and lossless for screenshots and diagrams. Higher quality wastes bytes on photographs where the difference is imperceptible.
7. **Implement on-the-fly resizing as fallback.** For sizes not pre-generated, support URL-based transformation (images/photo.jpg?w=300&h=300&fit=cover). Cache the result after generation. This handles edge cases without pre-generating every possible size.
8. **Validate image dimensions and content.** Reject images that exceed maximum dimensions (e.g., 10000x10000 pixels) because decompressing them can consume gigabytes of memory. Check for decompression bombs where a small file expands to enormous dimensions.
9. **Use content-addressed storage for variants.** Store processed variants with names like {hash}_{width}x{height}.{format}. This enables deduplication (same image uploaded twice produces the same hash) and cache-friendly URLs.
10. **Implement progressive loading.** Generate progressive JPEGs and interlaced PNGs so images render quickly at low quality before fully loading. This improves perceived performance, especially on slow connections.

## Output Format
Image processing service with resize, crop, and format conversion functions, background job integration with concurrency limits, responsive variant generation on upload, on-the-fly transformation endpoint with caching, CDN-friendly URL patterns with content-addressed naming, and EXIF handling.

## Examples

### Example 1: User-Generated Content Image Pipeline
**Prompt:** "Build an image processing pipeline for a social media platform"
On upload, validate magic bytes and reject non-image files. Check dimensions do not exceed 8000x8000 to prevent decompression bombs. Enqueue a ProcessImageJob with the S3 temporary upload key. The worker generates three variants using sharp: thumbnail (150x150, cover crop), feed (600px wide, maintain aspect), and full (1200px wide). Convert each to WebP (quality 80) and JPEG (quality 85) as fallback. Strip EXIF, apply orientation. Upload variants to S3 with content-addressed names. Update the database with variant URLs. Serve via CloudFront with immutable Cache-Control.

## Advanced Techniques
- **Blurhash for placeholder images** -- Generate a compact blurhash string per image and store it in the database. The frontend renders the blurhash as a blurred placeholder while the real image loads, providing instant visual feedback.
- **Smart cropping with face detection** -- Use sharp's attention-based cropping or a face detection model to ensure faces are centered when cropping thumbnails. This prevents awkward crops that cut off subjects' heads.
- **CDN-level image transformation** -- Use Cloudflare Images, imgix, or Cloudinary for on-the-fly transformation at the CDN edge. This eliminates the need to pre-generate variants while serving optimized images globally.
- **Animated image handling** -- Process GIFs and animated WebPs by extracting the first frame for static thumbnails and converting the full animation to WebP or MP4 for smaller file sizes.

## Common Mistakes
- Loading full-resolution images into memory for thumbnail generation instead of using streaming pipelines, causing memory spikes that crash worker processes
- Serving original uploads directly without processing, exposing EXIF metadata and serving unoptimized multi-megabyte files to users
- Missing X-Content-Type-Options: nosniff header when serving images, allowing browsers to interpret uploaded files as executable content
- Not validating image dimensions before processing, allowing decompression bomb attacks that consume all available memory
- Generating too many variants upfront when most will never be requested, wasting processing time and storage space
` },
  { id: 'stripe-integration', name: 'Stripe Payment Integration', category: 'backend', description: 'Integrate Stripe payments with proper checkout flows, webhook handling, and subscription management.', tags: ['stripe', 'payments', 'webhooks', 'subscriptions'], downloads: 6920, badge: 'popular', date: '2026-01-05', content: `---
name: Stripe Payment Integration
trigger: When integrating Stripe for payments, subscriptions, or checkout
version: 1.0.0
---

# Stripe Payment Integration

## Purpose
Integrate Stripe payments securely with proper checkout flows, webhook processing, and subscription lifecycle management. Handle edge cases like payment failures, refunds, and disputes. Payment integration is one of the most security-critical features in any application, and Stripe's API handles PCI compliance complexity, but only if you use it correctly without bypassing its security model.

## When to Trigger
- Adding payment processing to an application (one-time or recurring)
- Setting up Stripe Checkout, Payment Intents, or Subscription billing
- Building webhook handlers for payment lifecycle events
- Troubleshooting payment failures, subscription state issues, or webhook processing

## Context Gathering
Before starting, check:
- What payment types are needed (one-time, subscription, usage-based, marketplace)?
- Is Stripe Checkout (hosted) or a custom payment form (Elements) preferred?
- What currencies and payment methods need to be supported?
- Is there an existing customer/user model that needs to be linked to Stripe customers?

## Core Rules

1. **Use Stripe Checkout or Payment Intents.** Checkout Session for hosted payment pages (fastest to implement, PCI-compliant by default). Payment Intents for custom UI with Stripe Elements. Never collect raw card numbers because that puts you in PCI scope.
2. **Process webhooks idempotently.** Verify webhook signatures with stripe.webhooks.constructEvent(). Store processed event IDs to prevent duplicate handling. Process checkout.session.completed, invoice.paid, and customer.subscription.updated as the minimum required events.
3. **Handle payment lifecycle events.** payment_intent.succeeded triggers order fulfillment. payment_intent.payment_failed triggers customer notification and retry. invoice.payment_action_required sends 3D Secure link. Subscription past_due starts a grace period then cancels.
4. **Store Stripe IDs, not payment details.** Save customer_id, subscription_id, and price_id in your database. Never store card numbers, even tokenized ones. Use Stripe's Customer Portal for card management so your app never touches sensitive payment data.
5. **Test with Stripe CLI and test clocks.** Use stripe listen --forward-to for local webhook testing. Use test clocks to simulate subscription lifecycle (trial -> active -> past_due -> canceled) without waiting real time periods.
6. **Link Stripe customers to your users early.** Create a Stripe customer when a user signs up (or on first purchase) and store the stripe_customer_id in your database. This enables saved payment methods, subscription management, and a consistent customer record.
7. **Use Stripe Price objects, not hardcoded amounts.** Define prices in the Stripe Dashboard or API and reference them by price_id. This allows price changes without code deployment and supports A/B testing of pricing.
8. **Handle SCA (Strong Customer Authentication) flows.** For European customers, 3D Secure authentication is often required. Payment Intents handle this automatically. Always check for requires_action status and redirect the customer to complete authentication.
9. **Implement proper refund handling.** Support full and partial refunds via the Stripe API. Track refund status in your database. Handle refund webhooks (charge.refunded) to update order status and trigger any credit-back logic.
10. **Set up Stripe billing alerts and dunning.** Configure Stripe's Smart Retries for failed subscription payments. Set up dunning emails through Stripe or custom emails on invoice.payment_failed. Notify users before cancellation.

## Output Format
Stripe integration with checkout session creation, webhook endpoint with signature verification and idempotent processing, subscription lifecycle management including dunning, customer creation and linking, refund handling, and test configuration with Stripe CLI.

## Examples

### Example 1: SaaS Subscription Billing
**Prompt:** "Implement Stripe subscription billing with free trial and upgrade/downgrade"
On signup, create a Stripe customer and start a 14-day trial subscription to the base plan. Store customer_id and subscription_id in the database. When the trial ends, Stripe automatically charges the payment method added during checkout. The webhook handler processes invoice.paid (activate/renew), invoice.payment_failed (send dunning email, start 7-day grace period), and customer.subscription.updated (detect plan changes). Provide upgrade/downgrade endpoints that call Stripe's subscription update API with proration. Use Stripe's Customer Portal for billing management.

## Advanced Techniques
- **Metered billing with usage records** -- Report usage to Stripe throughout the billing period using stripe.subscriptionItems.createUsageRecord(). Stripe calculates the invoice amount at period end based on reported usage and the per-unit price.
- **Stripe Connect for marketplace payments** -- Use Stripe Connect for platforms where payments flow from customers to sellers. Handle account onboarding, split payments, and payouts. Choose between Standard, Express, and Custom Connect accounts based on control requirements.
- **Webhook event ordering** -- Process events idempotently by checking object state rather than relying on event order. Events may arrive out of order (subscription.updated before checkout.session.completed). Always fetch the latest object state from Stripe when processing.
- **Revenue recognition with Stripe Revenue Recognition** -- Use Stripe's revenue recognition features to automatically handle deferred revenue, prorations, and refunds for accurate financial reporting.

## Common Mistakes
- Fulfilling orders before confirming payment via webhook, causing order fulfillment for failed payments when the client-side confirmation is unreliable
- Hardcoding price amounts instead of using Stripe Price objects, requiring code deployments to change pricing
- Missing webhook signature verification, allowing anyone to POST fake events to your endpoint and trigger order fulfillment or account upgrades
- Not handling 3D Secure (SCA) requirements, causing payment failures for European customers who require additional authentication
- Processing webhooks without idempotency checks, causing double fulfillment when Stripe retries a webhook delivery
` },
  { id: 'webhook-processing', name: 'Webhook Processing System', category: 'backend', description: 'Build reliable webhook receivers and senders with verification, retry logic, and event processing.', tags: ['webhooks', 'events', 'async', 'integration'], downloads: 3650, badge: '', date: '2026-02-22', content: `---
name: Webhook Processing System
trigger: When implementing webhook receivers or building webhook delivery systems
version: 1.0.0
---

# Webhook Processing System

## Purpose
Build reliable webhook infrastructure for both receiving and sending events. Ensure delivery guarantees, proper verification, and graceful failure handling. Webhooks are the standard mechanism for inter-service event notification, but their asynchronous, at-least-once delivery model requires careful handling of verification, idempotency, and failure recovery.

## When to Trigger
- Building webhook receiver endpoints for third-party service integration
- Designing a webhook delivery system for your own platform
- Troubleshooting webhook failures, duplicates, or verification issues
- Adding webhook management UI for subscribers

## Context Gathering
Before starting, check:
- Is this a webhook receiver (consuming events) or sender (delivering events), or both?
- What webhook providers need to be integrated and what are their signature verification methods?
- What is the expected event volume and processing latency requirement?
- Is there an existing message queue infrastructure for async processing?

## Core Rules

1. **Verify webhook signatures.** For receiving: validate HMAC-SHA256 signature in headers against shared secret. Compute hash of raw body (not parsed JSON). Reject invalid signatures with 401 because this is your only protection against forged webhook events.
2. **Respond fast, process async.** Return 200/202 within 5 seconds of receiving a webhook. Enqueue the payload for async processing. Providers retry on timeout, causing duplicate deliveries if your synchronous processing takes too long.
3. **Implement idempotent processing.** Store event IDs and check before processing. Webhook providers retry on failures, so you will receive duplicates. Use database unique constraints on event_id to guarantee exactly-once processing.
4. **For sending webhooks: retry with exponential backoff.** Attempt delivery, wait 1m, 5m, 30m, 2h, 8h. After 5 failures, disable the endpoint and notify the subscriber. Log all attempts with response status codes for debugging.
5. **Provide webhook management UI.** Let subscribers register endpoints, view delivery logs, see failure reasons, and manually retry failed deliveries. Include a test/ping endpoint for verification during setup to help subscribers debug their receiver.
6. **Check timestamp freshness.** Verify that the webhook timestamp is within 5 minutes of the current time. This prevents replay attacks where an attacker resends a captured webhook event at a later time.
7. **Store the raw payload before processing.** Save the complete webhook event to your database before attempting to process it. If processing fails, you have the original payload for debugging and manual reprocessing.
8. **Use raw body for signature verification.** Capture the raw request body before any JSON parsing or middleware transformation. Parsing may change formatting (key ordering, whitespace) which invalidates the HMAC signature.
9. **For sending: sign webhooks with HMAC-SHA256.** Include a signature header (X-Webhook-Signature) computed from the raw payload and a per-subscriber secret. Include a timestamp header to enable replay protection on the receiver side.
10. **Monitor webhook health.** Track delivery success rate, average response time, and failure reasons per subscriber endpoint. Alert when a subscriber's failure rate exceeds a threshold. Provide dashboards for both platform operators and subscribers.

## Output Format
Webhook receiver with raw body capture and signature verification, async processing queue with idempotency tracking, delivery log storage, webhook sender with HMAC signing and exponential backoff retry, subscriber management API, and monitoring dashboard queries.

## Examples

### Example 1: Multi-Provider Webhook Receiver
**Prompt:** "Build a webhook system that receives events from Stripe, GitHub, and Twilio"
Create a generic webhook receiver framework with provider-specific signature verification adapters. The /webhooks/stripe endpoint uses Stripe's constructEvent with the signing secret. The /webhooks/github endpoint verifies X-Hub-Signature-256. The /webhooks/twilio endpoint validates X-Twilio-Signature. All endpoints capture the raw body, verify the signature, store the event with provider name and event ID in a webhooks table, return 200 immediately, and enqueue a ProcessWebhookJob. The job handler dispatches to provider-specific processors based on event type.

## Advanced Techniques
- **Webhook event fan-out** -- When receiving a single webhook event, fan it out to multiple internal consumers via your job queue. This decouples the webhook receiver from all processing logic and allows independent scaling of each consumer.
- **Webhook simulator for testing** -- Build a webhook simulation tool that generates realistic events from each provider for local development and testing. Include tools to trigger specific event sequences (successful payment flow, subscription cancellation).
- **Svix for webhook sending** -- Use Svix (open-source webhook service) instead of building a custom webhook sender. It handles signing, retries, failure management, and provides a dashboard UI out of the box.
- **Circuit breaker for outbound webhooks** -- Apply circuit breaker pattern to outbound webhook delivery per subscriber. If an endpoint is consistently failing, stop attempting delivery and alert the subscriber instead of burning retry budget.

## Common Mistakes
- Parsing the body before signature verification, causing the signature check to fail because JSON parsing changes whitespace and key ordering
- Processing webhooks synchronously in the request handler, causing timeouts and duplicate deliveries from provider retries
- Missing replay protection by not checking the webhook timestamp, allowing attackers to replay captured events
- Not storing raw payloads before processing, making it impossible to debug failed events or reprocess them after fixing bugs
- Treating webhook delivery as fire-and-forget when sending, not tracking failures or notifying subscribers about disabled endpoints
` },
  { id: 'api-gateway', name: 'API Gateway Design', category: 'backend', description: 'Design API gateways for request routing, authentication, rate limiting, and protocol translation.', tags: ['api-gateway', 'routing', 'microservices', 'proxy'], downloads: 3920, badge: '', date: '2026-03-12', content: `---
name: API Gateway Design
trigger: When designing or implementing an API gateway
version: 1.0.0
---

# API Gateway Design

## Purpose
Design API gateways that provide a unified entry point for microservices. Handle cross-cutting concerns like authentication, rate limiting, and request routing in one place. A well-designed gateway simplifies client integration, centralizes security policies, and enables backend service evolution without breaking client contracts.

## When to Trigger
- Introducing an API gateway for a microservice architecture
- Evaluating build vs buy for gateway infrastructure
- Configuring routing, authentication, and rate limiting at the gateway level
- Implementing the Backend for Frontend (BFF) pattern for client-specific APIs

## Context Gathering
Before starting, check:
- How many backend services exist and what protocols do they use (REST, gRPC, GraphQL)?
- What is the expected request volume and latency budget through the gateway?
- Is there an existing gateway solution (Kong, AWS API Gateway, Traefik) or is this new?
- What client types access the API (web SPA, mobile, partner APIs, internal services)?

## Core Rules

1. **Choose build vs buy wisely.** Kong, AWS API Gateway, or Traefik for standard needs. Custom gateway (Express/Fastify proxy) when you need deep integration with your auth system. Avoid building from scratch unless requirements are truly unique because gateways are complex infrastructure.
2. **Keep the gateway thin.** Route requests, validate auth tokens, apply rate limits, transform headers. Do NOT put business logic in the gateway. It should be a passthrough proxy, not a processing layer, because business logic in the gateway creates tight coupling.
3. **Implement request/response transformation.** Aggregate multiple backend calls into a single client response (BFF pattern). Translate between protocols (REST to gRPC). Version API responses without changing backend services, giving clients stability while backends evolve.
4. **Configure circuit breakers per upstream.** If a backend service is failing, stop sending traffic after N failures. Return 503 with cached response or degraded fallback. Auto-recover with half-open state to prevent cascading failures.
5. **Log and trace at the gateway.** Assign a unique request ID (X-Request-ID) at the gateway. Log method, path, status, latency. Forward request ID to all backend services for distributed tracing so any request can be tracked end-to-end.
6. **Deploy redundantly with health checks.** The gateway is on the critical path for all traffic. Deploy at least two instances behind a load balancer. Configure health checks so failed gateway instances are removed from rotation automatically.
7. **Implement request and response caching.** Cache GET responses at the gateway for endpoints with stable data. Use Cache-Control headers from backends to determine TTL. This reduces backend load for frequently requested resources.
8. **Apply security headers centrally.** Set HSTS, X-Content-Type-Options, X-Frame-Options, and CSP headers at the gateway. This ensures all responses include security headers regardless of which backend service generates them.
9. **Support canary and blue-green routing.** Configure the gateway to route a percentage of traffic to new service versions. This enables gradual rollouts and instant rollback by changing routing rules without redeployment.
10. **Handle CORS at the gateway.** Configure CORS headers centrally at the gateway rather than in each backend service. This prevents inconsistent CORS policies and reduces configuration duplication across services.

## Output Format
API gateway configuration with routing rules mapping paths to backend services, authentication middleware, rate limiting per client tier, circuit breaker settings per upstream, request ID generation and logging, CORS configuration, caching rules, and deployment configuration for redundancy.

## Examples

### Example 1: Microservice Gateway with BFF
**Prompt:** "Design an API gateway for a mobile app backed by 5 microservices"
Configure a Kong or custom gateway that exposes a mobile-optimized API. The /app/dashboard endpoint aggregates data from the user service, order service, and notification service into a single response. Authentication validates JWTs at the gateway and forwards the user context as X-User-ID header. Rate limiting is set to 1000 req/min per API key. Circuit breakers per upstream trigger after 5 consecutive failures with a 30-second open state. All requests get an X-Request-ID for tracing across services.

## Advanced Techniques
- **API composition/orchestration** -- For complex client needs, implement lightweight orchestration at the gateway that calls multiple services, transforms, and combines results. Keep it to data aggregation only; never put business logic here.
- **Request coalescing** -- When many clients request the same resource simultaneously, coalesce them into a single backend request and fan out the response. This dramatically reduces backend load for hot resources.
- **Plugin-based architecture** -- Use Kong plugins or custom middleware modules for authentication, rate limiting, and transformation. This enables adding new cross-cutting concerns without modifying the core gateway code.
- **API analytics and monetization** -- Track API usage per consumer at the gateway for billing, analytics, and quota enforcement. This data is essential for API-as-a-product businesses and partner integrations.

## Common Mistakes
- Making the gateway a single point of failure by running a single instance without redundancy or health checks
- Putting business validation in the gateway where it belongs in backend services, coupling the gateway to domain logic
- Gateway becoming a bottleneck by doing too much processing (complex transformations, heavy logging, synchronous calls to slow services)
- Not configuring timeouts per upstream, allowing a slow backend service to consume gateway connections and affect all other routes
- Adding the gateway too early when there are only 2-3 services, introducing complexity that does not yet provide value
` },
  { id: 'middleware-design', name: 'Middleware Architecture', category: 'backend', description: 'Design composable middleware chains for request processing with proper ordering, error handling, and reusability.', tags: ['middleware', 'architecture', 'request-pipeline', 'express'], downloads: 2870, badge: '', date: '2026-04-01', content: `---
name: Middleware Architecture
trigger: When designing middleware chains or request processing pipelines
version: 1.0.0
---

# Middleware Architecture

## Purpose
Design clean, composable middleware pipelines that handle cross-cutting concerns without coupling. Build middleware that is reusable, testable, and correctly ordered. Middleware is the primary architectural pattern for request processing in web frameworks, and poorly designed middleware chains are one of the most common sources of subtle bugs, performance issues, and security vulnerabilities.

## When to Trigger
- Designing the middleware chain for a new web application
- Adding a new cross-cutting concern (auth, logging, rate limiting) to an existing app
- Debugging request processing issues caused by middleware ordering or interaction
- Refactoring middleware for reusability and testability

## Context Gathering
Before starting, check:
- What web framework is in use (Express, Koa, Fastify, Go net/http, ASP.NET)?
- What middleware is already in the chain and in what order?
- Is this middleware application-level (all routes) or route-level (specific endpoints)?
- Are there async operations in the middleware that need special error handling?

## Core Rules

1. **Follow the single responsibility principle.** Each middleware does one thing: auth, logging, validation, compression, CORS. Never combine unrelated concerns in a single middleware because it becomes impossible to reuse or disable individual concerns.
2. **Order matters.** Security headers first (helmet), then CORS, then body parsing, then authentication, then authorization, then route handlers, then error handling. Logging wraps everything to capture timing. Incorrect ordering can bypass security checks or break functionality.
3. **Pass control explicitly.** Always call next() or send a response, never do neither (request hangs). In error middleware, call next(err) to pass to the error handler. Async middleware must catch and forward errors to prevent unhandled rejections.
4. **Make middleware configurable.** Export factory functions that accept options: rateLimit({ max: 100, window: '15m' }). This enables reuse with different configurations across routes without duplicating middleware code.
5. **Test middleware in isolation.** Create mock req/res/next objects. Verify middleware calls next(), sets correct headers, or sends correct responses. Test both success and error paths because middleware failures affect every request.
6. **Document request mutations.** If middleware adds properties to the request object (req.user, req.tenant, req.requestId), document these clearly. Downstream handlers depend on these properties existing, and missing documentation creates fragile implicit contracts.
7. **Use route-level middleware for specific concerns.** Apply validation, authorization, and feature-specific middleware at the route level rather than globally. This prevents unnecessary processing and reduces the blast radius of middleware bugs.
8. **Implement short-circuit patterns correctly.** Middleware that rejects requests (auth failure, rate limit exceeded) should send a response AND return without calling next(). Calling next() after sending a response causes "headers already sent" errors.
9. **Handle middleware errors with context.** When middleware catches an error, add context (which middleware failed, what operation was attempted) before passing to the error handler. This makes debugging middleware chain failures much faster.
10. **Profile middleware performance.** Add timing to each middleware in development. Identify slow middleware that adds latency to every request. A middleware that adds 50ms is adding 50ms to every single endpoint in the application.

## Output Format
Middleware functions with factory pattern for configuration, proper next() handling with error propagation, clear documentation of request mutations, unit tests for success and failure paths, and integration tests for middleware ordering.

## Examples

### Example 1: Authentication Middleware Chain
**Prompt:** "Build an authentication middleware that supports both JWT and API key auth"
Create a configurable auth middleware factory: authenticate({ strategies: ['jwt', 'apiKey'] }). The middleware checks the Authorization header for Bearer tokens (JWT strategy) and X-API-Key header (API key strategy). It tries each strategy in order. If JWT is valid, set req.user with decoded claims. If API key is valid, look up the associated user and set req.user. If no strategy succeeds, return 401 with a clear error message. Export as a factory function so routes can specify which strategies they accept.

## Advanced Techniques
- **Middleware composition helpers** -- Create a compose() or applyMiddleware() function that chains multiple middleware into a single unit. This enables creating middleware "profiles" like authAndValidate that combine auth + validation for common patterns.
- **Conditional middleware execution** -- Build a when() wrapper that applies middleware only when a condition is met: when(req => req.path.startsWith('/api'), rateLimit()). This avoids applying middleware to routes that do not need it.
- **Async middleware with error boundaries** -- Create an asyncHandler() wrapper that catches promise rejections and passes them to next(err) automatically, eliminating try/catch boilerplate in every async middleware.
- **Middleware dependency declaration** -- Define which request properties a middleware requires (req.user from auth) and produces (req.tenant from tenant resolution). Use this to validate middleware ordering at startup.

## Common Mistakes
- Middleware that modifies the request body in surprising ways without documentation, causing downstream handlers to receive unexpected data
- Forgetting to call next() in conditional branches, causing requests to hang indefinitely with no error message
- Middleware with side effects that cannot be disabled in testing, making tests slow and dependent on external services
- Applying heavy middleware globally when it is only needed on specific routes, adding unnecessary latency to every request
- Not handling async errors in middleware, causing unhandled promise rejections that bypass the error handler
` },
  { id: 'request-validation', name: 'Request Validation & Sanitization', category: 'backend', description: 'Validate and sanitize all incoming request data with schema validation, type coercion, and security filtering.', tags: ['validation', 'sanitization', 'security', 'zod'], downloads: 4430, badge: '', date: '2026-01-28', content: `---
name: Request Validation & Sanitization
trigger: When implementing input validation or request sanitization
version: 1.0.0
---

# Request Validation & Sanitization

## Purpose
Validate and sanitize all incoming data at the API boundary to prevent security vulnerabilities and data corruption. Use schema-based validation for consistent, maintainable rules. Input validation is the first line of defense against injection attacks, data corruption, and application crashes caused by unexpected input.

## When to Trigger
- Adding validation to new API endpoints
- Setting up a validation middleware pattern for a project
- Reviewing existing validation for completeness and security
- Implementing input sanitization for specific output contexts

## Context Gathering
Before starting, check:
- What validation library is in use or preferred (Zod, Joi, class-validator, Yup)?
- What input sources need validation (body, query, params, headers, cookies)?
- Are there existing error response formats that need to be followed?
- What output contexts exist that need sanitization (HTML, SQL, shell, email)?

## Core Rules

1. **Validate at the boundary, trust nothing.** Every request body, query parameter, URL parameter, and header must be validated before use. Use Zod, Joi, or class-validator for schema-based validation. Even requests from your own frontend can be tampered with.
2. **Define schemas that match business rules.** email: z.string().email(). age: z.number().int().min(0).max(150). username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/). Be specific because string() alone is not validation and accepts any input.
3. **Return structured error responses.** Return 400 with field-level errors: { errors: [{ field: 'email', message: 'Invalid email format' }] }. Clients need to know which field failed and why to display appropriate error messages.
4. **Sanitize for context.** HTML encode for web display, parameterize for SQL, escape for shell commands. Never use a single sanitization function for all contexts. Use prepared statements and never string interpolation for queries.
5. **Coerce types at the boundary.** Query parameters are always strings. Use schema coercion (z.coerce.number()) to convert '42' to 42. Validate after coercion. Reject values that cannot be coerced rather than silently defaulting.
6. **Validate array and nested object inputs.** Define schemas for arrays with min/max length and per-item validation. Validate nested objects fully. Attackers send deeply nested or extremely large arrays to cause denial-of-service.
7. **Strip unknown fields.** Configure validation to reject or strip fields not defined in the schema (Zod's strict() or strip()). Unknown fields may indicate API misuse or attempted injection of internal fields like isAdmin.
8. **Validate content types.** Check the Content-Type header before parsing. Reject requests with unexpected content types. An endpoint expecting JSON should not accept form-encoded data without explicit support.
9. **Limit string lengths on all inputs.** Every string field should have a max length. Unbounded strings can cause memory exhaustion or storage overflow. Even fields like "name" should have reasonable limits (e.g., 500 characters).
10. **Centralize error formatting.** Create a validation error formatter that transforms library-specific error objects into your API's standard error response format. This ensures consistency across all endpoints and simplifies client error handling.

## Output Format
Validation middleware with Zod or Joi schemas for body, query, params, and headers. Structured error response formatter mapping validation errors to field-level messages. Sanitization utilities per output context. Reusable schema components for common patterns (email, pagination, ID fields).

## Examples

### Example 1: User Registration Validation
**Prompt:** "Validate a user registration endpoint with email, password, and username"
Define a UserRegistrationSchema with Zod: email (z.string().email().toLowerCase()), password (z.string().min(8).max(128) with a regex for at least one uppercase, one lowercase, one number), username (z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/)). Apply as middleware that validates req.body. On failure, return 400 with an array of field-level errors. Strip unknown fields to prevent injection of fields like role or isAdmin. Apply .trim() to string fields to normalize whitespace.

## Advanced Techniques
- **Schema sharing between frontend and backend** -- Use Zod schemas that are shared as a library between frontend and backend codebases. This ensures validation rules are identical on both sides and eliminates rule drift.
- **Discriminated unions for polymorphic requests** -- Use Zod's discriminatedUnion for endpoints that accept different shapes based on a type field. This validates the correct schema per variant and provides precise error messages.
- **Custom validators with business context** -- Add custom Zod refinements that check business rules (e.g., end_date must be after start_date, quantity must be available in inventory) within the schema itself.
- **OpenAPI schema generation from validation** -- Use zod-to-openapi or joi-to-swagger to auto-generate OpenAPI schemas from your validation definitions. This keeps documentation in sync with actual validation rules.

## Common Mistakes
- Validating only the request body while ignoring query params and URL params, leaving injection vectors open in commonly forgotten input sources
- Returning raw validation library errors to clients, exposing internal schema details and providing confusing error messages
- Relying on client-side validation as the only check, which is trivially bypassed with any HTTP client or browser dev tools
- Not limiting string lengths, allowing attackers to send megabytes of data in a single field
- Validating in controllers instead of middleware, duplicating validation logic across endpoints and making it easy to forget
` },
  { id: 'openapi-docs', name: 'OpenAPI Documentation', category: 'backend', description: 'Generate and maintain accurate OpenAPI/Swagger documentation with proper schemas, examples, and versioning.', tags: ['openapi', 'swagger', 'documentation', 'api-docs'], downloads: 3080, badge: '', date: '2026-03-25', content: `---
name: OpenAPI Documentation
trigger: When creating or maintaining OpenAPI/Swagger API documentation
version: 1.0.0
---

# OpenAPI Documentation

## Purpose
Create accurate, maintainable OpenAPI documentation that serves as both reference and contract. Generate documentation from code annotations or maintain specification-first definitions. Good API documentation is the difference between an API that developers adopt quickly and one that generates constant support requests, and OpenAPI makes documentation both human-readable and machine-actionable.

## When to Trigger
- Creating API documentation for a new or existing REST API
- Setting up spec-first or code-first OpenAPI workflow
- Generating client SDKs from an OpenAPI specification
- Adding CI checks to prevent documentation drift from actual API behavior

## Context Gathering
Before starting, check:
- Is this a public API needing developer portal documentation, or an internal API?
- Is spec-first or code-first approach preferred by the team?
- What tools are already in use for documentation (Swagger UI, Redoc, Stoplight)?
- Are there existing API conventions (error format, pagination style, auth method) to document?

## Core Rules

1. **Choose spec-first or code-first.** Spec-first: write OpenAPI YAML, generate server stubs and clients. Best for API-first design and external APIs. Code-first: annotate handlers, auto-generate spec. Best for rapid development. Be consistent across the organization.
2. **Document every response code.** 200 with schema, 400 with validation error schema, 401, 403, 404, 500. Include example responses for each because clients need to handle all possible responses and auto-generated clients need these for proper error handling.
3. **Use components for reusability.** Define shared schemas in components/schemas, parameters in components/parameters, responses in components/responses. Reference with $ref to avoid duplication and ensure consistency across endpoints.
4. **Add realistic examples.** Every schema should have example values. Use multiple examples for different scenarios (success, partial, error). Examples are often more useful than schema descriptions because developers copy-paste them directly.
5. **Version and publish.** Host interactive docs (Swagger UI, Redoc) alongside the API. Include in CI to detect spec drift. Publish versioned specs as artifacts for client code generation.
6. **Describe security schemes completely.** Document all authentication methods (Bearer JWT, API key, OAuth2) in the securitySchemes component. Apply security requirements at the global and per-operation level so generated clients handle auth automatically.
7. **Use discriminator for polymorphic types.** When an endpoint accepts or returns different object shapes based on a type field, use oneOf with discriminator. This generates correct types in client SDKs and documents the valid variants.
8. **Document pagination and filtering patterns.** Include standard query parameters (page, limit, sort, filter) in reusable parameter components. Document the pagination response envelope (total, page, items) consistently across all list endpoints.
9. **Include webhook documentation.** OpenAPI 3.1 supports webhook definitions. Document webhook events, payloads, and expected acknowledgment responses alongside regular endpoints so integrators have a complete picture.
10. **Validate the spec in CI.** Run spectral or openapi-lint on every pull request. Check for breaking changes against the previous version using openapi-diff. This catches documentation errors and unintended breaking changes before they reach consumers.

## Output Format
OpenAPI 3.1 specification with paths for all endpoints, reusable component schemas, security scheme definitions, realistic examples for each response code, pagination parameter components, webhook definitions, server definitions for each environment, and CI validation configuration.

## Examples

### Example 1: User Management API Documentation
**Prompt:** "Create OpenAPI documentation for a user CRUD API with pagination and auth"
Define the specification with Bearer JWT security scheme applied globally. Create reusable components: PaginationParams (page, limit query params), PaginatedResponse (total, page, items), ErrorResponse (status, message, errors array), and User schema. Document POST /users (201 with User, 400 with ErrorResponse, 409 for duplicate email), GET /users (200 with PaginatedResponse of Users), GET /users/{id} (200, 404), PUT /users/{id} (200, 400, 404), DELETE /users/{id} (204, 404). Include multiple examples per endpoint.

## Advanced Techniques
- **SDK generation with openapi-generator** -- Generate typed client SDKs in TypeScript, Python, Go, and other languages directly from the OpenAPI spec. This eliminates hand-written API clients and ensures clients stay in sync with the server.
- **Contract testing with Prism** -- Use Prism as a mock server that validates real API responses against the spec. This catches differences between documentation and implementation during development and CI.
- **Try-it-out with sandbox environment** -- Configure Swagger UI with a sandbox server URL so developers can make real API calls from the documentation page, dramatically reducing time-to-first-call.
- **Changelog generation from spec diffs** -- Automatically generate API changelogs by diffing OpenAPI specs between versions. This produces accurate, developer-friendly release notes without manual maintenance.

## Common Mistakes
- Documentation that drifts from actual API behavior, misleading developers and generating support tickets when the real API differs from the docs
- Missing authentication documentation, forcing developers to guess which endpoints need auth and what format the token should be in
- Overly generic schemas using just object or string types, which makes the documentation useless for understanding request and response shapes
- Not including examples, forcing developers to construct requests from schema descriptions alone instead of copy-pasting working examples
- Maintaining documentation in a separate wiki instead of alongside the code, guaranteeing drift as the API evolves
` },
  { id: 'health-checks', name: 'Health Check Endpoints', category: 'backend', description: 'Implement comprehensive health check endpoints for liveness, readiness, and dependency monitoring.', tags: ['health-check', 'monitoring', 'kubernetes', 'observability'], downloads: 2460, badge: '', date: '2026-04-05', content: `---
name: Health Check Endpoints
trigger: When implementing health check or readiness endpoints
version: 1.0.0
---

# Health Check Endpoints

## Purpose
Implement health check endpoints that enable orchestrators and load balancers to make informed routing decisions. Distinguish between liveness (is the process running?) and readiness (can it serve traffic?). Health checks are the foundation of self-healing infrastructure, and incorrect health check design is one of the most common causes of cascading failures in production.

## When to Trigger
- Adding health check endpoints to a new or existing service
- Configuring Kubernetes liveness, readiness, and startup probes
- Debugging cascading restarts or service routing issues
- Implementing dependency health monitoring

## Context Gathering
Before starting, check:
- What orchestrator or load balancer will consume the health checks (Kubernetes, ECS, ALB, Consul)?
- What external dependencies does the service have (database, cache, message broker, external APIs)?
- What is the service startup time (affects startup probe configuration)?
- Are there existing health check conventions or monitoring systems to integrate with?

## Core Rules

1. **Separate liveness from readiness.** /health/live: returns 200 if the process is running (no dependency checks). /health/ready: returns 200 if the service can handle requests (DB connected, cache available). This separation prevents healthy processes from being killed during dependency outages.
2. **Check all critical dependencies in readiness.** Database: run a simple query (SELECT 1). Redis: PING. External APIs: check with short timeout. Return 503 with details of which dependency failed so operators can diagnose quickly.
3. **Keep liveness checks fast and simple.** Liveness should return in under 100ms with no I/O. Kubernetes restarts pods that fail liveness. If liveness checks a hung DB, all pods restart during a DB outage, creating a cascading failure.
4. **Include meaningful metadata.** Return service name, version, uptime, and dependency status. This metadata helps operators quickly identify which service version is running and which dependencies are degraded.
5. **Use startup probes for slow-starting services.** Kubernetes startup probe runs once during initialization. After success, liveness probe takes over. This prevents premature restarts during database migrations or cache warming.
6. **Set timeouts on all dependency checks.** Each dependency check in the readiness endpoint should have a 2-3 second timeout. A hung dependency check makes the entire health endpoint hang, causing false unhealthy reports.
7. **Do not expose sensitive information.** Health endpoints should not reveal connection strings, internal IPs, or credentials. Include dependency names and status (ok/degraded/down) but not connection details.
8. **Make health endpoints lightweight and fast.** Health endpoints are called every 5-10 seconds per pod. They should not trigger expensive operations, write to databases, or allocate significant memory.
9. **Support degraded state.** Return a status between fully healthy and fully unhealthy. If a non-critical dependency is down (analytics service), return 200 with a degraded indicator. Only return 503 when the service truly cannot serve requests.
10. **Bypass authentication on health endpoints.** Health check endpoints must be accessible without authentication. Load balancers and orchestrators cannot provide auth tokens. Use a separate route prefix or middleware exemption.

## Output Format
Health check routes with separate liveness and readiness endpoints, dependency checking functions with timeouts, Kubernetes probe configuration (liveness, readiness, startup), response format with service metadata and dependency statuses, and authentication bypass configuration.

## Examples

### Example 1: Microservice Health Checks
**Prompt:** "Implement health checks for a Node.js service with PostgreSQL, Redis, and external API dependencies"
Create /health/live that returns 200 with { status: 'alive' } and no I/O. Create /health/ready that checks PostgreSQL (SELECT 1, 2s timeout), Redis (PING, 1s timeout), and payment API (HEAD request, 3s timeout). If all pass, return 200 with full status. If PostgreSQL or Redis fails, return 503 (critical). If only payment API fails, return 200 with degraded status. Configure K8s: startupProbe (httpGet /health/ready, failureThreshold: 30, periodSeconds: 2), livenessProbe (httpGet /health/live, periodSeconds: 10), readinessProbe (httpGet /health/ready, periodSeconds: 5).

## Advanced Techniques
- **Deep vs shallow health checks** -- Expose both /health/ready (shallow, fast checks) and /health/deep (thorough checks including write tests, queue connectivity). Use shallow for orchestrator probes and deep for monitoring dashboards.
- **Health check aggregation** -- In a microservice architecture, build a central health dashboard that aggregates health status from all services. Use the deep health endpoints to build a dependency graph showing cascade risk.
- **Custom health indicators** -- Implement health checks beyond simple connectivity: check disk space, memory usage, thread pool saturation, and queue depth. Return warning states before hard failures occur.
- **Circuit-breaker-aware health** -- When a circuit breaker opens for a dependency, report that dependency as degraded in the health check. This provides visibility into dependency issues without failing the readiness check.

## Common Mistakes
- Using liveness probes that check external dependencies, causing all pods to restart during a database outage instead of just waiting for the database to recover
- Health endpoints that expose sensitive internal information like connection strings, internal IPs, or software versions that aid attackers
- Missing timeout on dependency checks, causing the health endpoint itself to hang when a dependency is slow, which makes the pod appear unhealthy
- Not using startup probes for services with slow initialization, causing Kubernetes to kill pods before they finish starting up
- Health check endpoints that require authentication, preventing load balancers and orchestrators from accessing them
` },
  { id: 'graceful-shutdown', name: 'Graceful Shutdown Handling', category: 'backend', description: 'Implement proper graceful shutdown for servers to drain connections, finish jobs, and release resources cleanly.', tags: ['shutdown', 'lifecycle', 'deployment', 'reliability'], downloads: 2320, badge: '', date: '2026-04-08', content: `---
name: Graceful Shutdown Handling
trigger: When implementing graceful shutdown for servers or workers
version: 1.0.0
---

# Graceful Shutdown Handling

## Purpose
Implement graceful shutdown so services stop cleanly during deployments and scaling events. Drain in-flight requests, finish background jobs, and release resources without data loss. Every deployment triggers a shutdown, so graceful shutdown code runs in production multiple times per day, and failures cause dropped requests, incomplete jobs, and resource leaks.

## When to Trigger
- Implementing shutdown handling for a new service
- Fixing dropped requests or incomplete job processing during deployments
- Configuring Kubernetes terminationGracePeriodSeconds and preStop hooks
- Debugging resource leaks or connection issues during scaling events

## Context Gathering
Before starting, check:
- What orchestrator manages the service (Kubernetes, ECS, Docker Compose)?
- What is the maximum acceptable request drain time?
- What background job processors, message consumers, and persistent connections need cleanup?
- What is the current terminationGracePeriodSeconds (Kubernetes) or stopTimeout (Docker)?

## Core Rules

1. **Listen for termination signals.** Handle SIGTERM (Kubernetes, Docker) and SIGINT (Ctrl+C). On signal: stop accepting new connections, drain existing ones, close resources, then exit with code 0. Register handlers only once to prevent duplicate shutdown.
2. **Set a shutdown deadline.** Allow 25-30 seconds for drain (K8s default terminationGracePeriodSeconds is 30). If drain is not complete by deadline, force close remaining connections and exit because exceeding the grace period causes SIGKILL.
3. **Drain HTTP connections.** Call server.close() which stops accepting new connections. Existing requests complete normally. Track in-flight request count. Respond to new connections with 503 if the load balancer is slow to update routing.
4. **Stop background job consumers first.** Stop polling for new jobs. Wait for current jobs to complete within the deadline. If a job cannot finish in time, release the lock so another worker can pick it up after restart.
5. **Close resources in reverse order.** Close HTTP server first (stop incoming work), then job consumers, then external connections (message brokers, cache), then database pool last because other closures may need it for final writes.
6. **Deregister from service discovery early.** If using Consul, Eureka, or K8s endpoints, deregister the instance before draining. This tells the load balancer to stop routing traffic immediately, reducing the window of new requests arriving during shutdown.
7. **Use a preStop hook in Kubernetes.** Add a preStop lifecycle hook with a short sleep (5 seconds) before the main shutdown begins. This gives the endpoints controller time to update routing before the pod stops accepting connections.
8. **Log shutdown progress.** Log each phase: signal received, stop accepting connections, N requests draining, job consumers stopped, resources closing, shutdown complete. This makes deployment issues diagnosable from logs.
9. **Handle double signals gracefully.** If a second SIGTERM or SIGINT is received during shutdown, force-exit immediately. Users pressing Ctrl+C twice expect immediate termination. Log a warning that graceful shutdown was aborted.
10. **Test shutdown under load.** Send sustained traffic to the service, trigger shutdown, and verify that all in-flight requests complete successfully, no errors are returned, and resources are released. Automate this test in CI.

## Output Format
Shutdown handler with signal listeners, ordered resource cleanup sequence (HTTP server, job consumers, message brokers, cache, database), connection draining with in-flight request tracking, deadline enforcement with force-exit, Kubernetes probe and preStop hook configuration, and shutdown progress logging.

## Examples

### Example 1: Node.js Express Graceful Shutdown
**Prompt:** "Implement graceful shutdown for an Express app with BullMQ workers and PostgreSQL"
On SIGTERM/SIGINT, set isShuttingDown flag. Middleware returns 503 for new requests. Call httpServer.close() to stop accepting connections. Call bullMQ worker.close() to stop processing new jobs and wait for current ones. Wait for in-flight HTTP requests to complete (tracked via middleware counter). Close Redis connection (used by BullMQ). Close PostgreSQL pool with pool.end(). If any step takes longer than 25 seconds, log a warning and force process.exit(1). Log each phase completion with timing.

## Advanced Techniques
- **Connection tracking middleware** -- Increment a counter on request start, decrement on response finish. During shutdown, wait until the counter reaches zero. This provides accurate drain status instead of relying on server.close() callback.
- **Shutdown orchestration with Promise.allSettled** -- Use Promise.allSettled to close multiple independent resources concurrently rather than sequentially. This reduces total shutdown time when multiple resources need cleanup.
- **Checkpoint long-running jobs** -- For jobs that take minutes, implement periodic checkpointing. On shutdown, save progress and release the job. The next worker resumes from the checkpoint instead of restarting.
- **Health check integration** -- When shutdown begins, immediately start failing the readiness probe so the load balancer stops routing traffic while the liveness probe continues passing to prevent restart.

## Common Mistakes
- Calling process.exit() without draining connections, dropping in-flight requests and causing 502 errors for users mid-request
- Shutdown sequence that deadlocks when one resource cleanup depends on another that was already closed
- Forgetting to deregister from service discovery before draining, causing the load balancer to send new requests to a shutting-down instance
- Setting terminationGracePeriodSeconds shorter than the actual drain time, causing SIGKILL during orderly shutdown
- Not testing shutdown under load, only discovering dropped requests during actual deployments
` },
  { id: 'structured-logging', name: 'Structured Logging', category: 'backend', description: 'Implement structured JSON logging with proper levels, context, correlation IDs, and log aggregation.', tags: ['logging', 'observability', 'json', 'monitoring'], downloads: 4780, badge: 'official', date: '2026-01-15', content: `---
name: Structured Logging
trigger: When implementing logging infrastructure or configuring log aggregation
version: 1.0.0
---

# Structured Logging

## Purpose
Implement structured JSON logging that enables efficient querying, alerting, and debugging in production. Move beyond console.log to queryable, contextual log events. Structured logging transforms logs from human-readable text streams into machine-queryable event databases, enabling engineers to find the one relevant log entry among millions in seconds.

## When to Trigger
- Setting up logging infrastructure for a new service
- Migrating from console.log or unstructured text logging to structured JSON
- Adding request correlation IDs and context propagation
- Implementing log redaction for sensitive data compliance

## Context Gathering
Before starting, check:
- What logging library is in use or preferred (pino, winston, structlog, zerolog, slog)?
- What log aggregation system collects and indexes logs (ELK, Datadog, CloudWatch, Loki)?
- Are there existing correlation ID or tracing standards in the organization?
- What compliance requirements exist for log retention and PII redaction?

## Core Rules

1. **Log as JSON, not strings.** Use pino (Node.js), structlog (Python), or zerolog (Go). Every log entry is a JSON object with timestamp, level, message, and contextual fields. This enables querying like level=error AND service=payments in your log aggregation system.
2. **Include correlation IDs in every log.** Attach request_id, user_id, and trace_id to every log entry via async context (AsyncLocalStorage in Node, contextvars in Python). This links all logs for a single request across all function calls.
3. **Use appropriate log levels.** ERROR: something failed, needs attention. WARN: something unexpected, degraded but functional. INFO: business events (user signed up, order placed). DEBUG: technical details, off in production. Incorrect levels cause alert fatigue or missed issues.
4. **Log at boundaries, not inside loops.** Log when requests arrive and complete (with duration), when external calls are made, when errors occur. Do not log inside tight loops because it overwhelms systems and slows performance.
5. **Never log sensitive data.** Redact passwords, tokens, credit cards, PII. Use allowlists for what to log, not denylists. Implement a log sanitizer that scrubs known sensitive field names automatically.
6. **Use consistent field names across services.** Standardize on field names like request_id, user_id, duration_ms, status_code, method, path. Consistent naming enables cross-service queries and dashboard creation without per-service field mapping.
7. **Log errors with full context.** Include error message, error code, stack trace, the input that caused the error, and the operation being attempted. A log entry saying "error occurred" without context is useless for debugging.
8. **Configure log sampling for high-volume paths.** For endpoints that handle thousands of requests per second, log every Nth request at INFO level. Log all errors regardless of sampling. This reduces log volume and cost without losing error visibility.
9. **Use child loggers for request context.** Create a child logger at the start of each request with bound context (request_id, user_id). Pass this logger through the call chain. This avoids repeating context fields in every log call.
10. **Ship logs asynchronously.** Write logs to stdout (let the container runtime handle collection) or use async transport. Never write logs synchronously to a remote service because network latency in the logging path directly slows every request.

## Output Format
Logger configuration with JSON formatter, child logger creation with request context binding, log level configuration per environment, sensitive data redaction rules, consistent field naming standards, and integration with the log aggregation platform.

## Examples

### Example 1: Express Request Logging with Context
**Prompt:** "Set up structured logging for an Express API with request tracing"
Create a pino logger instance with JSON format. Add middleware that creates a child logger with request_id (from X-Request-ID header or generated UUID), method, path, and user_id (after auth). Store the child logger in AsyncLocalStorage so any function in the call chain can access it. Log request completion with duration_ms, status_code, and response size. Implement a log redaction function that scrubs fields named password, token, secret, authorization, and creditCard from all log entries.

## Advanced Techniques
- **Log-based metrics** -- Extract metrics from log entries (count of error logs per endpoint, average duration_ms per route) in the aggregation system. This provides monitoring without separate metrics instrumentation for many use cases.
- **Dynamic log level adjustment** -- Support changing log levels at runtime via an admin API or environment variable reload. This enables temporarily enabling DEBUG on a production instance to diagnose an issue without redeployment.
- **Canonical log lines** -- Emit one comprehensive log line per request that includes all relevant context (method, path, status, duration, user, errors). This single log line becomes the primary debugging tool, searchable by any dimension.
- **Error fingerprinting** -- Generate a hash from the error type and stack trace location (not the message, which may vary). Group errors by fingerprint in the aggregation system to identify unique vs duplicate errors.

## Common Mistakes
- Using console.log in production code, producing unstructured output without levels, timestamps, or context that cannot be queried
- Logging full request and response bodies, risking PII exposure and dramatically increasing log storage costs
- Using string interpolation in log messages (log("User " + id + " logged in")), which prevents efficient indexing and makes querying harder than structured fields
- Setting everything to ERROR level, causing alert fatigue that leads to real errors being ignored
- Not including enough context in error logs, making it impossible to reproduce or diagnose issues from logs alone
` },
  { id: 'distributed-tracing', name: 'Distributed Tracing', category: 'backend', description: 'Implement distributed tracing across microservices with OpenTelemetry for request flow visualization and latency analysis.', tags: ['tracing', 'opentelemetry', 'observability', 'microservices'], downloads: 3470, badge: '', date: '2026-03-15', content: `---
name: Distributed Tracing
trigger: When implementing distributed tracing or OpenTelemetry instrumentation
version: 1.0.0
---

# Distributed Tracing

## Purpose
Implement distributed tracing to understand request flows across microservices. Visualize latency bottlenecks, error propagation, and service dependencies. In a microservice architecture, a single user request may touch 5-20 services, and without distributed tracing, diagnosing latency issues or errors across service boundaries is nearly impossible.

## When to Trigger
- Adding observability to a microservice architecture
- Instrumenting a service with OpenTelemetry for the first time
- Debugging latency issues that span multiple services
- Setting up sampling strategies for production trace collection

## Context Gathering
Before starting, check:
- What services are in the request path and what languages/frameworks do they use?
- What tracing backend is in use or planned (Jaeger, Zipkin, Tempo, Datadog, Honeycomb)?
- Is there an existing OpenTelemetry Collector deployment?
- What is the expected request volume and acceptable tracing overhead?

## Core Rules

1. **Use OpenTelemetry as the standard.** OTel SDKs instrument your code. Export to Jaeger, Zipkin, Tempo, or Datadog. Use auto-instrumentation libraries for HTTP clients, DB drivers, and message brokers to get traces without code changes.
2. **Propagate context across boundaries.** Use W3C Trace Context headers (traceparent, tracestate) for HTTP. For message queues, store trace context in message headers. Every service must extract and continue the trace or the trace breaks.
3. **Create meaningful spans.** One span per HTTP handler, DB query, external API call, and significant business operation. Set span names as operation descriptions (GET /users/:id, db.users.findById). Add relevant attributes to each span.
4. **Add business context as span attributes.** user.id, order.id, tenant.id, feature.flag on spans. This enables queries like: show me all traces for order 12345, or all slow traces for tenant X, making traces useful for business debugging.
5. **Sample intelligently.** Trace 100% in staging, 1-10% in production. Use tail-based sampling to keep all error traces and slow traces (over 2 seconds). Head-based sampling is simpler but misses interesting traces that start normal and become problematic.
6. **Deploy an OpenTelemetry Collector.** Use the OTel Collector as an intermediary between your services and the tracing backend. This decouples services from the backend, enables batching, filtering, and multi-destination export without changing application code.
7. **Set span status for errors.** Mark spans with ERROR status when operations fail. Add exception events with stack traces using span.recordException(). This enables filtering for error traces across all services.
8. **Use baggage for cross-service context.** Propagate business context (tenant ID, experiment group) via W3C Baggage headers. This allows downstream services to add these values to their spans without explicit parameter passing.
9. **Instrument at I/O boundaries, not CPU boundaries.** Trace HTTP calls, database queries, cache reads, and message queue operations. Do not trace individual function calls or CPU computations because they add overhead without useful timing information.
10. **Correlate traces with logs and metrics.** Include trace_id in structured log entries. Add exemplars to metrics. This creates a connected observability system where you can jump from a metric spike to the relevant traces to the detailed logs.

## Output Format
OpenTelemetry setup with SDK initialization, auto-instrumentation for HTTP/DB/messaging, custom span creation for business operations, context propagation across HTTP and message boundaries, sampling configuration, OTel Collector deployment with pipeline configuration, and integration with the tracing backend.

## Examples

### Example 1: E-commerce Request Tracing
**Prompt:** "Instrument an order placement flow that spans 4 microservices"
Initialize OTel SDK in each service (API gateway, order service, inventory service, payment service). The gateway creates the root span, propagating traceparent to downstream services. The order service creates child spans for validateOrder and createOrder. The inventory service creates spans for checkStock and reserveItems with product IDs as attributes. The payment service creates spans for chargeCard with payment method as attribute. On failure, spans are marked with ERROR status and exception events. All services add order.id and user.id as span attributes.

## Advanced Techniques
- **Tail-based sampling with OTel Collector** -- Deploy the OTel Collector with a tail sampling processor that evaluates complete traces. Keep all error traces, traces slower than p95, and a random 5% of successful traces. This captures all interesting traces while managing volume.
- **Service dependency maps** -- Generate service dependency graphs automatically from trace data. Visualize which services call which, with call volume and error rates on each edge. This replaces manual architecture diagrams.
- **Trace-based testing** -- Use trace data in integration tests to verify that a request produces the expected spans across services. This catches missing instrumentation, broken context propagation, and unexpected service calls.
- **Custom span processors** -- Implement custom span processors that enrich spans with infrastructure metadata (pod name, node, region) or filter out high-volume, low-value spans before export.

## Common Mistakes
- Tracing every function call, creating massive traces with thousands of spans that are expensive to store and impossible to read
- Missing context propagation in async operations like message queue consumption, causing traces to break at service boundaries
- Sampling rate too high in production, causing significant storage costs and adding measurable overhead to request latency
- Not setting span status on errors, making error traces indistinguishable from successful ones in the tracing backend
- Exporting directly from services to the tracing backend instead of using a Collector, creating tight coupling and missing batching opportunities
` },
  { id: 'circuit-breaker', name: 'Circuit Breaker Pattern', category: 'backend', description: 'Implement circuit breakers to prevent cascade failures when calling unreliable external services.', tags: ['circuit-breaker', 'resilience', 'fault-tolerance', 'microservices'], downloads: 3190, badge: '', date: '2026-02-28', content: `---
name: Circuit Breaker Pattern
trigger: When implementing circuit breakers or resilience patterns for external service calls
version: 1.0.0
---

# Circuit Breaker Pattern

## Purpose
Prevent cascade failures in distributed systems by implementing circuit breakers for external service calls. Fail fast when a dependency is unhealthy instead of waiting for timeouts. Without circuit breakers, a single failing service causes all callers to queue up waiting for timeouts, exhausting connection pools and thread counts across the entire system.

## When to Trigger
- Adding resilience to external service calls (HTTP, gRPC, database)
- Diagnosing cascade failures in a microservice architecture
- Implementing fallback behavior for degraded dependencies
- Configuring circuit breaker thresholds and monitoring

## Context Gathering
Before starting, check:
- What external services are called and what are their expected failure rates and latencies?
- Is there a circuit breaker library already in use (opossum, resilience4j, Polly)?
- What fallback behavior is appropriate when a dependency is unavailable?
- What monitoring and alerting infrastructure exists for tracking circuit state?

## Core Rules

1. **Implement three states.** Closed: requests pass through, count failures. Open: requests fail immediately, return fallback. Half-open: allow one test request through; success closes circuit, failure reopens. This state machine is the foundation of the pattern.
2. **Configure thresholds per service.** Failure threshold: 50% failures in 10-second window with minimum 5 requests. Open duration: 30-60 seconds before half-open. Adjust based on service SLA and criticality because each dependency has different failure characteristics.
3. **Count the right failures.** 5xx errors and timeouts count. 4xx errors (client errors) do not because they indicate bad input, not service failure. Connection refused counts. Slow responses (over 2x p99) count as half-failures.
4. **Provide meaningful fallbacks.** Cached data, default values, degraded functionality, or a clear error message. Return 503 with Retry-After header. Never return stale data without indicating it is stale so consumers can make informed decisions.
5. **Monitor circuit state transitions.** Log and alert on state changes (closed to open, open to half-open to closed). Dashboard showing circuit state per dependency. Track fallback usage rate to understand degradation impact.
6. **Use separate circuits per downstream service.** Do not share a single circuit breaker across all external calls. A failure in the payment service should not open the circuit for the email service. Each dependency gets its own circuit with tailored thresholds.
7. **Combine with timeouts and retries.** Circuit breakers work best as part of a resilience stack: timeout (prevent slow calls), retry with backoff (handle transient errors), circuit breaker (prevent cascade). Apply in this order: retry wraps the call, circuit breaker wraps the retry.
8. **Implement bulkhead isolation.** Use separate thread pools or connection pools per dependency. A slow dependency consuming all threads should not prevent calls to healthy dependencies. Bulkheads complement circuit breakers.
9. **Test circuit breaker behavior explicitly.** Write tests that simulate failure scenarios: sustained 5xx errors should open the circuit, a single success in half-open should close it, client errors should not open it. Do not rely on production to discover misconfigured circuits.
10. **Handle the half-open state carefully.** In half-open state, send only one probe request. If multiple requests slip through during the state transition, they all hit the recovering service simultaneously. Use a mutex or single-flight pattern for the probe.

## Output Format
Circuit breaker wrapper with three-state management, configurable thresholds per dependency, fallback functions with stale-data indicators, state transition event logging and alerting, integration with retry and timeout patterns, and monitoring dashboard queries for circuit state.

## Examples

### Example 1: Payment Service Circuit Breaker
**Prompt:** "Add circuit breaker to payment processing that falls back to queued processing"
Wrap all calls to the payment service with a circuit breaker (opossum in Node.js or resilience4j in Java). Configure: failure threshold 50% over 10-second window (minimum 5 requests), open duration 60 seconds. On open circuit, queue the payment for async processing and return a 202 Accepted with a status URL. The background processor retries payments when the circuit closes. Monitor circuit state in the dashboard. Alert the on-call team when the payment circuit opens because it affects revenue.

## Advanced Techniques
- **Adaptive circuit breaking** -- Dynamically adjust thresholds based on recent traffic patterns. During traffic spikes, increase the minimum request count before opening to avoid false positives from small sample sizes.
- **Circuit breaker events for feature flags** -- When a circuit opens, automatically disable features that depend on the failing service. When it closes, re-enable them. This provides automatic graceful degradation.
- **Cascading circuit breakers** -- If service A's circuit to service B opens, service A can proactively open its own circuit to callers, propagating the backpressure signal upstream before timeouts accumulate.
- **Circuit breaker dashboard** -- Build a real-time dashboard showing all circuits, their current states, failure rates, and fallback usage rates. This becomes the first place engineers look during incidents.

## Common Mistakes
- Opening circuits on client errors (4xx), which are not service failures and cause false circuit opens when clients send bad requests
- Setting thresholds too low (one failure opens circuit) causing unnecessary fallbacks, or too high (cascade occurs before the circuit opens)
- Missing circuit breaker on any external HTTP call or database call, leaving one unprotected dependency as the cascade failure vector
- Not providing fallbacks, causing the circuit breaker to just throw errors faster instead of providing degraded functionality
- Shared circuit breakers across unrelated dependencies, causing failures in one service to affect availability of all services
` },
  { id: 'retry-logic', name: 'Retry & Backoff Strategies', category: 'backend', description: 'Implement intelligent retry logic with exponential backoff, jitter, and idempotency awareness.', tags: ['retry', 'backoff', 'resilience', 'error-handling'], downloads: 3050, badge: '', date: '2026-03-20', content: `---
name: Retry & Backoff Strategies
trigger: When implementing retry logic for network calls or transient failure handling
version: 1.0.0
---

# Retry & Backoff Strategies

## Purpose
Implement intelligent retry strategies that recover from transient failures without overwhelming failing services. Balance reliability with resource conservation. Transient failures (network blips, brief overloads, temporary unavailability) are inevitable in distributed systems, and well-configured retry logic is the difference between seamless recovery and user-facing errors.

## When to Trigger
- Adding retry logic to HTTP clients, database connections, or message queue consumers
- Configuring backoff strategies for external API integrations
- Debugging issues where retries are hammering a failing service
- Implementing idempotency for safe retries of non-GET operations

## Context Gathering
Before starting, check:
- What types of operations need retry (HTTP calls, database queries, message publishing)?
- Is the operation naturally idempotent, or does it need idempotency keys?
- What is the total time budget for the operation including retries?
- Does the target service provide Retry-After headers or rate limit information?

## Core Rules

1. **Only retry transient failures.** Retry on: 429 (rate limited), 502/503/504 (server errors), connection reset, timeout. Do NOT retry: 400 (bad request), 401 (auth), 404 (not found), 409 (conflict). These are deterministic failures that will produce the same result on retry.
2. **Use exponential backoff with jitter.** Base delay * 2^attempt + random jitter. Example: 1s, 2s, 4s, 8s, 16s. Full jitter: random(0, base * 2^attempt). This prevents thundering herd when many clients retry simultaneously after a shared failure.
3. **Set a maximum retry count and total timeout.** Max 3-5 retries. Total timeout budget: e.g., 30 seconds including all retries. If the budget is exhausted before max retries, stop and return the last error. Retrying beyond the user's patience threshold is wasteful.
4. **Respect Retry-After headers.** When receiving 429 or 503 with Retry-After, use that value instead of your backoff calculation. The server is telling you exactly when to retry, and ignoring it may result in being blocked entirely.
5. **Make retried operations idempotent.** Use idempotency keys for POST requests (Idempotency-Key header). GET, PUT, DELETE are naturally idempotent. If an operation is not idempotent and cannot be made so, do not retry it.
6. **Implement a retry budget.** Limit retries as a percentage of total requests (e.g., 20% retry budget). If 20% of requests are being retried, the service is likely down, and more retries will only add load. Trip a circuit breaker instead.
7. **Log each retry attempt.** Record the attempt number, the error that triggered the retry, the backoff delay, and whether the retry succeeded. This data is essential for understanding retry patterns and tuning configuration.
8. **Propagate the deadline through retries.** If the original request has a 10-second timeout and the first attempt takes 3 seconds, the retry has only 7 seconds left. Pass the remaining deadline to avoid retries that will timeout anyway.
9. **Differentiate between retryable and non-retryable error classes.** Create explicit error classification so that the retry logic does not need to enumerate every possible error. Default to non-retryable and whitelist specific transient error types.
10. **Test retry behavior with chaos engineering.** Inject failures, latency, and error responses in staging to verify that retry logic works correctly. Test that retries eventually succeed on transient failures and stop on permanent ones.

## Output Format
Retry wrapper or decorator with configurable strategy selection, exponential backoff with jitter calculation, error classification for retryable vs non-retryable, Retry-After header handling, idempotency key support, retry budget enforcement, and logging of each attempt.

## Examples

### Example 1: HTTP Client with Retry
**Prompt:** "Build a resilient HTTP client wrapper with smart retry for external API calls"
Create an httpClientWithRetry function that accepts a request config and retry options (maxRetries: 3, baseDelay: 1000, maxDelay: 30000, totalTimeout: 30000). On each request, check if the remaining time budget allows another attempt. On retryable errors (429, 502, 503, 504, ECONNRESET, ETIMEDOUT), wait using exponential backoff with full jitter. On 429 with Retry-After, use that delay instead. On non-retryable errors (4xx), return immediately. Log each attempt with attempt number, error, and delay. For POST requests, require an Idempotency-Key header or throw an error.

## Advanced Techniques
- **Decorrelated jitter** -- Instead of full jitter (random(0, base * 2^attempt)), use decorrelated jitter (sleep = min(cap, random(base, sleep_prev * 3))). This produces better spread and reduces correlation between clients.
- **Retry with fallback escalation** -- On each retry, escalate the fallback strategy: first retry hits the same server, second retry hits a different server, third retry returns cached data. This combines retry with multi-level fallback.
- **Retry hedging** -- For latency-sensitive operations, send a parallel "hedge" request after a timeout threshold (e.g., p99 latency) instead of waiting for the first request to fully timeout. Use whichever response returns first.
- **Per-endpoint retry configuration** -- Different endpoints have different characteristics. Configure retry policies per-endpoint: search endpoints get 1 retry (stale results are acceptable), payment endpoints get 3 retries with idempotency keys.

## Common Mistakes
- Retrying non-idempotent operations without idempotency keys, causing duplicate charges, double-sends, or duplicate record creation
- Fixed retry intervals without backoff, hammering the failing service with constant load and preventing its recovery
- Infinite retry loops or retries without maximum attempts, consuming resources indefinitely on permanently failed operations
- Not accounting for jitter, causing all clients to retry at the same time and recreating the load spike that caused the original failure
- Retrying on authentication errors (401) which will never succeed without new credentials, wasting time and requests
` },
  { id: 'idempotency', name: 'Idempotent API Design', category: 'backend', description: 'Design APIs that safely handle duplicate requests using idempotency keys, unique constraints, and conditional operations.', tags: ['idempotency', 'reliability', 'api-design', 'duplicate-prevention'], downloads: 2680, badge: 'new', date: '2026-04-02', content: `---
name: Idempotent API Design
trigger: When designing idempotent APIs or handling duplicate request prevention
version: 1.0.0
---

# Idempotent API Design

## Purpose
Design APIs that produce the same result regardless of how many times a request is made. This is critical for payment processing, order creation, and any operation where duplicates cause harm. Network failures, client retries, and webhook redeliveries make duplicate requests inevitable in distributed systems, and idempotency is the only reliable defense against double-processing.

## When to Trigger
- Designing API endpoints that create or modify resources (POST, PATCH)
- Implementing payment processing or financial transaction APIs
- Adding retry safety to webhook processing or job execution
- Debugging duplicate creation issues in production

## Context Gathering
Before starting, check:
- What operations are non-idempotent and could cause harm if duplicated (charges, emails, record creation)?
- Is there an existing idempotency key storage (Redis, database table)?
- What is the client's retry behavior and how quickly do retries arrive?
- Are there natural business keys that can serve as deduplication keys?

## Core Rules

1. **Require idempotency keys for non-idempotent endpoints.** Clients send an Idempotency-Key header (UUID) with POST/PATCH requests. Store the key with the response. On duplicate key, return the stored response. This makes retries safe by design.
2. **Use database constraints as the safety net.** Unique indexes on business keys (order_reference, payment_external_id) prevent duplicates even if the idempotency key system fails. Catch constraint violations and return the existing record.
3. **Lock on the idempotency key.** When processing a request with a key for the first time, acquire a lock (Redis SETNX or DB row lock). If another request with the same key arrives, wait or return 409. This prevents race conditions between concurrent duplicate requests.
4. **Store idempotency records with TTL.** Keep key-to-response mappings for 24-48 hours. After that, the same key can be reused. Store the status code and full response body so duplicates receive the exact same response.
5. **GET, PUT, and DELETE are naturally idempotent.** GET never modifies state. PUT replaces the entire resource (same input equals same result). DELETE of non-existent resource returns 404 or 204. These do not need idempotency keys.
6. **Return the same response code for duplicates.** If the original request returned 201 Created, the duplicate should also return 201 Created with the same body. Do not return 200 or 409 for duplicates because the client should not need to handle duplicates differently from originals.
7. **Validate request body matches the stored key.** If the same idempotency key is sent with a different request body, return 422 Unprocessable Entity. This detects client bugs where the same key is accidentally reused for different operations.
8. **Handle in-progress requests.** If a request is currently being processed when a duplicate arrives, return 409 Conflict with a Retry-After header rather than processing both. This prevents the race condition window between lock acquisition and response storage.
9. **Design business operations to be naturally idempotent where possible.** Use upserts instead of inserts. Use conditional updates (UPDATE WHERE version = X). Use unique constraints on natural keys. When operations are naturally idempotent, the idempotency key system is a safety net rather than the primary mechanism.
10. **Extend idempotency to asynchronous operations.** If a POST creates a background job, the idempotency key should prevent duplicate job creation. Store the job ID with the idempotency record and return it on duplicate requests.

## Output Format
Idempotency middleware that accepts keys from headers, acquires locks for first-time processing, stores response data with TTL, returns cached responses for duplicates with matching status codes, validates request body consistency, handles concurrent requests safely, and includes a cleanup job for expired records.

## Examples

### Example 1: Idempotent Order Creation
**Prompt:** "Make the order creation endpoint idempotent to prevent duplicate orders from retries"
Add idempotency middleware to POST /orders. On each request, extract the Idempotency-Key header (return 400 if missing). Check Redis for an existing record with that key. If found and completed, return the stored response (201 with order data). If found and in-progress, return 409 with Retry-After: 2. If not found, set a lock in Redis (SETNX with 60s TTL), process the order creation, store the response (status code + body + headers) in Redis with 48-hour TTL, release the lock, and return the response. If processing fails, delete the idempotency record so the client can retry.

## Advanced Techniques
- **Idempotency with database transactions** -- Store the idempotency record in the same database transaction as the business operation. This ensures atomicity: if the transaction commits, the idempotency record exists. If it rolls back, the record does not.
- **Client-side idempotency key generation** -- Provide an SDK or documentation that generates deterministic idempotency keys from request parameters (hash of user_id + action + timestamp bucket). This ensures the same logical operation always uses the same key.
- **Idempotency for event-driven systems** -- Use message deduplication IDs in SQS, Kafka message keys, or database unique constraints to prevent duplicate event processing without a separate idempotency key store.
- **Distributed idempotency with CRDTs** -- For globally distributed systems, use CRDT-based data structures that converge regardless of operation order, making duplicate operations inherently safe without centralized coordination.

## Common Mistakes
- Relying solely on client-generated IDs without server-side deduplication, trusting clients to generate unique IDs correctly every time
- Missing the race condition between duplicate concurrent requests that arrive milliseconds apart before the first request completes
- Idempotency keys that never expire, causing the storage to grow unbounded and eventually consuming all available memory or disk
- Deleting the idempotency record on failure, which is correct, but not handling the case where the operation succeeded but the response was lost (check for side effects before retrying)
- Returning different status codes for duplicates versus originals, forcing clients to implement special handling for retry responses
` },
  { id: 'cors-config', name: 'CORS Configuration', category: 'backend', description: 'Configure CORS correctly for security with proper origins, methods, headers, and credential handling.', tags: ['cors', 'security', 'browser', 'http-headers'], downloads: 4150, badge: '', date: '2026-02-05', content: `---
name: CORS Configuration
trigger: When configuring CORS headers or debugging cross-origin request issues
version: 1.0.0
---

# CORS Configuration

## Purpose
Configure Cross-Origin Resource Sharing correctly to allow legitimate cross-origin requests while maintaining security. Understand preflight requests and credential handling. CORS is one of the most misunderstood web security mechanisms, and misconfiguration either blocks legitimate frontend requests entirely or opens the API to cross-origin attacks.

## When to Trigger
- Configuring CORS for a new API consumed by a frontend on a different domain
- Debugging blocked cross-origin requests or preflight failures
- Securing CORS for an API that handles credentials (cookies, Authorization headers)
- Setting up different CORS policies for public vs admin endpoints

## Context Gathering
Before starting, check:
- What frontend origins need access (exact URLs including port)?
- Does the API use credentials (cookies, Authorization headers) in cross-origin requests?
- What HTTP methods and custom headers does the API use?
- Are there different CORS requirements for different route groups (public vs admin)?

## Core Rules

1. **Never use Access-Control-Allow-Origin: * with credentials.** If you need cookies or Authorization headers cross-origin, you must specify exact origins. Use a whitelist of allowed origins and dynamically set the header based on the request's Origin.
2. **Handle preflight requests.** Browsers send OPTIONS requests for non-simple requests (custom headers, PUT/DELETE methods). Respond to OPTIONS with correct CORS headers and 204 No Content. Cache preflight with Access-Control-Max-Age (86400 = 24 hours) to reduce preflight overhead.
3. **Restrict allowed methods and headers.** Only allow methods your API actually uses (GET, POST, PUT, DELETE). Only allow headers your API expects (Authorization, Content-Type). Do not wildcard these because overly permissive CORS weakens the same-origin policy.
4. **Expose response headers explicitly.** Browsers only expose simple response headers by default. To access X-Total-Count or X-RateLimit-Remaining in JavaScript, list them in Access-Control-Expose-Headers.
5. **Configure per route when possible.** Public APIs may allow broad origins. Admin APIs should restrict to your admin domain only. Use route-level or router-level CORS config, not just global, because different endpoints have different security requirements.
6. **Validate the Origin header server-side.** When dynamically setting Allow-Origin from the request, check it against an explicit whitelist. Never reflect the Origin header back without validation because this effectively disables CORS protection entirely.
7. **Include Vary: Origin in responses.** When the Access-Control-Allow-Origin header varies by request origin, include Vary: Origin to prevent CDN or proxy caches from serving a response with the wrong origin header to a different requester.
8. **Handle CORS for error responses.** CORS headers must be present on error responses (400, 401, 500) as well as success responses. Without CORS headers on errors, the browser hides the error details from JavaScript, making debugging impossible.
9. **Test CORS configuration from the actual frontend.** Use browser dev tools or curl with Origin headers to verify CORS works. CORS issues only manifest in browsers, so testing with Postman or curl without Origin headers misses problems.
10. **Document CORS requirements for API consumers.** Include CORS information in API documentation, especially which origins are allowed, whether credentials are supported, and what headers are exposed.

## Output Format
CORS middleware configuration with origin whitelist validation, method and header restrictions, preflight handling with caching, credential support configuration, Vary header inclusion, per-route CORS policies for different security levels, and error response CORS header inclusion.

## Examples

### Example 1: SPA with API CORS Configuration
**Prompt:** "Configure CORS for a React SPA at app.example.com calling an API at api.example.com"
Configure CORS middleware with allowed origins: ['https://app.example.com', 'http://localhost:3000'] (dev). Enable credentials: true for JWT cookies. Allow methods: GET, POST, PUT, PATCH, DELETE. Allow headers: Content-Type, Authorization, X-Request-ID. Expose headers: X-Total-Count, X-RateLimit-Remaining, X-RateLimit-Reset. Set Max-Age to 86400 (24 hours). Add Vary: Origin to all responses. Ensure OPTIONS preflight returns 204 with all CORS headers. Apply strict CORS (admin domain only) to /admin/* routes.

## Advanced Techniques
- **CORS with CDN caching** -- Configure CDN cache keys to include the Origin header. Without this, the CDN caches a response with one origin's CORS headers and serves it to requests from a different origin, breaking CORS.
- **Private network access** -- Chrome's Private Network Access (PNA) adds additional preflight checks for requests to private IPs. If your frontend accesses a local API, handle Access-Control-Request-Private-Network: true in preflight responses.
- **CORS for WebSocket upgrades** -- WebSocket connections do not use CORS (there is no preflight). Validate the Origin header manually in the WebSocket upgrade handler to prevent cross-origin WebSocket connections.
- **Dynamic origin registration** -- For multi-tenant SaaS where each tenant has a custom domain, store allowed origins in the database and check dynamically. Cache the allowed origins list to avoid database queries on every request.

## Common Mistakes
- Using Allow-Origin: * in production with credential-based APIs, effectively disabling CORS security and allowing any website to make authenticated requests
- Missing OPTIONS handler for preflight requests, causing all non-simple cross-origin requests to fail silently in the browser
- Reflecting the Origin header without validation, which is functionally equivalent to Allow-Origin: * but appears more secure
- Not including CORS headers on error responses, causing the browser to hide error details and making debugging extremely difficult
- Forgetting to include Vary: Origin, causing CDN caches to serve incorrect CORS headers to different origins
` },
  { id: 'multitenancy', name: 'Multi-Tenant Architecture', category: 'backend', description: 'Design multi-tenant systems with proper data isolation, tenant resolution, and per-tenant customization.', tags: ['multitenancy', 'saas', 'data-isolation', 'architecture'], downloads: 3540, badge: '', date: '2026-02-15', content: `---
name: Multi-Tenant Architecture
trigger: When designing multi-tenant SaaS applications or tenant isolation strategies
version: 1.0.0
---

# Multi-Tenant Architecture

## Purpose
Design multi-tenant systems that properly isolate tenant data while sharing infrastructure efficiently. Choose the right tenancy model based on isolation requirements, cost, and complexity. Multi-tenancy is the foundation of SaaS economics, enabling one deployment to serve thousands of customers, but a single missing tenant_id filter becomes a data breach affecting all tenants.

## When to Trigger
- Designing a SaaS application that serves multiple customers from shared infrastructure
- Adding tenant isolation to an existing single-tenant application
- Implementing per-tenant configuration, branding, or resource limits
- Auditing tenant data isolation for security compliance

## Context Gathering
Before starting, check:
- What isolation level is required (regulatory requirements, customer contracts)?
- What is the expected number of tenants and data volume per tenant?
- How will tenants be identified (subdomain, custom domain, path prefix, JWT claim)?
- Are there "noisy neighbor" concerns where one tenant's usage could affect others?

## Core Rules

1. **Choose the right isolation model.** Shared database + shared schema (column tenant_id): cheapest, hardest to isolate. Shared database + separate schemas: good isolation, moderate cost. Separate databases: strongest isolation, highest cost. Start with shared schema for most SaaS and upgrade as needed.
2. **Enforce tenant isolation at every layer.** Add tenant_id to every database query via middleware or ORM scope. Never trust client-supplied tenant_id. Resolve from authentication token. Use row-level security in PostgreSQL for defense-in-depth.
3. **Resolve tenant early in the request.** Determine tenant from subdomain (acme.app.com), custom domain, path prefix, or JWT claim. Set tenant context in middleware before any data access. All subsequent queries must be scoped automatically.
4. **Support per-tenant configuration.** Feature flags, branding, rate limits, and storage quotas per tenant. Store in a tenant config table. Cache aggressively with tenant-scoped cache keys to avoid config lookups on every request.
5. **Plan for tenant data export and deletion.** GDPR and data portability require exporting all tenant data. Shared schema: SELECT WHERE tenant_id = X. Design schema so all tenant data is identifiable and deletable without affecting other tenants.
6. **Implement per-tenant resource limits.** Set rate limits, storage quotas, and concurrent user limits per tenant. This prevents one large tenant from consuming all resources and degrading performance for others (noisy neighbor problem).
7. **Use tenant-scoped cache keys everywhere.** Every cache key must include the tenant identifier: tenant:{id}:users:list. Without tenant scoping, one tenant's cached data can be served to another tenant, causing data leaks.
8. **Audit tenant isolation in tests.** Write integration tests that create data for tenant A and verify it is invisible to tenant B. Run these tests in CI for every query pattern in the application.
9. **Support tenant onboarding and offboarding automation.** Automate tenant provisioning (create config, initialize data, set up subdomain/domain). Automate offboarding (export data, delete data, remove config). Manual processes do not scale beyond dozens of tenants.
10. **Monitor per-tenant performance and usage.** Track request volume, error rate, storage usage, and response latency per tenant. This enables billing, capacity planning, and early detection of abuse or anomalies.

## Output Format
Tenant resolution middleware that extracts tenant from request context, database query scoping via ORM middleware or PostgreSQL RLS, tenant configuration service with caching, per-tenant resource limit enforcement, tenant-scoped cache key generation, and integration tests verifying tenant data isolation.

## Examples

### Example 1: SaaS Platform with Subdomain Tenancy
**Prompt:** "Implement multi-tenancy for a SaaS platform using subdomains and shared schema"
Add tenant resolution middleware that extracts the subdomain from the Host header (acme.app.com -> tenant: acme). Look up the tenant record in the database (cached in Redis for 5 minutes). Set tenant context using AsyncLocalStorage. Create a Prisma middleware extension that automatically adds WHERE tenant_id = ? to every query and INSERT tenant_id to every create. Enable PostgreSQL RLS as defense-in-depth: CREATE POLICY tenant_isolation ON users USING (tenant_id = current_setting('app.current_tenant')). Set the session variable on each request. Test with two tenants, verifying complete data isolation.

## Advanced Techniques
- **Tenant-aware database migration** -- For separate schema tenancy, iterate over all tenant schemas when running migrations. Use a migration runner that applies changes to each schema and tracks progress per tenant.
- **Custom domain support** -- Allow tenants to bring their own domains by mapping custom domains to tenant IDs in a lookup table. Handle SSL certificate provisioning with Let's Encrypt and automatic renewal.
- **Tenant impersonation for support** -- Allow support staff to view the application as a specific tenant. Implement with a special "impersonate" permission that sets the tenant context while logging all actions for audit.
- **Sharding by tenant** -- For very large deployments, shard tenants across database clusters. Use a routing table to direct each tenant's queries to the correct shard. This enables horizontal scaling beyond single-database limits.

## Common Mistakes
- Queries without tenant scoping, which is a critical data leak vulnerability that exposes one tenant's data to another
- Shared caches without tenant-scoped keys, causing cache poisoning where tenant A sees tenant B's cached data
- A single large tenant affecting performance for all others because per-tenant resource limits were not implemented
- Trusting client-supplied tenant ID instead of deriving it from the authenticated user's token, enabling tenant impersonation attacks
- Not testing tenant isolation explicitly, relying on code review alone to catch missing WHERE clauses
` },
  { id: 'serverless-functions', name: 'Serverless Function Design', category: 'backend', description: 'Design serverless functions for AWS Lambda, Vercel, or Cloudflare Workers with proper cold start optimization.', tags: ['serverless', 'lambda', 'cloud-functions', 'faas'], downloads: 4680, badge: '', date: '2026-01-20', content: `---
name: Serverless Function Design
trigger: When building serverless functions or Lambda handlers
version: 1.0.0
---

# Serverless Function Design

## Purpose
Design serverless functions that are fast, cost-effective, and reliable. Optimize for cold starts, manage state externally, and handle concurrency correctly. Serverless eliminates server management overhead and scales to zero when idle, but requires a different design mindset around statelessness, cold starts, and execution duration that differs fundamentally from traditional server architectures.

## When to Trigger
- Building new functionality on AWS Lambda, Google Cloud Functions, or Azure Functions
- Optimizing cold start latency or execution cost of existing serverless functions
- Migrating traditional server-based APIs to serverless
- Designing event-driven architectures with serverless compute

## Context Gathering
Before starting, check:
- What serverless platform is in use (AWS Lambda, Google Cloud Functions, Vercel, Cloudflare Workers)?
- What triggers the function (HTTP/API Gateway, SQS, S3 events, cron schedule)?
- What are the latency requirements (can cold starts be tolerated)?
- What external services does the function need (database, cache, APIs)?

## Core Rules

1. **Minimize cold start impact.** Keep deployment packages small (exclude dev dependencies, use tree shaking). Initialize DB connections outside the handler to reuse across invocations. Choose runtime carefully because Node.js and Python start faster than Java and C#.
2. **Design for statelessness.** No local file system state (ephemeral). No in-memory state between invocations (not guaranteed). Use external state: DynamoDB, Redis, S3. Each invocation must be independent because the execution environment may be new.
3. **Set appropriate timeouts and memory.** Lambda CPU scales with memory. 1769MB gets one full vCPU. Set timeout to 2-3x expected duration. Monitor actual usage and right-size because more memory can be cheaper if it reduces duration.
4. **Handle concurrency limits.** Set reserved concurrency to prevent a function from consuming all account capacity. Use provisioned concurrency for latency-sensitive functions to eliminate cold starts at a predictable cost.
5. **Structure for testability.** Separate handler (event parsing) from business logic. Handler adapts the event shape and calls pure business functions. Business functions are testable without Lambda context, enabling fast unit tests.
6. **Use Lambda layers for shared dependencies.** Package common libraries and utilities as Lambda layers shared across functions. This reduces individual package sizes, speeds up deployment, and ensures consistency across functions.
7. **Handle partial failures in batch processing.** When processing SQS batches, report individual item failures using batchItemFailures. Only failed items are retried rather than the entire batch, preventing successful items from being reprocessed.
8. **Use environment variables for configuration.** Store configuration in environment variables, not hardcoded values. Use AWS SSM Parameter Store or Secrets Manager for sensitive values loaded at cold start and cached.
9. **Implement idempotent handlers.** Lambda may invoke your function more than once for the same event (at-least-once delivery). Design handlers to be idempotent using deduplication IDs stored in DynamoDB or Redis.
10. **Monitor with CloudWatch Insights and X-Ray.** Enable X-Ray tracing for distributed trace visibility. Use CloudWatch Insights to query across function logs. Track cold start frequency, duration percentiles, and error rates.

## Output Format
Lambda handler with event parsing and business logic separation, external state management using DynamoDB or Redis, deployment configuration (SAM, Serverless Framework, or CDK), environment variable configuration, concurrency settings, and monitoring dashboard setup.

## Examples

### Example 1: API Gateway + Lambda CRUD API
**Prompt:** "Build a serverless REST API for product management with DynamoDB"
Create separate Lambda functions for each CRUD operation (createProduct, getProduct, listProducts, updateProduct, deleteProduct). Each handler parses the API Gateway event, validates input with Zod, calls a business logic module, and returns a formatted API Gateway response. DynamoDB client is initialized outside the handler for connection reuse. Use middy middleware for input parsing, error handling, and response formatting. Deploy with AWS SAM template defining the API Gateway, Lambda functions, DynamoDB table, and IAM roles. Set memory to 256MB and timeout to 10 seconds.

## Advanced Techniques
- **Lambda power tuning** -- Use the aws-lambda-power-tuning tool to find the optimal memory configuration. It tests your function at different memory sizes and recommends the setting that minimizes cost or latency.
- **Provisioned concurrency with auto-scaling** -- Configure provisioned concurrency that scales based on utilization. This eliminates cold starts during traffic ramps while scaling down during quiet periods to control cost.
- **Lambda function URLs** -- Use Lambda function URLs instead of API Gateway for simple HTTP triggers. This eliminates API Gateway costs and latency for internal or simple APIs.
- **Step Functions for orchestration** -- Use AWS Step Functions to orchestrate multi-step serverless workflows with error handling, retries, and parallel execution, rather than chaining Lambda invocations directly.

## Common Mistakes
- Storing state in global variables expecting persistence across invocations, when the execution context may be recycled at any time
- Large deployment packages with unused dependencies, increasing cold start time from 100ms to several seconds
- Synchronous operations that waste Lambda execution time when you are billed per millisecond, such as polling instead of event-driven patterns
- Not setting reserved concurrency, allowing a single runaway function to consume the entire account's concurrency limit
- Initializing database connections inside the handler instead of at module scope, creating a new connection on every invocation
` },
  { id: 'edge-functions', name: 'Edge Function Development', category: 'backend', description: 'Build edge functions for Cloudflare Workers, Vercel Edge, or Deno Deploy with V8 isolate constraints.', tags: ['edge', 'cloudflare-workers', 'v8-isolates', 'cdn'], downloads: 2150, badge: 'new', date: '2026-04-10', content: `---
name: Edge Function Development
trigger: When building edge functions for Cloudflare Workers, Vercel Edge, or Deno Deploy
version: 1.0.0
---

# Edge Function Development

## Purpose
Build globally distributed edge functions that run close to users for minimal latency. Work within V8 isolate constraints for ultra-fast cold starts and efficient resource usage. Edge functions execute in 300+ locations worldwide with sub-5ms cold starts, making them ideal for latency-sensitive logic that needs to run before or alongside traditional backend services.

## When to Trigger
- Building low-latency middleware for authentication, personalization, or A/B testing
- Implementing geo-routing, URL rewriting, or header manipulation at the edge
- Adding API response caching or transformation at the CDN layer
- Evaluating whether a feature should run at the edge vs origin

## Context Gathering
Before starting, check:
- What edge platform is in use (Cloudflare Workers, Vercel Edge, Deno Deploy, Fastly Compute)?
- What are the CPU time and memory limits for the target platform?
- What data stores are available at the edge (KV, Durable Objects, D1, Edge Config)?
- Does the function need to call origin services, and if so, how should that latency be managed?

## Core Rules

1. **Understand the runtime constraints.** No Node.js APIs (no fs, no process, no Buffer in some runtimes). Use Web APIs: fetch, Request, Response, TextEncoder, crypto.subtle. Max execution time is typically 10-50ms for free tiers.
2. **Use edge-compatible data stores.** KV stores (Cloudflare KV, Vercel KV) for read-heavy key-value data. Durable Objects or D1 for consistency. Do not call distant databases from edge because it defeats the purpose of edge execution.
3. **Optimize for cold start.** V8 isolates start in approximately 5ms (vs 100ms+ for Lambda). Keep code small. Avoid heavy initialization. Use the platform's module caching. Edge functions are ideal for low-latency requirements that cannot tolerate cold starts.
4. **Handle geolocation natively.** Request headers contain user location (cf-ipcountry, x-vercel-ip-country). Use for geo-routing, content localization, and compliance requirements like serving data from the correct region.
5. **Use for the right workloads.** Auth token validation, A/B testing, URL rewriting, header manipulation, personalization, and API response caching. Not for CPU-heavy computation or long-running tasks that exceed execution time limits.
6. **Cache aggressively at the edge.** Use the Cache API or platform-specific caching (caches.default in Cloudflare) to cache responses. Edge cache hits serve in under 1ms without touching origin. Set appropriate Cache-Control headers for dynamic content.
7. **Handle errors with fallback to origin.** If the edge function fails, fall through to the origin server rather than returning an error. This ensures edge functions enhance availability rather than becoming a new failure point.
8. **Minimize external fetch calls.** Each fetch from the edge adds latency. Batch requests when possible. Cache external responses in KV or edge cache. Every round-trip to origin adds the latency that edge execution is supposed to eliminate.
9. **Use streaming responses.** Edge functions support streaming via ReadableStream. For large responses or SSE, stream data to the client as it becomes available rather than buffering the entire response before sending.
10. **Test locally with platform emulators.** Use wrangler dev (Cloudflare), vercel dev (Vercel), or Deno's built-in server for local testing. Edge runtimes differ from Node.js, so node tests do not catch runtime compatibility issues.

## Output Format
Edge function with Web API request/response handling, KV or cache integration for data access, geolocation-based routing logic, error handling with origin fallback, streaming support, and platform-specific deployment configuration.

## Examples

### Example 1: Edge Authentication and Personalization
**Prompt:** "Build an edge function that validates JWT tokens and personalizes API responses by region"
Create a Cloudflare Worker that intercepts all API requests. Extract the JWT from the Authorization header. Validate the signature using crypto.subtle.verify (Web Crypto API). On invalid token, return 401 immediately from the edge (saving origin a request). On valid token, extract user claims and add X-User-ID and X-User-Tier headers. Use cf-ipcountry to add X-User-Region. Check Cloudflare KV for a cached response keyed by path + region + tier. On cache hit, return immediately. On miss, fetch from origin, cache the response in KV with 5-minute TTL, and return.

## Advanced Techniques
- **Edge-side includes (ESI) with streaming** -- Compose pages from cached fragments at the edge. Cache the shell HTML and individual component HTML separately, streaming them together using TransformStream. This enables per-component cache TTLs.
- **Durable Objects for edge state** -- Use Cloudflare Durable Objects for consistent, low-latency state at the edge. Each Durable Object instance handles coordination (rate limiting, session management, real-time counters) without origin calls.
- **Feature flags at the edge** -- Evaluate feature flags at the edge using Edge Config (Vercel) or KV (Cloudflare). Route users to different backends or modify responses without origin involvement, enabling instant flag changes.
- **Bot detection at the edge** -- Analyze request patterns (headers, TLS fingerprint, IP reputation) at the edge to block bots before they reach origin. This protects origin from scraping and DDoS while adding negligible latency for legitimate users.

## Common Mistakes
- Calling origin servers for every request, adding round-trip latency that negates the benefit of edge execution
- Heavy computation that exceeds CPU time limits, causing the function to be terminated mid-execution
- Importing large libraries not designed for edge runtimes, inflating bundle size and causing startup failures due to missing Node.js APIs
- Not caching at the edge, treating the edge function as just another proxy layer without leveraging its distributed caching capability
- Using Node.js-specific APIs (Buffer, process, fs) that do not exist in V8 isolate runtimes, causing runtime errors
` },
  { id: 'batch-processing', name: 'Batch Processing Design', category: 'backend', description: 'Design reliable batch processing systems for large data operations with checkpointing and error recovery.', tags: ['batch', 'etl', 'data-processing', 'scheduling'], downloads: 2890, badge: '', date: '2026-03-08', content: `---
name: Batch Processing Design
trigger: When designing batch processing jobs or bulk data operations
version: 1.0.0
---

# Batch Processing Design

## Purpose
Design reliable batch processing systems that handle large volumes of data with proper checkpointing, error handling, and monitoring. Process millions of records without failures losing progress. Batch jobs are the workhorses of data processing, handling everything from nightly report generation to data migration, and their reliability determines whether teams trust automated data operations.

## When to Trigger
- Building a batch job to process large datasets (thousands to millions of records)
- Designing data migration, backfill, or ETL pipelines
- Adding checkpointing and recovery to an existing batch job
- Setting up monitoring for long-running batch processes

## Context Gathering
Before starting, check:
- How many records need processing and what is the expected processing time?
- What is the source (database, files, API) and destination (database, files, external system)?
- Is the batch job triggered on a schedule, manually, or by an event?
- What happens if the batch job fails midway (can it resume or must it restart)?

## Core Rules

1. **Checkpoint progress regularly.** Save progress every N records or every M minutes. On restart, resume from the last checkpoint. Store checkpoint in database or external state, not in memory, because process crashes lose in-memory state.
2. **Process in bounded chunks.** Fetch records in pages (LIMIT/OFFSET or cursor-based). Process one chunk at a time. This bounds memory usage and allows progress tracking. Cursor-based pagination is faster for large datasets because OFFSET becomes slow at high values.
3. **Handle errors per record, not per batch.** Log failed records to a dead letter table with error details. Continue processing remaining records. Provide a mechanism to retry failed records separately so one bad record does not prevent processing millions of good ones.
4. **Set up monitoring and alerting.** Track: records processed, records failed, processing rate (records/sec), estimated completion time. Alert if processing rate drops below threshold or error rate exceeds 1%.
5. **Make batch jobs idempotent.** Running the same batch twice should not corrupt data. Use upserts, check processed flags, or use timestamps to determine which records need processing. Idempotency is essential because batch jobs are frequently restarted.
6. **Throttle writes to protect the database.** Insert a small delay between chunks to prevent the batch job from overwhelming the database with sustained high write throughput. This protects online traffic from latency spikes caused by batch processing.
7. **Use cursors or keyset pagination, not OFFSET.** For large datasets, OFFSET-based pagination becomes exponentially slower as you paginate deeper. Use WHERE id > last_processed_id ORDER BY id LIMIT chunk_size for consistent performance.
8. **Run during off-peak hours.** Schedule resource-intensive batch jobs during low-traffic periods. If the batch must run during peak hours, implement aggressive throttling and monitoring to detect impact on user-facing traffic.
9. **Implement graceful cancellation.** Support stopping a batch job cleanly at the next checkpoint boundary. This enables operators to cancel a problematic batch without losing progress or leaving data in an inconsistent state.
10. **Emit metrics for capacity planning.** Record total processing time, average time per record, and resource utilization (CPU, memory, DB connections). Use this data to estimate processing time for future batches and plan scaling.

## Output Format
Batch processor with cursor-based chunked fetching, checkpoint management in database, per-record error handling with dead letter table, progress monitoring with records processed and estimated completion, throttling between chunks, graceful cancellation support, and scheduling configuration.

## Examples

### Example 1: User Data Backfill Migration
**Prompt:** "Build a batch job to backfill a new calculated field for 5 million user records"
Create a batch processor that fetches users in chunks of 1000 using keyset pagination (WHERE id > :lastId ORDER BY id LIMIT 1000). For each chunk, calculate the new field value and update records using a bulk UPDATE. Save the last processed ID as a checkpoint in a batch_jobs table every chunk. Log failed records to batch_failures with user_id, error message, and timestamp. Add a 100ms delay between chunks to throttle database load. Track records processed, failed, and remaining via structured logs. Emit estimated completion time based on rolling average processing rate. Support graceful cancellation via a shutdown flag checked between chunks.

## Advanced Techniques
- **Parallel chunk processing** -- Process multiple chunks concurrently using a worker pool. Each worker claims a chunk range (using distributed locks) and processes independently. This multiplies throughput while maintaining checkpoint safety.
- **Two-phase batch processing** -- Phase 1: validate all records and generate a work plan. Phase 2: execute the plan. This catches validation errors before any data is modified, enabling clean abort before commit.
- **Incremental batch processing** -- Track a high-water mark (last processed timestamp or ID). On each run, process only records newer than the high-water mark. This converts full-table scans into incremental updates.
- **Dry-run mode** -- Support a dry-run flag that processes all records, logs what would change, but commits nothing. This enables validation of batch logic against production data before making changes.

## Common Mistakes
- Loading the entire dataset into memory before processing, causing out-of-memory crashes on large datasets
- One error aborting the entire batch, wasting hours of progress because a single malformed record was encountered
- Running without progress monitoring, resulting in silent failures that go unnoticed for hours until someone checks manually
- Using OFFSET-based pagination for large datasets, where OFFSET 5000000 causes the database to scan and skip 5 million rows
- Not throttling write throughput, causing the batch job to saturate database IOPS and spike latency for all online users
` },
  { id: 'data-export-import', name: 'Data Export & Import Service', category: 'backend', description: 'Build robust data export/import systems with streaming, format handling, and validation for large datasets.', tags: ['export', 'import', 'csv', 'data-migration'], downloads: 2340, badge: '', date: '2026-03-30', content: `---
name: Data Export & Import Service
trigger: When building data export or import functionality for users
version: 1.0.0
---

# Data Export & Import Service

## Purpose
Build data export and import systems that handle large datasets reliably. Support common formats, validate imports thoroughly, and provide clear progress feedback. Data import and export are critical features for enterprise customers who need to migrate data, integrate with other systems, or comply with data portability regulations.

## When to Trigger
- Building data export functionality for users or admin bulk operations
- Implementing CSV/XLSX/JSON file import with validation
- Adding bulk data migration tools for customer onboarding
- Supporting GDPR data portability requirements

## Context Gathering
Before starting, check:
- What data volumes are expected (thousands, millions of rows)?
- What file formats are needed (CSV, XLSX, JSON, JSONL)?
- Where will generated files be stored (S3, local storage, temporary)?
- What validation rules apply to imported data?

## Core Rules

1. **Stream exports, never buffer.** For large datasets, stream rows directly to a file or cloud storage. Use Node.js streams, Python generators, or chunked DB queries. Never load millions of rows into memory to build a CSV because it causes out-of-memory crashes.
2. **Generate exports asynchronously.** Start export job, return a job ID, poll for completion or send notification. Provide a signed download URL when ready. Set URL expiry (1-24 hours) to prevent indefinite access to exported data.
3. **Validate imports in two passes.** First pass: validate every row, collect all errors. Return error report without importing anything. Second pass: import validated data in a transaction. Users fix errors before import commits, preventing partial data corruption.
4. **Support common formats.** CSV (with proper escaping, BOM for Excel), JSON/JSONL (one object per line for streaming), and XLSX for business users. Auto-detect delimiter and encoding to reduce user friction.
5. **Handle large imports with progress.** Process imports in background jobs. Show progress: X of Y rows processed, N errors. Allow cancellation. Use database transactions with savepoints for partial rollback.
6. **Include column mapping for imports.** Allow users to map file columns to system fields (e.g., "Full Name" maps to "name"). Provide auto-mapping suggestions based on header similarity. This handles files from different sources with different column names.
7. **Generate downloadable error reports.** For import validation errors, generate a file that includes the original row data plus error messages per row. Users can fix the file and re-upload rather than hunting for errors in a UI.
8. **Limit export scope for security.** Ensure exports respect the user's authorization level. An export should only include data the user has permission to view. Apply the same query scoping as list endpoints.
9. **Handle character encoding correctly.** Detect file encoding on import (UTF-8, UTF-16, ISO-8859-1). Export UTF-8 with BOM for Excel compatibility. Incorrect encoding causes garbled text in international characters.
10. **Archive and audit exports.** Log every export with user ID, data scope, timestamp, and row count. For compliance-sensitive data, store export audit records for the required retention period.

## Output Format
Export/import service with streaming file generation for CSV/XLSX/JSON, async job processing with progress tracking, two-pass validation pipeline with downloadable error reports, column mapping for flexible imports, signed download URL generation with expiry, and export audit logging.

## Examples

### Example 1: Customer Data Export with Filtering
**Prompt:** "Build a data export feature that lets admins export filtered customer records as CSV"
Create a POST /exports endpoint that accepts filter criteria (date range, status, tags) and format (csv, xlsx, jsonl). Validate the user has export permissions. Enqueue an ExportJob with the filter criteria and user ID. The job streams filtered customer records from the database in chunks of 5000, writing each row to a CSV file on S3 using a streaming writer. Include UTF-8 BOM for Excel. On completion, generate a signed S3 URL with 4-hour expiry. Notify the user via email and in-app notification. Log the export with user ID, filter criteria, row count, and file size.

## Advanced Techniques
- **Template-based exports** -- Allow users to save export templates (selected columns, filters, format). Users can re-run saved exports on demand or on a schedule, enabling recurring report generation.
- **Incremental exports with change tracking** -- Track changes since the last export using timestamps or change data capture. Export only new or modified records, reducing export time and file size for regular data syncs.
- **Resume failed imports** -- Assign each imported row a sequence number. On failure, record the last successful sequence. Allow resuming from that point instead of restarting the entire import.
- **Export preview** -- Before generating the full export, show the first 10 rows as a preview. This lets users verify their filters and column selection are correct before waiting for a large export.

## Common Mistakes
- Synchronous export of large datasets in request handlers, causing request timeouts and memory exhaustion
- Importing without validation, inserting corrupt or invalid data into the database that is harder to fix after the fact
- CSV generation without proper quoting, causing fields containing commas or newlines to break the file structure
- Not handling character encoding, resulting in garbled international characters that require re-export after fixing
- Exports that include data the user should not have access to, creating a data leak through the export feature
` },
  { id: 'search-indexing', name: 'Search Index Management', category: 'backend', description: 'Design search indexing pipelines with Elasticsearch or Meilisearch for fast, relevant search experiences.', tags: ['search', 'elasticsearch', 'indexing', 'meilisearch'], downloads: 3710, badge: '', date: '2026-02-08', content: `---
name: Search Index Management
trigger: When implementing search functionality or managing search indexes
version: 1.0.0
---

# Search Index Management

## Purpose
Design search indexing pipelines that keep search indexes synchronized with your primary database. Build fast, relevant search experiences with proper ranking and filtering. Search is one of the most important features in any data-rich application, and the quality of search results directly impacts user engagement and conversion.

## When to Trigger
- Adding search functionality to an application for the first time
- Setting up Elasticsearch, Meilisearch, or Typesense indexing pipelines
- Optimizing search relevance and ranking for better user experience
- Troubleshooting stale search results or index synchronization issues

## Context Gathering
Before starting, check:
- What is the data volume (documents) and expected query volume (queries per second)?
- What search features are needed (full-text, filtering, faceting, autocomplete)?
- Is there an existing search infrastructure or is this a new deployment?
- What is the acceptable staleness window between database writes and search index updates?

## Core Rules

1. **Choose the right search engine.** Elasticsearch for complex queries, aggregations, and large scale. Meilisearch or Typesense for simpler use cases with great developer experience. PostgreSQL full-text search for basic needs without extra infrastructure.
2. **Keep indexes in sync with DB.** Use Change Data Capture (Debezium) or application-level events to update the search index when data changes. Never rely on periodic full reindexing alone because it creates stale data windows.
3. **Design index mappings for queries.** Analyze common search patterns. Create fields for filtering (keyword type), full-text search (text type with analyzers), and sorting (numeric/date). Use multi-fields for different access patterns on the same data.
4. **Implement search relevance tuning.** Boost important fields (title > description > tags). Use function_score for freshness and popularity signals. A/B test ranking changes against click-through rate to measure actual improvement.
5. **Reindex without downtime.** Use index aliases. Create new index, populate it, then swap the alias. This allows schema changes and full reindexing without search interruption.
6. **Index asynchronously.** Update the search index via background jobs or event consumers, not in the request path. This decouples write performance from search indexing and prevents search infrastructure issues from affecting the write path.
7. **Implement faceted search.** Use aggregations to provide filter counts (10 items in "Electronics", 5 in "Books") alongside results. This enables users to narrow results efficiently and is expected in modern search experiences.
8. **Handle search failures gracefully.** If the search engine is unavailable, fall back to database queries with basic filtering. Users get degraded search rather than no results. Monitor search availability and latency.
9. **Implement search analytics.** Track search queries, result counts, click-through rates, and "no results" queries. Use this data to improve relevance, add synonyms, and identify content gaps.
10. **Paginate search results efficiently.** Use search_after (Elasticsearch) or cursor-based pagination instead of deep from+size offsets. Deep pagination is expensive and returns inconsistent results as the index changes.

## Output Format
Search index configuration with mapping definitions, indexing pipeline with async updates via events or CDC, query builder with relevance tuning, faceted search support, alias management for zero-downtime reindexing, search analytics tracking, and fallback strategy.

## Examples

### Example 1: Product Search with Facets
**Prompt:** "Build a product search system with full-text search, filters, and category facets"
Create an Elasticsearch index with mappings: name (text with standard analyzer + keyword multi-field), description (text), category (keyword for filtering and aggregation), price (float), rating (float), created_at (date). Set up a product indexing consumer that listens to product.created, product.updated, and product.deleted events. The search endpoint accepts a query string, category filters, price range, and sort options. Return results with highlighted matches, plus category and price range facet counts. Boost name matches 3x over description. Add a freshness signal that boosts recent products.

## Advanced Techniques
- **Synonym management** -- Maintain a synonym dictionary (sneakers = trainers = running shoes) that the search analyzer applies. Update synonyms without reindexing by using search-time synonym filters.
- **Learning to Rank (LTR)** -- Train a ranking model using click-through data to improve relevance beyond static field boosting. Elasticsearch's LTR plugin enables machine-learned ranking using features like text similarity, popularity, and freshness.
- **Search-as-you-type with edge ngrams** -- Configure an edge ngram analyzer for autocomplete fields. Index "hamburger" as ["h", "ha", "ham", "hamb", ...]. This enables instant prefix matching for search-as-you-type features.
- **Cross-index search** -- Search across multiple indices (products, articles, users) with a single query. Use index-specific boosts and return a unified, typed result list.

## Common Mistakes
- Synchronous index updates in the request path, slowing writes and coupling search availability to the write path
- Mapping explosion from dynamic field creation, where user-generated field names create thousands of mappings that consume memory and slow indexing
- Returning raw Elasticsearch results to clients instead of transforming them into clean API responses
- Not implementing "no results" handling, leaving users with a blank page instead of suggestions or related content
- Ignoring search analytics, missing the insight that 20% of searches return zero results for fixable reasons
` },
  { id: 'full-text-search', name: 'Full-Text Search Implementation', category: 'backend', description: 'Implement full-text search with proper tokenization, stemming, fuzzy matching, and relevance ranking.', tags: ['full-text-search', 'nlp', 'relevance', 'postgres-fts'], downloads: 3240, badge: '', date: '2026-03-18', content: `---
name: Full-Text Search Implementation
trigger: When implementing full-text search features
version: 1.0.0
---

# Full-Text Search Implementation

## Purpose
Implement full-text search that returns relevant results quickly. Configure text analysis, ranking, and query features that users expect from modern search experiences. Good search is invisible when it works but immediately frustrating when it fails, and the difference comes down to proper text analysis, relevance ranking, and handling of user query variations.

## When to Trigger
- Implementing full-text search for an application's content
- Configuring text analyzers, stemmers, and tokenizers for search quality
- Adding autocomplete, fuzzy matching, or "did you mean" features
- Optimizing search relevance ranking for better user experience

## Context Gathering
Before starting, check:
- What language(s) does the content use (affects analyzer and stemmer selection)?
- What search engine is available (Elasticsearch, PostgreSQL FTS, Meilisearch)?
- What search features do users expect (autocomplete, fuzzy matching, phrase search)?
- What fields should be searchable and how important is each (title vs body vs tags)?

## Core Rules

1. **Configure text analysis properly.** Tokenizer (split on whitespace/punctuation), lowercase filter, stemmer (running to run), stop word removal (the, a, is). Use language-specific analyzers. Test with representative queries to ensure the analysis chain produces expected tokens.
2. **Support user query features.** Phrase matching ("exact phrase"), fuzzy matching (typo tolerance), prefix matching (autocomplete), and boolean operators (AND, OR, NOT). Implement query parsing or use search engine query syntax.
3. **Rank results by relevance.** TF-IDF or BM25 for text relevance. Boost by field importance. Add business signals: popularity, freshness, user affinity. Combine with weighted scoring because pure text relevance alone often does not match user expectations.
4. **PostgreSQL full-text search for simple cases.** Use tsvector columns with GIN indexes. to_tsvector('english', title || ' ' || body) for combined search. ts_rank for relevance scoring. plainto_tsquery or websearch_to_tsquery for user input.
5. **Add search suggestions and corrections.** Implement "did you mean" with edit distance or phonetic matching. Show search suggestions from popular queries. Use completion suggesters for autocomplete to reduce typing effort.
6. **Return highlighted snippets.** Show matching terms highlighted in context within the result. Users need to see why a result matched their query. Use search engine highlighting features rather than implementing regex-based highlighting.
7. **Handle zero-result queries.** When search returns no results, suggest related queries, show popular content, or relax the search criteria automatically. A blank results page is the worst user experience in search.
8. **Optimize for search speed.** Keep search response time under 200ms. Use field-level boosting to avoid searching unnecessary fields. Return only the fields needed for display (title, snippet, URL), not the entire document.
9. **Support multi-language search.** For multilingual content, detect the language of both the content and the query. Apply language-appropriate analyzers. Consider using a multi-language analyzer as a fallback.
10. **Test search quality with judgment lists.** Create a set of test queries with expected relevant results. Run these queries periodically and measure precision (how many results are relevant) and recall (how many relevant results were found). This catches regressions.

## Output Format
Search endpoint with query parsing and analysis, relevance ranking with field boosting and business signals, result highlighting, autocomplete endpoint, "did you mean" suggestions for typos, zero-result handling, and search quality test suite.

## Examples

### Example 1: Article Search with Autocomplete
**Prompt:** "Build full-text search for a knowledge base with autocomplete and typo tolerance"
Configure Elasticsearch with a custom analyzer: standard tokenizer, lowercase filter, English stemmer, and edge ngram filter for autocomplete. Index articles with title (boosted 3x, with edge ngram sub-field for autocomplete), body (standard text), and tags (keyword for filtering). The search endpoint uses multi_match with best_fields type and fuzziness: AUTO for typo tolerance. The autocomplete endpoint uses the edge ngram sub-field for instant prefix matching. Return results with highlighted snippets in title and body. For zero-result queries, run a fuzzy search with relaxed criteria and show "Did you mean: [suggestion]?".

## Advanced Techniques
- **Personalized search ranking** -- Incorporate user behavior signals (previously clicked results, preferred categories, viewed content) into the ranking function. Each user sees results tailored to their interests.
- **Query expansion with embeddings** -- Use semantic embeddings to expand queries with related terms. "laptop" search also finds results about "notebook computer" even without exact keyword match.
- **Federated search across sources** -- Search multiple content types (articles, products, users) with a single query. Merge and interleave results from different sources with cross-source relevance scoring.
- **Search result diversification** -- Ensure results are not dominated by a single category or author. Implement result diversification to show a variety of content types and sources on the first page.

## Common Mistakes
- Searching without indexes, causing a full table scan on every query that degrades performance linearly with data growth
- Returning all fields when only title and snippet are needed, wasting bandwidth and increasing response time
- Missing search analytics, failing to learn what users search for, what they click, and where they abandon search
- Not testing with real user queries, building search that works for developer test queries but fails for actual user phrasing
- Using exact match when fuzzy match is expected, causing zero results for common typos and spelling variations
` },
  { id: 'geolocation-service', name: 'Geolocation Service', category: 'backend', description: 'Implement geolocation features with geocoding, distance calculations, and spatial queries for location-based services.', tags: ['geolocation', 'geocoding', 'spatial', 'postgis'], downloads: 2570, badge: '', date: '2026-04-12', content: `---
name: Geolocation Service
trigger: When implementing geolocation, geocoding, or spatial query features
version: 1.0.0
---

# Geolocation Service

## Purpose
Implement location-based features with proper geocoding, distance calculations, and spatial queries. Use the right tools and data structures for efficient geographic operations. Location-based features are expected in modern applications for store finders, delivery tracking, nearby search, and geo-fenced content, and incorrect implementations produce inaccurate results or scale poorly.

## When to Trigger
- Adding location-based search (find nearby stores, restaurants, users)
- Implementing geocoding (address to coordinates) or reverse geocoding
- Building geo-fenced features (delivery zones, regional content)
- Optimizing spatial queries for performance at scale

## Context Gathering
Before starting, check:
- What database is in use and does it support spatial extensions (PostGIS, MongoDB geospatial)?
- What geocoding provider is planned (Google Maps, Mapbox, OpenCage, Nominatim)?
- What is the expected query volume for nearby searches?
- What accuracy is needed (city-level, street-level, exact coordinates)?

## Core Rules

1. **Use PostGIS for spatial queries.** Store locations as geography(Point, 4326) type. Use ST_DWithin for radius queries (uses spatial index). ST_Distance for distance calculations. GiST indexes for spatial columns. PostGIS handles the math of distances on a sphere correctly.
2. **Cache geocoding results.** Geocoding API calls (address to lat/lng) are rate-limited and costly. Cache results in your database. Forward geocode on data entry, store coordinates. Batch geocode with rate limiting.
3. **Use the Haversine formula for simple distance.** For distances on Earth's surface between two points. Libraries: turf.js, geolib (JS), geopy (Python). For database queries, PostGIS functions are faster than application-level calculation.
4. **Implement bounding box pre-filtering.** For "nearby" queries, first filter by bounding box (latitude BETWEEN x1 AND x2, longitude BETWEEN y1 AND y2), then refine with exact distance. This leverages standard B-tree indexes before expensive distance calculations.
5. **Handle timezone and locale correctly.** Use the latitude/longitude to determine timezone (timezonefinder library). Display distances in user's preferred units (km vs miles). Consider locale-specific address formats for geocoding.
6. **Validate coordinate inputs.** Latitude must be between -90 and 90, longitude between -180 and 180. Swapped coordinates are a common bug that produces silently wrong results. Validate at the API boundary.
7. **Support address autocomplete.** Use a geocoding provider's autocomplete API for address input fields. This improves data quality by ensuring users select validated addresses rather than typing free-form text.
8. **Implement geofencing for area-based logic.** Store delivery zones, service areas, and regional boundaries as polygons. Use ST_Contains or ST_Within to check if a point is inside a polygon. This enables location-based pricing, availability, and content.
9. **Handle the antimeridian (180th meridian).** Queries near the antimeridian require special handling because the longitude wraps from 180 to -180. PostGIS geography type handles this correctly; bounding box queries on float columns do not.
10. **Rate limit and respect geocoding API terms.** Most geocoding providers have usage limits and caching requirements. Respect per-second and per-day rate limits. Cache results for the duration allowed by the provider's terms of service.

## Output Format
Geolocation service with geocoding and reverse geocoding with caching, spatial queries using PostGIS with GiST indexes, distance calculations, bounding box optimization for nearby search, geofencing with polygon containment queries, and address autocomplete integration.

## Examples

### Example 1: Store Locator with Radius Search
**Prompt:** "Build a store locator that finds the nearest stores within a given radius"
Create a stores table with a geography(Point, 4326) column and GiST index. The GET /stores/nearby endpoint accepts latitude, longitude, and radius (km). Use ST_DWithin(location, ST_MakePoint(lng, lat)::geography, radius_meters) for the radius filter. Use ST_Distance for exact distance in the result. Order by distance ascending. Include store details and distance in the response. For the admin, geocode store addresses on creation using Mapbox and cache the coordinates. Return a maximum of 20 results for performance.

## Advanced Techniques
- **Geohash-based clustering** -- Use geohash prefixes to cluster nearby points for map display. At low zoom levels, show cluster counts. At high zoom, show individual markers. This prevents map marker overload.
- **Isochrone-based search** -- Instead of "within 10km radius," use "within 15 minutes drive time" using a routing API (Mapbox Isochrone, OSRM). This provides more meaningful results in areas with varying road networks.
- **Spatial indexing with H3** -- Use Uber's H3 hexagonal grid system for efficient spatial indexing and analysis. H3 cells provide uniform area coverage, unlike geohashes which have distortion at poles.
- **Offline geocoding** -- For privacy-sensitive applications or high-volume batch geocoding, use local geocoding databases (Photon, Pelias with OpenStreetMap data) instead of external APIs.

## Common Mistakes
- Storing coordinates as separate float columns without spatial indexes, causing full table scans for every nearby query
- Making geocoding API calls in real-time request handlers, adding hundreds of milliseconds of latency and risking rate limit errors
- Using Euclidean distance for geographic calculations, which produces increasingly inaccurate results at larger distances because the Earth is not flat
- Swapping latitude and longitude in coordinates, which is silent and produces plausible but wrong results
- Not handling the antimeridian edge case, causing queries near the international date line to return no results or wrong results
` },
  { id: 'sms-integration', name: 'SMS Integration Service', category: 'backend', description: 'Integrate SMS messaging with Twilio or similar providers for notifications, verification codes, and two-factor auth.', tags: ['sms', 'twilio', 'messaging', '2fa'], downloads: 2980, badge: '', date: '2026-02-18', content: `---
name: SMS Integration Service
trigger: When integrating SMS messaging or phone verification features
version: 1.0.0
---

# SMS Integration Service

## Purpose
Integrate SMS messaging for transactional notifications, verification codes, and two-factor authentication. Handle provider integration, delivery tracking, and cost management. SMS remains a critical communication channel for security verification and time-sensitive notifications because it reaches users without requiring app installation or internet connectivity.

## When to Trigger
- Adding phone verification or two-factor authentication to an application
- Implementing SMS notifications for order updates, alerts, or reminders
- Setting up Twilio, Vonage, or similar SMS provider integration
- Managing SMS delivery tracking, opt-outs, and compliance

## Context Gathering
Before starting, check:
- What SMS provider is in use or planned (Twilio, Vonage, AWS SNS, MessageBird)?
- What types of messages will be sent (verification codes, transactional, marketing)?
- What countries and phone number formats need to be supported?
- What regulatory requirements apply (TCPA for US, GDPR for EU, CASL for Canada)?

## Core Rules

1. **Use Twilio Verify for OTP, not raw SMS.** Twilio Verify handles code generation, delivery, rate limiting, and verification in one API. It is cheaper and more secure than building OTP logic yourself and supports SMS, voice, and WhatsApp channels.
2. **Send SMS via background jobs.** Queue SMS sends asynchronously. Implement retry with exponential backoff for delivery failures. Track delivery status via webhooks (sent, delivered, failed, undelivered) to know the actual delivery outcome.
3. **Rate limit per phone number.** Max 1 verification code per 60 seconds per number. Max 5 per hour. This prevents abuse and reduces costs. Display cooldown timer on the frontend so users know when they can request again.
4. **Handle phone number formatting.** Always store and send in E.164 format (+1234567890). Use libphonenumber to parse and validate. Support international numbers. Validate carrier type (mobile vs landline) for SMS-only flows.
5. **Manage opt-out and compliance.** Honor STOP/UNSUBSCRIBE responses. Maintain a suppression list. Include opt-out instructions in marketing SMS. Follow TCPA (US), GDPR (EU) regulations for consent because violations carry significant fines.
6. **Implement fallback channels.** SMS delivery is not guaranteed (carrier issues, unreachable numbers). For critical communications, implement fallback to voice call, email, or push notification when SMS delivery fails.
7. **Monitor costs and set budget alerts.** SMS costs vary significantly by country (US: $0.0079/msg, international: $0.05-0.15/msg). Track spending per message type and per user. Set budget alerts to detect anomalous usage or abuse.
8. **Use short codes or verified sender IDs.** For high-volume messaging, use short codes (US) or sender IDs (international) to improve delivery rates and brand recognition. Long codes have lower throughput limits and may be filtered.
9. **Store message history for audit and debugging.** Log every SMS attempt with recipient (masked), message type, provider response, delivery status, and timestamp. This supports customer support, compliance audits, and delivery debugging.
10. **Prevent SMS pumping fraud.** Attackers trigger bulk verification SMS to premium numbers, generating revenue-share charges. Implement CAPTCHA before SMS send, limit by IP, and monitor for sudden spikes in SMS to unfamiliar country codes.

## Output Format
SMS service wrapper with send/verify methods, webhook handler for delivery status updates, rate limiting per phone number, phone number validation and formatting, opt-out/suppression list management, fallback channel logic, cost monitoring, and fraud prevention measures.

## Examples

### Example 1: Phone Verification with Fallback
**Prompt:** "Build phone verification for user registration with SMS and voice fallback"
Create a POST /auth/verify/send endpoint that accepts a phone number, validates it with libphonenumber, checks the rate limit (1/minute, 5/hour), and calls Twilio Verify to send a code via SMS. If the number is a landline, automatically use voice channel. Create POST /auth/verify/check that validates the code. On SMS delivery failure (webhook status: undelivered), automatically retry via voice call. Log all verification attempts with masked phone number and outcome. Block phone numbers with more than 10 failed verification attempts in 24 hours.

## Advanced Techniques
- **Twilio Verify silent network auth** -- Use Twilio's Silent Network Authentication to verify phone numbers without sending a code. The SDK confirms the phone number via the mobile carrier's network, providing frictionless verification.
- **Template-based SMS management** -- Define SMS templates centrally with placeholder variables. This ensures consistent messaging, simplifies localization, and enables compliance review of all message content.
- **Two-way SMS conversations** -- Configure a webhook to receive inbound SMS messages. Parse responses (YES, NO, HELP) and trigger automated workflows. This enables interactive SMS flows like appointment confirmations.
- **Phone number intelligence** -- Use carrier lookup APIs to detect prepaid, VoIP, and landline numbers. Apply different verification strategies per number type (VoIP numbers may indicate fraud risk).

## Common Mistakes
- Sending verification codes longer than 6 digits, making them difficult for users to read and type on mobile devices
- Relying on SMS as the only channel for time-sensitive alerts without fallback, when SMS delivery can be delayed by minutes or fail silently
- Logging full phone numbers in plain text, violating PII protection requirements and creating a data breach risk
- Not implementing rate limiting per phone number, enabling abuse where attackers trigger thousands of SMS messages to premium numbers
- Ignoring SMS pumping fraud, allowing attackers to generate significant charges through automated verification requests
` },
  { id: 'push-notifications', name: 'Push Notification Server', category: 'backend', description: 'Build server-side push notification infrastructure for iOS, Android, and web with proper targeting and delivery.', tags: ['push-notifications', 'fcm', 'apns', 'web-push'], downloads: 3830, badge: '', date: '2026-01-28', content: `---
name: Push Notification Server
trigger: When implementing push notification infrastructure for mobile or web
version: 1.0.0
---

# Push Notification Server

## Purpose
Build reliable push notification infrastructure that delivers targeted, timely notifications across iOS, Android, and web platforms. Handle device registration, targeting, and delivery tracking. Push notifications are a powerful engagement tool, but poorly implemented notifications (too frequent, irrelevant, or poorly targeted) are the leading cause of app uninstalls.

## When to Trigger
- Building push notification infrastructure for a mobile or web application
- Setting up FCM, APNs, or web push for multi-platform delivery
- Implementing notification preferences and targeting logic
- Troubleshooting notification delivery failures or token management issues

## Context Gathering
Before starting, check:
- What platforms need push notification support (iOS, Android, web)?
- What notification types are needed (transactional, marketing, real-time alerts)?
- Is there an existing notification provider or preference system?
- What is the expected notification volume (per day) and targeting complexity?

## Core Rules

1. **Use Firebase Cloud Messaging (FCM) as the unified layer.** FCM handles delivery to both Android (natively) and iOS (via APNs proxy). Use FCM HTTP v1 API for the latest features. For iOS-specific features, use APNs directly alongside FCM.
2. **Store device tokens with metadata.** Save: token, platform (ios/android/web), user_id, app_version, last_active. Tokens expire and change, so handle token refresh from clients. Remove invalid tokens on "not registered" errors immediately.
3. **Implement notification preferences.** Let users control: which notification types, quiet hours, and channels (push, email, in-app). Check preferences server-side before sending because respecting preferences reduces uninstalls and improves engagement.
4. **Send via background jobs with batching.** FCM supports multicast to 500 tokens per request. Batch notifications for efficiency. Process delivery receipts to track success/failure rates per notification type.
5. **Use topics and conditions for targeting.** Subscribe devices to topics (new-features, order-updates). Use conditions for complex targeting: 'topic-a' in topics AND 'topic-b' in topics. This offloads targeting logic to FCM.
6. **Customize notification payload per platform.** iOS and Android handle notifications differently. Use platform-specific fields for sound, badge count (iOS), channel ID (Android), and rich content (images, action buttons). Generic payloads look unprofessional.
7. **Implement notification grouping.** Group related notifications (multiple messages in a chat) into a single summary notification. Users find 5 individual notifications from the same app more annoying than one grouped notification.
8. **Track notification engagement.** Record open rate, click-through rate, and dismiss rate per notification type. Use this data to optimize notification timing, content, and frequency. Stop sending notifications with consistently low engagement.
9. **Handle quiet hours server-side.** Do not send non-critical notifications during the user's configured quiet hours. Queue them for delivery when quiet hours end. Critical alerts (security, order issues) should bypass quiet hours.
10. **Clean up stale tokens regularly.** Run a periodic job that removes tokens for users who have not been active in 60+ days. Stale tokens increase error rates and FCM costs without delivering value.

## Output Format
Notification service with device token registration and metadata storage, preference management API, send/batch endpoints with platform-specific payload formatting, topic subscription management, delivery tracking with engagement metrics, quiet hours enforcement, and stale token cleanup job.

## Examples

### Example 1: E-commerce Order Notification System
**Prompt:** "Build push notifications for order status updates across iOS and Android"
Create a device_tokens table storing token, platform, user_id, app_version, and last_active. When an order status changes, the OrderService emits an order.status_changed event. The NotificationConsumer checks the user's notification preferences for order updates. If enabled, construct platform-specific payloads: iOS with badge count and alert sound, Android with channel "order_updates" and expandable image of the product. Send via FCM HTTP v1 API. On "not registered" error, delete the token. Track delivery and open rates per notification type. Batch notifications for users with multiple concurrent orders.

## Advanced Techniques
- **Rich push notifications** -- Include images, action buttons, and expandable content in notifications. iOS supports notification service extensions for custom UI. Android supports BigPictureStyle and custom layouts.
- **Notification scheduling with time zones** -- Schedule notifications to arrive at optimal times in each user's local time zone. Use the device's last known timezone to deliver notifications when engagement is highest.
- **Web push with service workers** -- Implement web push notifications using the Push API and service workers. Handle the VAPID key exchange and subscription management for browsers that support web push.
- **A/B testing notification content** -- Test different notification titles, bodies, and images. Measure open rates per variant. Gradually optimize notification content based on engagement data.

## Common Mistakes
- Sending notifications without checking user preference settings, leading to frustrated users and increased app uninstall rates
- Storing stale device tokens without cleanup, increasing FCM errors and wasting API calls on devices that will never receive the notification
- Sending the same notification body to all platforms instead of customizing for iOS vs Android, resulting in missing features or broken rendering
- Not tracking engagement metrics, making it impossible to know which notification types are valuable and which are driving users away
- Sending too many notifications, training users to disable notifications entirely or uninstall the app
` },
  { id: 'background-workers', name: 'Background Worker Architecture', category: 'backend', description: 'Design reliable background worker processes with proper job management, health monitoring, and scaling.', tags: ['workers', 'background-jobs', 'sidekiq', 'celery'], downloads: 3450, badge: '', date: '2026-02-25', content: `---
name: Background Worker Architecture
trigger: When designing background worker processes or job execution infrastructure
version: 1.0.0
---

# Background Worker Architecture

## Purpose
Design background worker systems that process jobs reliably at scale. Handle job lifecycle, failure recovery, and worker coordination for consistent, monitored job execution. Background workers are the invisible backbone of production applications, handling the majority of actual work (emails, payments, data processing) while keeping user-facing requests fast.

## When to Trigger
- Setting up background job processing infrastructure for a new application
- Choosing a job queue library and configuring worker pools
- Adding monitoring, retry policies, and dead letter queues to existing workers
- Scaling workers to handle increased job volume or priority requirements

## Context Gathering
Before starting, check:
- What runtime is in use (Node.js, Python, Ruby, Go) and what job libraries are common?
- What backing store is available (Redis, RabbitMQ, PostgreSQL)?
- What are the job types and their criticality levels (payment vs analytics)?
- What is the expected job volume and processing latency requirement?

## Core Rules

1. **Choose the right tool for your stack.** Node.js: BullMQ (Redis-backed, full-featured). Python: Celery (with Redis or RabbitMQ) or arq (async). Ruby: Sidekiq (Redis, efficient). Go: Asynq or Machinery. Match the tool to your runtime.
2. **Design jobs as self-contained units.** A job should contain all data needed for execution (or references to fetch it). Jobs must be idempotent. Keep job payloads small by storing large data externally and passing references.
3. **Implement dead letter queues.** After max retries (typically 3-5 with exponential backoff), move failed jobs to a DLQ. Provide UI or API to inspect, retry, or delete dead-lettered jobs. Alert on DLQ growth because it indicates systemic issues.
4. **Scale workers by queue priority.** Run separate worker pools for critical (payments, auth), standard (emails, sync), and low-priority (analytics, reports) queues. Scale each independently based on queue depth.
5. **Monitor worker health.** Track: jobs processed/minute, average processing time, failure rate, queue depth, oldest pending job age. Alert when queue depth grows or failure rate spikes. Implement worker heartbeats to detect zombie processes.
6. **Set per-job-type concurrency limits.** Limit how many jobs of a specific type can run simultaneously. This prevents one job type from consuming all workers and protects external services from being overwhelmed by parallel calls.
7. **Implement job timeouts.** Set maximum execution time per job type. Kill jobs that exceed the timeout and move them to the DLQ. Without timeouts, a hung job consumes a worker slot indefinitely.
8. **Use structured logging in jobs.** Log job start, completion, and failure with job type, job ID, duration, and relevant business context. Include the same structured logging and correlation IDs used in request handlers.
9. **Test jobs in isolation from the queue.** Job handler functions should be testable by calling them directly with test data. Queue integration (enqueue, dequeue, retry) should be tested separately. This enables fast, reliable unit tests.
10. **Implement graceful worker shutdown.** On SIGTERM, stop accepting new jobs, finish current ones within a timeout, then re-enqueue incomplete jobs. This prevents jobs from being lost during deployments.

## Output Format
Worker setup with named queue definitions and priority configuration, job classes with retry policies and timeout settings, DLQ handling with inspection API, per-job-type concurrency limits, monitoring dashboard queries for queue health and worker performance, and graceful shutdown implementation.

## Examples

### Example 1: Multi-Queue Worker Architecture
**Prompt:** "Design a background worker system for an e-commerce platform"
Define three queue priorities: critical (ProcessPaymentJob, FraudCheckJob), standard (SendEmailJob, UpdateInventoryJob, SyncCRMJob), and low (GenerateReportJob, AnalyticsEventJob). Deploy separate worker pools: 4 critical workers (high concurrency), 8 standard workers, and 2 low-priority workers. Configure BullMQ with Redis. Each job type has specific retry policies (payment: 5 retries with 30s base delay, email: 3 retries with 10s base delay). DLQ jobs are surfaced in an admin dashboard. Monitor queue depth and alert when critical queue depth exceeds 100 or age exceeds 30 seconds.

## Advanced Techniques
- **Worker autoscaling** -- Scale worker processes based on queue depth metrics. Use Kubernetes HPA with custom metrics (queue depth from Redis) or cloud-native autoscaling. Scale up when depth grows, scale down when queues are empty.
- **Job dependencies and workflows** -- Use BullMQ's flow producer or Celery's chain/chord to define job DAGs where job B starts only after job A completes. This enables complex multi-step workflows with automatic error propagation.
- **Rate-limited job processing** -- Use queue-level rate limiting (BullMQ limiter) to process at most N jobs per second. This respects external API rate limits without implementing rate limiting in each job handler.
- **Job deduplication** -- Use deterministic job IDs based on the operation (hash of parameters). The queue library rejects duplicate IDs, preventing the same job from being enqueued multiple times by concurrent producers.

## Common Mistakes
- Jobs that depend on in-memory state from the enqueueing process, failing when the worker is a different process or machine
- Running all job types in a single queue, allowing low-priority analytics jobs to delay critical payment processing
- Workers without health checks or heartbeats, allowing zombie workers to consume resources and queue capacity without processing jobs
- Not setting job timeouts, allowing hung jobs to permanently consume a worker slot
- Missing monitoring on queue depth trends, discovering that jobs are backing up only when users report delayed emails or missing data
` },
  { id: 'task-scheduling', name: 'Task Scheduling & Cron Jobs', category: 'backend', description: 'Implement reliable task scheduling with cron-like systems, distributed locking, and execution monitoring.', tags: ['cron', 'scheduling', 'distributed-lock', 'periodic'], downloads: 3160, badge: '', date: '2026-03-05', content: `---
name: Task Scheduling & Cron Jobs
trigger: When implementing scheduled tasks, cron jobs, or periodic execution
version: 1.0.0
---

# Task Scheduling & Cron Jobs

## Purpose
Implement reliable task scheduling that runs periodic jobs exactly once, on time, with proper monitoring. Handle distributed environments where multiple instances must coordinate. Scheduled tasks are the glue that keeps systems healthy, running everything from cleanup jobs to report generation to data synchronization, and their silent failure can go unnoticed for days.

## When to Trigger
- Setting up periodic background tasks (daily reports, hourly syncs, cleanup jobs)
- Implementing distributed locking for scheduled tasks in multi-instance deployments
- Adding monitoring to detect missed or failed scheduled executions
- Migrating from system cron to application-level scheduling

## Context Gathering
Before starting, check:
- What runtime and scheduling library is in use (node-cron, Celery Beat, Spring @Scheduled)?
- How many application instances run simultaneously (distributed locking needs)?
- What monitoring infrastructure exists for alerting on missed executions?
- What timezone should schedules use (UTC is strongly recommended)?

## Core Rules

1. **Use distributed locking for scheduled tasks.** In multi-instance deployments, use Redis SETNX with TTL or a database advisory lock to ensure only one instance runs each scheduled task. Release lock when complete.
2. **Choose the right scheduling approach.** node-cron or Agenda.js for Node.js. Celery Beat for Python. Spring @Scheduled for Java. For cloud: AWS EventBridge, Cloud Scheduler, or Kubernetes CronJobs. Match the tool to your deployment model.
3. **Monitor execution and alert on failure.** Log start/end/duration of every scheduled run. Alert if a job does not run within its expected window. Use dead man's switch services (Cronitor, Healthchecks.io) that alert on missed check-ins.
4. **Handle overlapping executions.** If a job takes longer than the interval, do not start a second instance. Use the distributed lock with TTL longer than expected duration. Log warnings when execution time approaches the interval.
5. **Store schedule configuration externally.** Cron expressions in environment variables or database, not hardcoded. This allows schedule changes without redeployment. Validate cron expressions on startup to catch typos early.
6. **Use UTC for all schedule definitions.** Avoid local time zones in cron expressions because daylight saving time transitions cause missed or double executions. Convert display times to UTC and schedule in UTC.
7. **Make scheduled tasks idempotent.** If a task runs twice due to a locking failure, the second run should produce no harm. Use timestamp-based processing windows (process records from last_run_at to now) rather than flags that could double-flip.
8. **Implement catch-up logic for missed executions.** If the scheduler was down during a scheduled time, decide whether to run the missed task immediately on startup or skip it. Document this behavior per task because the right answer varies.
9. **Separate scheduling from execution.** The scheduler should enqueue a job into the background job queue rather than executing the task directly. This provides retry logic, monitoring, and DLQ handling from the job queue infrastructure.
10. **Test scheduled tasks manually.** Provide a way to trigger any scheduled task on demand (admin API or CLI command). This enables testing in staging and manual execution when automatic scheduling fails.

## Output Format
Scheduler setup with cron definitions in external configuration, distributed lock implementation with Redis or database advisory locks, execution logging with start/end/duration, monitoring integration with dead man's switch, overlap prevention, catch-up logic for missed executions, and manual trigger API.

## Examples

### Example 1: Daily Report and Hourly Sync Scheduling
**Prompt:** "Set up scheduled tasks for daily report generation and hourly data sync"
Configure a scheduler with two tasks: daily report (0 2 * * * UTC) and hourly sync (0 * * * * UTC). Each task acquires a Redis lock (SETNX with TTL of 2x expected duration) before running. Instead of executing directly, enqueue a GenerateDailyReportJob or HourlySyncJob to BullMQ. Log task scheduling (lock acquired, job enqueued) and ping Healthchecks.io on successful job completion. If the daily report has not checked in by 4:00 UTC, Healthchecks.io alerts the on-call team. Provide POST /admin/tasks/{name}/trigger for manual execution.

## Advanced Techniques
- **Dynamic scheduling from database** -- Store schedules in a database table with task name, cron expression, enabled flag, and last_run_at. Poll the table periodically and reconcile with the running scheduler. This enables runtime schedule changes without redeployment.
- **Distributed scheduler with leader election** -- Use a leader election mechanism (Consul, etcd, Redis Redlock) to designate one instance as the scheduler. If the leader fails, another instance takes over, providing high availability for scheduling.
- **Cron expression validation and preview** -- When accepting cron expressions from users or configuration, validate them and show the next 5 execution times. This catches mistakes like "every second" (which would be problematic) before they run.
- **Execution history with analytics** -- Store execution history (start time, duration, success/failure, error message) per task. Visualize trends to detect tasks that are slowing down, failing more frequently, or taking longer than expected.

## Common Mistakes
- Running cron jobs on every instance without distributed locking, causing duplicate execution that doubles emails, reports, or data processing
- Cron jobs without monitoring, allowing failures to go unnoticed for days until someone asks why the daily report did not arrive
- Overlapping executions that race on shared data, causing data corruption when two instances of the same task modify the same records simultaneously
- Using local time zones in cron expressions, causing missed or double executions during daylight saving time transitions
- Executing tasks directly in the scheduler instead of delegating to the job queue, losing retry logic and monitoring capabilities
` },
  { id: 'content-delivery', name: 'Content Delivery Optimization', category: 'backend', description: 'Optimize content delivery with caching strategies, CDN configuration, and efficient asset serving.', tags: ['cdn', 'caching', 'performance', 'static-assets'], downloads: 2760, badge: '', date: '2026-04-15', content: `---
name: Content Delivery Optimization
trigger: When optimizing content delivery, CDN configuration, or asset serving
version: 1.0.0
---

# Content Delivery Optimization

## Purpose
Optimize content delivery for fast global access with proper caching, CDN configuration, and efficient asset serving. Reduce latency and server load through intelligent caching at every layer. Proper content delivery optimization can reduce page load times by 50-80% and cut origin server load by 90%+, making it one of the highest-impact performance investments.

## When to Trigger
- Configuring CDN caching for a new application or API
- Setting up Cache-Control headers for different content types
- Optimizing asset compression and delivery for web performance
- Troubleshooting cache invalidation or stale content issues

## Context Gathering
Before starting, check:
- What CDN provider is in use (CloudFront, Cloudflare, Fastly, Akamai)?
- What types of content are served (static assets, HTML pages, API responses, images)?
- Is there an existing caching strategy or are headers being set for the first time?
- What is the content update frequency and tolerance for staleness per content type?

## Core Rules

1. **Set Cache-Control headers correctly.** Static assets with content hashing: max-age=31536000, immutable. HTML pages: no-cache (always revalidate). API responses: max-age=0, s-maxage=60 (CDN caches, browsers do not). Private user data: private, no-store.
2. **Use content-based hashing for cache busting.** Include file hash in filenames (app.a1b2c3.js). This allows infinite max-age while ensuring updates are immediate. Build tools (Vite, Webpack) do this automatically.
3. **Configure CDN origin shield.** Place a shield layer between CDN edge and origin. Multiple edge servers fetch from shield, shield fetches from origin once. This reduces origin load by 90%+ for popular content.
4. **Compress at the right layer.** Brotli for static assets (pre-compress at build time). Gzip for dynamic responses. CDN can compress at edge. Do not double-compress. Set Vary: Accept-Encoding header so caches store separate versions per encoding.
5. **Use stale-while-revalidate for dynamic content.** Cache-Control: max-age=60, stale-while-revalidate=3600. Serve cached content immediately, refresh in background. Users get fast responses while content stays reasonably fresh.
6. **Implement cache invalidation strategy.** Use versioned URLs for static assets (cache forever, new URL on change). Use cache tags or surrogate keys for API responses (invalidate by tag when data changes). Avoid wildcard purges.
7. **Set Vary headers for content negotiation.** When responses differ by Accept-Encoding, Accept-Language, or Authorization headers, include the appropriate Vary header. Without it, CDNs may serve a gzipped response to a client that requested brotli, or serve one language to all users.
8. **Optimize time to first byte (TTFB).** Ensure CDN edge servers have low latency to users. Use a CDN with points of presence in your users' regions. Configure DNS with low TTL for fast failover. Monitor TTFB from multiple geographic locations.
9. **Handle cache warming for traffic spikes.** Before a marketing campaign or product launch, warm CDN caches by requesting key URLs from multiple edge locations. This prevents a thundering herd of cache misses when traffic spikes hit.
10. **Monitor cache hit ratios.** Track CDN cache hit ratio per content type. Aim for 95%+ on static assets and 70%+ on cacheable API responses. Low ratios indicate misconfigured headers, high content cardinality, or too-short TTLs.

## Output Format
Cache-Control header strategy per content type (static assets, HTML, API responses, user data), CDN configuration with origin shield, compression setup with Brotli and Gzip, cache invalidation procedure using tags or versioned URLs, Vary header configuration, and monitoring dashboard for cache hit ratios and TTFB.

## Examples

### Example 1: Full-Stack Caching Strategy
**Prompt:** "Set up caching for a web application with static assets, HTML pages, and API responses"
Configure three caching tiers. Static assets (JS, CSS, images with content hashes): Cache-Control: public, max-age=31536000, immutable. Serve from CDN with origin shield. Pre-compress with Brotli at build time. HTML pages: Cache-Control: no-cache with ETag for conditional requests. CDN caches with s-maxage=300, stale-while-revalidate=86400. API responses: Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300 for list endpoints. Private, no-store for user-specific data. Monitor cache hit ratio per tier and alert when static asset hit ratio drops below 95%.

## Advanced Techniques
- **Edge-side includes (ESI)** -- Compose pages from cached fragments with different TTLs. Cache the page shell for 24 hours and embed dynamic user-specific content via ESI includes that have short TTLs or no cache.
- **Surrogate keys for surgical invalidation** -- Tag cached responses with surrogate keys (product:123, category:electronics). When a product changes, purge only responses tagged with that product key, avoiding broad cache invalidation.
- **HTTP/3 and QUIC** -- Enable HTTP/3 on the CDN for faster connection establishment (0-RTT), better mobile performance, and improved handling of packet loss. HTTP/3 is especially beneficial for users on mobile networks.
- **Preloading and server push hints** -- Use 103 Early Hints to tell the browser about critical CSS and fonts before the main response arrives. Use Link: rel=preload headers for critical assets that the CDN can act on.

## Common Mistakes
- Setting no-cache on static assets, defeating caching entirely and forcing browsers to revalidate on every page load
- CDN without origin shield, causing every cache miss across all edge locations to hit your origin server simultaneously
- Missing Vary headers on content-negotiated responses, causing CDNs to serve incorrect cached versions to different clients
- Not monitoring cache hit ratios, missing the fact that a misconfigured header causes 0% cache hits on high-traffic endpoints
- Purging all CDN caches on every deployment instead of using content-hashed URLs, causing a cache miss storm after each deploy
` },
];
