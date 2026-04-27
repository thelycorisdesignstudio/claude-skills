export const DEVOPS_SKILLS = [
  { id: 'docker-multistage', name: 'Docker Multi-Stage Builds', category: 'devops', description: 'Create optimized Docker images with multi-stage builds for smaller, more secure production containers.', tags: ['docker', 'containers', 'multi-stage', 'optimization'], downloads: 6420, badge: 'popular', date: '2026-01-10', content: `---
name: Docker Multi-Stage Builds
trigger: When creating Dockerfiles or optimizing container image sizes
version: 1.0.0
---

# Docker Multi-Stage Builds

## Purpose
Create optimized Docker images using multi-stage builds that separate build dependencies from runtime artifacts. This approach produces small, secure production containers free of build tools, source code, and dev dependencies, reducing image size by 60-90% and eliminating entire categories of vulnerabilities from the attack surface.

## When to Trigger
- Creating a new Dockerfile for any service that has a build step (compilation, transpilation, bundling)
- Optimizing existing Docker images that exceed 200MB or contain unnecessary build tools
- Migrating from single-stage Dockerfiles to production-grade container builds
- Setting up CI/CD pipelines that build and push container images

## Context Gathering
Before starting, check:
- What language/framework is used and what its build outputs look like (compiled binary, transpiled JS, static files)
- Whether the application needs runtime dependencies beyond the compiled output (native libraries, certificates, timezone data)
- What base image the team currently uses and whether there are organizational image standards
- Whether multi-architecture builds (amd64/arm64) are required for the target deployment platform

## Core Rules

1. **Separate build and runtime stages.** Stage 1 (builder): install build tools, compile, and run tests. Stage 2 (runtime): copy only artifacts from the builder. Use FROM node:20-alpine AS builder, then FROM node:20-alpine with COPY --from=builder. This separation ensures build tools never exist in production images.
2. **Order layers for cache efficiency.** Copy dependency files first (package.json, go.mod), install dependencies, then copy source code. This way, source code changes do not invalidate the dependency cache layer, saving 30-60 seconds per build.
3. **Use distroless or Alpine for runtime.** gcr.io/distroless/nodejs20 has no shell and reduces the attack surface to near zero. Alpine is 5MB vs 100MB+ for Debian. Choose distroless for maximum security, Alpine when you need a shell for debugging.
4. **Pin versions explicitly.** Use FROM node:20.11.1-alpine3.19, never FROM node:latest. Pin package manager versions and use --platform=linux/amd64 for consistent cross-environment builds. Lock files (package-lock.json) must be copied before install to ensure deterministic dependency resolution.
5. **Run as non-root user.** Add USER node or RUN adduser and USER in the runtime stage. Running containers as root means a container breakout gives full host access, making non-root users a critical security boundary.
6. **Add HEALTHCHECK instructions.** Define HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:3000/health || exit 1 so orchestrators can detect unhealthy containers and replace them automatically.
7. **Minimize the number of layers.** Combine related RUN commands with && to reduce image layers. Each layer adds metadata overhead and increases pull time. Group package installs into a single RUN instruction and clean up caches in the same layer.
8. **Use .dockerignore to exclude unnecessary files.** Add .git, node_modules, test/, docs/, and local config files to .dockerignore. Without it, the build context transfers unnecessary data and risks leaking sensitive files into the image.
9. **Leverage build arguments for flexibility.** Use ARG NODE_ENV=production to parameterize builds. ARGs in the builder stage control compilation flags without requiring separate Dockerfiles for dev and prod.
10. **Add metadata labels.** Include LABEL org.opencontainers.image.source, version, and description for registry discoverability. Labels help track which commit produced an image and who owns it.

## Output Format
A multi-stage Dockerfile with clearly named build and runtime stages, optimized layer ordering, non-root user configuration, HEALTHCHECK instruction, .dockerignore file, and inline comments explaining each decision.

## Examples

### Example 1: Node.js API Service
**Prompt:** "Create a Dockerfile for our Express API that compiles TypeScript and serves the built output"
Use a builder stage with node:20-alpine to install devDependencies, run tsc, and produce the dist/ folder. The runtime stage copies only dist/ and production node_modules, runs as the node user, and includes a health check on the /health endpoint.

### Example 2: Go Microservice
**Prompt:** "Optimize our Go service Dockerfile, the current image is 1.2GB"
Use golang:1.22-alpine as the builder to compile a static binary with CGO_ENABLED=0. The runtime stage uses gcr.io/distroless/static-debian12 (about 2MB) and copies only the compiled binary. The final image will be under 15MB.

## Advanced Techniques
- **Build cache mounts** -- Use --mount=type=cache,target=/root/.cache/go-build to persist build caches across Docker builds without embedding them in layers
- **Scratch base images** -- For statically compiled Go or Rust binaries, use FROM scratch as the runtime stage for the absolute smallest possible image (just the binary)
- **Multi-platform builds** -- Use docker buildx build --platform linux/amd64,linux/arm64 to produce manifest lists that work on both x86 and ARM hosts
- **Test stage** -- Add an intermediate FROM builder AS test stage that runs unit tests, so the runtime stage is only built if tests pass

## Common Mistakes
- Copying node_modules or build tools into the runtime stage, which bloats the image and expands the attack surface
- Using the latest tag, which makes builds non-reproducible and can silently introduce breaking changes
- Running containers as root in production, giving potential attackers full filesystem access
- Not using .dockerignore, causing the entire .git directory and local secrets to be sent to the build context
- Installing dev dependencies in the runtime stage by forgetting to set NODE_ENV=production before npm ci
` },
  { id: 'docker-compose-dev', name: 'Docker Compose Development', category: 'devops', description: 'Configure Docker Compose for local development with hot reload, service dependencies, and development databases.', tags: ['docker-compose', 'local-dev', 'containers', 'development'], downloads: 5870, badge: 'popular', date: '2026-01-18', content: `---
name: Docker Compose Development
trigger: When setting up Docker Compose for local development environments
version: 1.0.0
---

# Docker Compose Development

## Purpose
Configure Docker Compose for productive local development with hot reload, proper service dependencies, and development databases. The goal is to create environments that mirror production topology so developers can catch integration issues early while maintaining fast feedback loops through volume mounts and auto-reload.

## When to Trigger
- Setting up a new project with multiple services (API, database, cache, worker)
- Onboarding developers who need a reproducible local environment
- Adding a new service or dependency to an existing multi-service project
- Troubleshooting startup ordering or connectivity issues between local containers

## Context Gathering
Before starting, check:
- What services the application depends on (databases, message queues, caches, third-party API mocks)
- Which language/framework each service uses and how its dev server handles hot reload
- Whether developers need to run the full stack or can work on individual services
- What seed data or migrations are required for a functional local environment

## Core Rules

1. **Use volumes for hot reload.** Mount source code as a volume: volumes: ['./src:/app/src']. Use nodemon, air (Go), or framework dev servers for auto-reload. Add an anonymous volume for node_modules to avoid overwriting container-installed dependencies with host copies.
2. **Define service dependencies correctly.** Use depends_on with condition: service_healthy and define healthcheck in dependent services (Postgres: pg_isready, Redis: redis-cli ping). Without health conditions, your API may start before the database is accepting connections.
3. **Use profiles for optional services.** Assign profiles: ['debug'] for profiling tools and ['test'] for test databases. Run docker compose --profile debug up to include them. This keeps the default startup fast and resource-light for everyday development.
4. **Override for environments.** Base compose.yml for shared config, compose.override.yml (auto-loaded) for dev settings, compose.prod.yml for production. Use docker compose -f compose.yml -f compose.prod.yml up to compose configurations. This avoids duplicating service definitions across environments.
5. **Manage data persistence.** Use named volumes for databases (pgdata, mongodata) so data survives container restarts. Provide seed scripts in /docker-entrypoint-initdb.d/ for initial schema and data. Document how to reset data with docker compose down -v.
6. **Use custom networks for service isolation.** Define separate networks (frontend, backend) to control which services can communicate. The API can reach the database on the backend network, but the frontend proxy cannot access the database directly.
7. **Configure resource limits for local development.** Set mem_limit and cpus to prevent a runaway service from consuming all host resources. A leaking test database should not freeze the developer's laptop.
8. **Provide a .env.example template.** Document all required environment variables with example values. Copy to .env for local use. Never commit .env to version control. Compose interpolates ${VAR} from the .env file automatically.
9. **Add a Makefile or task runner for common commands.** Wrap docker compose commands in make targets: make up, make down, make logs, make reset-db. This provides discoverability for new developers and abstracts complex multi-step commands.
10. **Pin service image versions.** Use postgres:16.2-alpine instead of postgres:latest in compose files. Pinned versions prevent unexpected behavior when a new upstream version introduces breaking changes.

## Output Format
Docker Compose configuration with service definitions, volume mounts for hot reload, healthchecks on all infrastructure services, network definitions, environment-specific override files, .env.example template, and a Makefile with common commands.

## Examples

### Example 1: Full-Stack Web Application
**Prompt:** "Set up Docker Compose for our Next.js frontend, Express API, PostgreSQL, and Redis stack"
Define four services with the frontend and API using volume mounts for source code. PostgreSQL gets a healthcheck using pg_isready, Redis uses redis-cli ping. The API depends_on both with condition: service_healthy. A named volume persists pgdata across restarts.

### Example 2: Microservice with Message Queue
**Prompt:** "Add RabbitMQ and a background worker to our existing compose setup"
Add RabbitMQ with the management plugin (ports 5672 and 15672) and a healthcheck using rabbitmqctl status. The worker service depends_on RabbitMQ and shares the same code volume as the API for shared libraries. Use profiles: ['worker'] to make it optional for frontend-only development.

## Advanced Techniques
- **Docker Compose Watch** -- Use the develop.watch configuration in Compose v2.22+ for native file sync and rebuild triggers without manual volume mount configuration
- **Service scaling** -- Use docker compose up --scale worker=3 to test concurrent worker behavior locally without modifying the compose file
- **Tmpfs mounts** -- Use tmpfs: /tmp for temporary data that does not need persistence, improving I/O performance for test databases
- **Init containers pattern** -- Add a one-shot service with depends_on that runs migrations or seeds before the main application starts

## Common Mistakes
- Rebuilding images on every source change instead of using volume mounts, which destroys the fast feedback loop
- Missing healthchecks causing race conditions where the API starts before the database is ready to accept connections
- Hardcoded credentials in compose files instead of using .env files with a .env.example template committed to version control
- Using host networking mode, which creates port conflicts between developers and does not mirror production networking
- Forgetting to add an anonymous volume for node_modules, causing the host's empty directory to overwrite the container's installed dependencies
` },
  { id: 'k8s-deployments', name: 'Kubernetes Deployment Patterns', category: 'devops', description: 'Design Kubernetes deployments with proper resource management, rolling updates, and pod configuration.', tags: ['kubernetes', 'k8s', 'deployments', 'pods'], downloads: 5340, badge: '', date: '2026-01-25', content: `---
name: Kubernetes Deployment Patterns
trigger: When creating Kubernetes deployments or managing pod lifecycles
version: 1.0.0
---

# Kubernetes Deployment Patterns

## Purpose
Design Kubernetes deployments that are reliable, efficient, and maintainable for production workloads. Proper deployment configuration ensures zero-downtime updates, predictable resource consumption, and automatic recovery from failures, which together form the foundation of a stable Kubernetes-based platform.

## When to Trigger
- Creating new Kubernetes Deployment manifests for any service
- Troubleshooting pod evictions, OOM kills, or crash loops in existing deployments
- Preparing for production readiness review of Kubernetes workloads
- Migrating services from VMs or other platforms to Kubernetes

## Context Gathering
Before starting, check:
- What the application's resource consumption profile looks like under normal and peak load (CPU-bound vs memory-bound vs I/O-bound)
- How long the application takes to start up and become ready to serve traffic
- Whether the application handles SIGTERM gracefully for clean shutdown during rolling updates
- What the expected replica count and scaling requirements are for the target environment

## Core Rules

1. **Set resource requests and limits.** Requests guarantee minimum CPU/memory and drive scheduling decisions. Limits cap maximum usage to prevent one pod from starving others. Set requests based on observed p95 usage and limits at 2-3x requests. Missing limits create noisy-neighbor problems across the entire node.
2. **Configure all three probes.** startupProbe for slow-starting apps (prevents premature liveness kills during init). livenessProbe detects deadlocked processes and triggers restarts. readinessProbe gates traffic routing so unhealthy pods do not receive requests. Each probe serves a distinct purpose and all three should be configured.
3. **Use rolling update strategy.** Set maxUnavailable: 0 to ensure no downtime and maxSurge: 1 to add one new pod before removing old. Set minReadySeconds to 10-30 to prevent fast rollouts of broken versions that pass probes briefly, and progressDeadlineSeconds to auto-fail stalled rollouts.
4. **Configure pod disruption budgets.** PDBs ensure minimum available pods during voluntary disruptions like node drains and cluster upgrades. For a 3-replica deployment, set minAvailable: 2 or maxUnavailable: 1 to guarantee availability during maintenance windows.
5. **Use labels and annotations consistently.** Apply standard labels: app.kubernetes.io/name, version, component, part-of, managed-by. Use annotations for non-identifying metadata like config hashes and deployment tools. Consistent labeling enables service routing, monitoring selection, and cost allocation.
6. **Configure graceful shutdown.** Set terminationGracePeriodSeconds to match your application's drain time (default 30s). The application must handle SIGTERM by stopping new work and finishing in-flight requests. Without graceful shutdown, rolling updates drop active connections.
7. **Use pod anti-affinity for high availability.** Configure preferredDuringSchedulingIgnoredDuringExecution anti-affinity to spread replicas across nodes and zones. This prevents a single node failure from taking down all replicas of a service.
8. **Set appropriate security contexts.** Configure runAsNonRoot: true, readOnlyRootFilesystem: true, and drop all capabilities with allowPrivilegeEscalation: false. Pod security contexts are the last line of defense if a container is compromised.
9. **Use topology spread constraints for even distribution.** topologySpreadConstraints distribute pods across zones and nodes more predictably than anti-affinity rules. Set maxSkew: 1 with whenUnsatisfiable: DoNotSchedule for critical services.
10. **Configure preStop hooks for connection draining.** Add a preStop lifecycle hook with a short sleep (5-10 seconds) to allow endpoints to be removed from services before the pod starts shutting down. This eliminates the race condition between endpoint removal and pod termination.

## Output Format
Kubernetes Deployment manifest with resource requests/limits, all three probe types, rolling update strategy, PDB, pod anti-affinity, security context, and an accompanying Service definition. Include comments explaining the rationale for each configuration value.

## Examples

### Example 1: Stateless API Service
**Prompt:** "Create a Kubernetes deployment for our Node.js API that handles 500 requests/second"
Define a Deployment with 3 replicas, resource requests of 250m CPU and 256Mi memory, limits at 500m and 512Mi. Configure a startupProbe on /health with 30s failureThreshold, livenessProbe every 10s, and readinessProbe every 5s. Rolling update with maxUnavailable: 0, maxSurge: 1, minReadySeconds: 15. PDB with minAvailable: 2.

### Example 2: Java Spring Boot Service with Slow Startup
**Prompt:** "Our Java service takes 90 seconds to start and keeps getting killed by Kubernetes"
Configure a startupProbe with failureThreshold: 30 and periodSeconds: 5 (allowing up to 150 seconds for startup). Set initialDelaySeconds: 0 since the startupProbe handles the startup window. The livenessProbe and readinessProbe only begin after the startupProbe succeeds.

## Advanced Techniques
- **VPA (Vertical Pod Autoscaler)** -- Deploy VPA in recommendation mode to get data-driven suggestions for resource requests and limits based on actual usage patterns
- **Pod priority and preemption** -- Assign PriorityClass to critical workloads so they can preempt lower-priority pods when the cluster is resource-constrained
- **Init containers for dependencies** -- Use init containers to wait for database migrations or configuration availability before starting the main container
- **Ephemeral containers for debugging** -- Use kubectl debug to attach ephemeral containers to running pods for live debugging without modifying the deployment spec

## Common Mistakes
- Deploying without resource limits, allowing a single pod to consume an entire node's resources and trigger OOM kills on neighboring pods
- Using liveness probes that check external dependencies like databases, causing cascading restarts when the dependency is slow rather than the pod being unhealthy
- Single-replica deployments for production services, where any pod restart or node failure causes downtime
- Setting liveness probe thresholds too aggressively, causing healthy-but-slow pods to enter restart loops under load
- Forgetting terminationGracePeriodSeconds, causing in-flight requests to be dropped during rolling updates because the pod is killed before connections drain
` },
  { id: 'helm-charts', name: 'Helm Chart Development', category: 'devops', description: 'Create reusable Helm charts with proper templating, values management, and dependency handling.', tags: ['helm', 'kubernetes', 'charts', 'templating'], downloads: 4120, badge: '', date: '2026-02-05', content: `---
name: Helm Chart Development
trigger: When creating or managing Helm charts for Kubernetes deployments
version: 1.0.0
---

# Helm Chart Development

## Purpose
Create reusable, configurable Helm charts that package Kubernetes manifests with proper templating, default values, and documentation. Well-designed charts enable consistent, repeatable deployments across development, staging, and production environments while providing a clean configuration interface for consumers who may not understand the underlying Kubernetes resources.

## When to Trigger
- Packaging a Kubernetes application for reuse across multiple environments or teams
- Converting raw Kubernetes manifests into a parameterized, distributable format
- Building an internal chart library for organizational deployment standards
- Adding Kubernetes infrastructure dependencies (PostgreSQL, Redis, RabbitMQ) as managed sub-charts

## Context Gathering
Before starting, check:
- What Kubernetes resources the application requires (Deployments, Services, ConfigMaps, Ingress, CronJobs, etc.)
- Which values need to differ between environments (replica count, image tag, domain, resource limits)
- Whether the chart will be consumed by other teams or used only internally
- What sub-chart dependencies (databases, caches) should be bundled vs. expected to exist externally

## Core Rules

1. **Structure charts conventionally.** Chart.yaml for metadata, values.yaml for defaults, templates/ for manifests, charts/ for dependencies. Use _helpers.tpl for reusable template snippets (labels, names, selectors). Following conventions makes charts immediately understandable to any Helm user.
2. **Make everything configurable via values.yaml.** Image tag, replica count, resource limits, environment variables, and feature flags should all be parameterized. Use sensible defaults that work for development out of the box. Document every value with comments in values.yaml.
3. **Use template functions for DRY manifests.** Define common labels, selectors, and names in _helpers.tpl. Use include and template to reuse snippets. Leverage Sprig functions for string manipulation, conditionals, and defaults to avoid duplication across templates.
4. **Test charts before deploying.** Run helm template to render locally and inspect output. Use helm lint for validation. Add helm unittest plugin tests for automated verification of rendered output. Test with different value combinations to catch conditional logic errors.
5. **Manage chart dependencies.** Declare sub-charts (PostgreSQL, Redis) in Chart.yaml dependencies. Use condition: to make them optional. Override sub-chart values under their alias key in values.yaml. Run helm dependency update before packaging.
6. **Use named templates for all label sets.** Define standard label sets (app.kubernetes.io/name, version, managed-by) as a named template in _helpers.tpl. Apply them consistently to every resource. Inconsistent labels break service selectors and monitoring queries.
7. **Support Ingress with configurable annotations.** Different Kubernetes clusters use different ingress controllers. Make the ingress class, annotations, and TLS configuration fully parameterizable so the same chart works with nginx, traefik, or ALB controllers.
8. **Include NOTES.txt for post-install instructions.** The templates/NOTES.txt file displays after helm install. Show the service URL, how to get credentials, and any required follow-up steps. This is the first thing users see and sets expectations.
9. **Use semantic versioning for chart releases.** Bump Chart.yaml version on every change. Major version for breaking value changes, minor for new features, patch for fixes. Consumers pin chart versions and need predictable compatibility.
10. **Validate inputs with JSON schema.** Add a values.schema.json to enforce type constraints, required fields, and allowed values. This catches misconfiguration at install time rather than producing broken manifests silently.

## Output Format
A complete Helm chart directory with Chart.yaml, documented values.yaml, _helpers.tpl with named templates, Kubernetes manifests in templates/, NOTES.txt, values.schema.json for validation, and test files for helm unittest.

## Examples

### Example 1: Internal Microservice Chart
**Prompt:** "Create a Helm chart for our Go API service that needs Deployment, Service, Ingress, and HPA"
Define the chart with values for image.repository, image.tag, replicaCount, resources, ingress.enabled, ingress.hosts, and autoscaling.enabled. Use _helpers.tpl for consistent naming and labels. Conditionally render Ingress and HPA based on enabled flags. Include a test that verifies the Service port matches the container port.

### Example 2: Library Chart for Shared Standards
**Prompt:** "We have 15 microservices with nearly identical Kubernetes manifests, help us reduce duplication"
Create a library chart (type: library in Chart.yaml) that defines common templates for Deployment, Service, and Ingress patterns. Each microservice chart declares it as a dependency and calls the library templates with service-specific values, reducing each chart to a values.yaml and a thin template layer.

## Advanced Techniques
- **Helm post-renderers** -- Use kustomize as a post-renderer to apply final patches (like image registry rewriting) without modifying chart templates
- **Chart hooks** -- Use pre-install and pre-upgrade hooks for database migrations with helm.sh/hook annotations, ensuring migrations run before the new version starts
- **Lookup function** -- Use the lookup function to conditionally create resources only if they do not already exist (useful for CRDs and namespaces)
- **OCI registry distribution** -- Push charts to OCI-compliant registries (ECR, GCR, GHCR) with helm push for distribution alongside container images

## Common Mistakes
- Hardcoded values in templates that should come from values.yaml, making the chart unusable for any environment other than the author's
- Complex business logic embedded in templates instead of being extracted to helpers, creating unreadable and unmaintainable Go template spaghetti
- Publishing charts without version bumps, causing consumers to get unexpected changes when they reinstall
- Forgetting to run helm dependency update before packaging, which excludes sub-chart dependencies from the archive
- Not documenting values.yaml entries, forcing consumers to read template source code to understand what each value controls
` },
  { id: 'k8s-operators', name: 'Kubernetes Operator Development', category: 'devops', description: 'Build Kubernetes operators with custom resources for automated application lifecycle management.', tags: ['kubernetes', 'operators', 'crd', 'controller'], downloads: 2340, badge: '', date: '2026-03-20', content: `---
name: Kubernetes Operator Development
trigger: When building Kubernetes operators or custom controllers
version: 1.0.0
---

# Kubernetes Operator Development

## Purpose
Build Kubernetes operators that automate complex application lifecycle management by extending the Kubernetes API with custom resources and controllers. Operators encode operational knowledge into software, replacing manual runbooks with automated reconciliation that continuously ensures desired state, making day-two operations like scaling, backup, and failover self-service and reliable.

## When to Trigger
- Automating a complex application lifecycle that requires more than Helm or Kustomize can express (stateful sets, leader election, backup scheduling)
- Building a platform abstraction that simplifies Kubernetes usage for application teams
- Managing external resources (cloud services, DNS, certificates) through Kubernetes-native APIs
- Encoding operational procedures (database failover, cluster scaling) into automated controllers

## Context Gathering
Before starting, check:
- Whether an existing operator already handles the use case (OperatorHub.io has hundreds of community operators)
- What external systems the operator needs to interact with and their API characteristics (rate limits, eventual consistency)
- What the team's primary language is (Go for Kubebuilder/Operator SDK, Python for kopf, or Ansible for simpler operators)
- What the expected CR lifecycle looks like (creation, updates, scaling events, deletion with cleanup)

## Core Rules

1. **Use a framework.** Operator SDK (Go, Ansible, Helm), Kubebuilder (Go), or kopf (Python) provide scaffolding, code generation, and runtime utilities. Building controllers from scratch means reimplementing leader election, caching, event handling, and retry logic that these frameworks handle correctly.
2. **Design CRDs carefully.** Custom Resource Definitions are your public API contract. Use spec for desired state (what the user wants) and status for observed state (what actually exists). Version CRDs through v1alpha1, v1beta1, v1 progression. Add validation with OpenAPI schema to reject invalid configurations at admission time.
3. **Implement idempotent reconciliation loops.** The controller watches resources and reconciles actual state with desired state. Running reconciliation twice must produce no additional effect. Return RequeueAfter with a delay for in-progress operations rather than polling in a tight loop.
4. **Handle finalizers for cleanup.** Add a finalizer when creating external or child resources. On deletion, clean up those resources (cloud services, DNS records, load balancer entries), then remove the finalizer. Without finalizers, external resources leak and accumulate costs indefinitely.
5. **Use owner references for garbage collection.** Set ownerReferences on all child Kubernetes resources so they are automatically deleted when the parent CR is deleted. This prevents orphaned Deployments, Services, and ConfigMaps from accumulating in the cluster.
6. **Implement status conditions.** Report the operator's progress using standard status conditions (Ready, Progressing, Degraded). Include lastTransitionTime, reason, and message fields. Users and monitoring tools rely on status conditions to understand CR health.
7. **Handle concurrent reconciliation safely.** Use optimistic concurrency with resourceVersion for status updates. Expect conflicts when multiple reconciliation events fire for the same resource. Retry on conflict rather than failing.
8. **Configure RBAC with least privilege.** Generate RBAC rules using framework markers (+kubebuilder:rbac). Grant only the permissions the operator needs. Missing RBAC causes silent failures that are difficult to debug in production.
9. **Add comprehensive logging and metrics.** Log every significant reconciliation action with the resource name and namespace. Expose Prometheus metrics for reconciliation duration, error count, and queue depth. Operators are long-running infrastructure, and observability is essential.
10. **Write integration tests against a real cluster.** Use envtest (provided by controller-runtime) to run a lightweight API server for integration tests. Test the full reconciliation loop including creation, update, and deletion flows. Unit tests alone cannot catch controller-runtime interaction bugs.

## Output Format
Operator project with CRD definitions including OpenAPI validation, controller with idempotent reconciliation loop, finalizer handling, status condition reporting, RBAC configuration, Deployment manifests for the operator itself, and integration tests using envtest.

## Examples

### Example 1: Database Backup Operator
**Prompt:** "Build an operator that schedules automated PostgreSQL backups based on a custom resource"
Define a PostgresBackup CRD with spec fields for schedule (cron expression), retention (days), and target database connection. The controller creates CronJobs for backup execution, monitors completion, enforces retention by deleting old backup resources, and reports status conditions for last backup time and success/failure.

### Example 2: Multi-Tenant Application Operator
**Prompt:** "Create an operator that provisions isolated environments per tenant with their own namespace, database, and ingress"
Define a TenantEnvironment CRD. The reconciler creates a namespace, deploys a PostgreSQL instance via a sub-CR, configures network policies for isolation, sets up an Ingress with the tenant's subdomain, and manages the full lifecycle including teardown via finalizers when the tenant CR is deleted.

## Advanced Techniques
- **Webhook admission controllers** -- Add validating and mutating webhooks to enforce business rules and inject defaults at admission time, before resources reach the reconciler
- **Leader election** -- Enable leader election so only one operator replica actively reconciles, while others stand by for failover, preventing duplicate work
- **Watch predicates** -- Use event predicates to filter which resource changes trigger reconciliation, reducing unnecessary reconciliation cycles for irrelevant field updates
- **Dynamic watches** -- Add or remove watches at runtime based on CR configuration, allowing the operator to adapt to new resource types without redeployment

## Common Mistakes
- Reconciliation loops that make external API calls without rate limiting, leading to API throttling or account suspension under high CR counts
- Missing RBAC permissions causing the operator to fail silently with unauthorized errors that only appear in operator logs
- Not handling concurrent reconciliation of the same resource, causing race conditions and conflicting updates to child resources
- Tight reconciliation loops without backoff that consume excessive CPU and API server resources when external dependencies are unavailable
- Updating status in every reconciliation pass regardless of changes, causing unnecessary watch events and triggering cascading reconciliations
` },
  { id: 'github-actions-ci', name: 'GitHub Actions CI/CD', category: 'devops', description: 'Build efficient CI/CD pipelines with GitHub Actions using caching, matrix builds, and reusable workflows.', tags: ['github-actions', 'ci-cd', 'automation', 'workflows'], downloads: 7810, badge: 'popular', date: '2026-01-05', content: `---
name: GitHub Actions CI/CD
trigger: When creating or optimizing GitHub Actions workflows
version: 1.0.0
---

# GitHub Actions CI/CD

## Purpose
Build efficient, reliable CI/CD pipelines with GitHub Actions that provide fast feedback on pull requests and safe, automated deployments to production. Well-designed workflows use caching, parallel jobs, and reusable patterns to minimize build times while maintaining thorough testing, so developers get results in minutes rather than waiting through unnecessary sequential steps.

## When to Trigger
- Setting up CI/CD for a new repository or migrating from another CI system (Jenkins, CircleCI, Travis)
- Optimizing slow GitHub Actions workflows that take more than 10 minutes
- Creating organization-wide reusable workflows for standardized CI/CD patterns
- Adding deployment automation with environment protection and approval gates

## Context Gathering
Before starting, check:
- What languages and build tools the project uses (determines caching and setup actions)
- Whether the project needs multi-platform or multi-version testing (matrix strategy)
- What deployment targets exist (AWS, GCP, Kubernetes, Vercel) and their authentication methods
- Whether other repositories in the organization need similar workflows (reusable workflow candidates)

## Core Rules

1. **Cache dependencies aggressively.** Use actions/cache or setup-* actions with built-in caching. Cache node_modules (keyed on hash of package-lock.json), pip packages, and Go modules. Caching saves 30-60 seconds per run and compounds across hundreds of daily workflow executions.
2. **Use matrix strategies for cross-platform/version testing.** Configure matrix strategy with os: [ubuntu, macos] and node-version: [18, 20]. Set fail-fast: false to see all failures instead of canceling on the first. Limit the matrix to versions you actually support in production.
3. **Create reusable workflows.** Extract common CI steps into reusable workflows using the workflow_call trigger. Share across repositories through a central .github repository. Accept inputs and secrets for customization so every repo does not reinvent the same pipeline.
4. **Separate CI and CD jobs.** CI (test, lint, build) runs on every PR. CD (deploy) runs only on main merge with environment protection rules requiring approval. Use needs: for job dependencies and concurrency groups to prevent parallel deploys that could cause inconsistent state.
5. **Secure secrets and permissions.** Use environment secrets for deployment credentials with required reviewers. Set minimum permissions with the permissions: key at workflow and job level. Use OIDC for cloud provider auth to eliminate long-lived secrets entirely.
6. **Use path filters to skip irrelevant pipelines.** Add paths and paths-ignore filters so documentation changes do not trigger a full test suite. Use dorny/paths-filter for per-job path filtering when different directories need different pipeline stages.
7. **Set timeout-minutes on every job.** Without timeouts, a hung test or flaky integration can consume runner minutes indefinitely. Set timeout-minutes: 15 for typical CI jobs and timeout-minutes: 30 for deployment jobs as safe upper bounds.
8. **Use composite actions for shared steps.** When multiple workflows need the same sequence of 3-5 steps (checkout, setup, install), extract them into a composite action. Composite actions are simpler than reusable workflows for step-level reuse.
9. **Pin action versions with SHA.** Use actions/checkout@abcdef123 instead of actions/checkout@v4. Tag-based references can be overwritten with malicious code. SHA pinning with Dependabot for updates provides security without maintenance burden.
10. **Add status checks and branch protection.** Require CI jobs to pass before merging via branch protection rules. Use the required_status_checks setting. This prevents broken code from reaching the main branch regardless of reviewer oversight.

## Output Format
GitHub Actions workflow YAML with named jobs, dependency caching, matrix strategy, path filters, timeout settings, environment protection rules, deployment steps with OIDC authentication, and concurrency group configuration.

## Examples

### Example 1: Full-Stack Application CI/CD
**Prompt:** "Set up GitHub Actions for our monorepo with a React frontend and Node.js API"
Create a CI workflow with path filters: frontend tests run only on src/frontend/** changes, API tests on src/api/** changes. Use a matrix for Node 18 and 20. Cache node_modules per workspace. Add a CD workflow that deploys frontend to Vercel and API to AWS ECS on main merge, with a staging environment (auto-deploy) and production environment (requires approval).

### Example 2: Open Source Library with Publishing
**Prompt:** "Create a CI pipeline that tests on multiple Node versions and auto-publishes to npm on release tags"
Use matrix strategy for Node 18, 20, and 22 on ubuntu-latest. Run lint, typecheck, and test in parallel jobs. On tag push matching v*, build and publish to npm using the NPM_TOKEN secret from a release environment. Generate release notes automatically with the github-changelog-generator action.

## Advanced Techniques
- **Concurrency groups with cancel-in-progress** -- Use concurrency: { group: ci-\\$\\{\\{ github.ref \\}\\}, cancel-in-progress: true } to cancel stale PR runs when new commits are pushed, saving runner minutes
- **Workflow dispatch for manual triggers** -- Add workflow_dispatch with input parameters for ad-hoc actions like manual deploys to specific environments or database migrations
- **Artifacts for cross-job sharing** -- Use actions/upload-artifact and download-artifact to pass build outputs between jobs without rebuilding
- **Self-hosted runners** -- Use self-hosted runners for jobs that need access to private networks, specialized hardware, or faster build times than GitHub-hosted runners provide

## Common Mistakes
- Running the entire pipeline on every commit without path filters, wasting runner minutes on irrelevant changes
- Storing secrets in workflow files or echoing them in log output, exposing credentials in pull request logs
- Long-running workflows without timeout-minutes, allowing hung processes to consume runner minutes indefinitely
- Using latest tags for actions (actions/checkout@main) instead of pinned versions, creating supply chain security risks
- Not using concurrency groups for deployment jobs, allowing parallel deploys to the same environment that race and produce inconsistent state
` },
  { id: 'gitlab-ci', name: 'GitLab CI Pipeline Design', category: 'devops', description: 'Design GitLab CI/CD pipelines with proper stages, caching, and environment-specific deployment flows.', tags: ['gitlab-ci', 'ci-cd', 'pipelines', 'devops'], downloads: 3960, badge: '', date: '2026-02-12', content: `---
name: GitLab CI Pipeline Design
trigger: When creating or optimizing GitLab CI/CD pipelines
version: 1.0.0
---

# GitLab CI Pipeline Design

## Purpose
Design efficient GitLab CI/CD pipelines with proper stage organization, caching, artifacts, and environment management. GitLab CI integrates deeply with the GitLab platform, providing built-in security scanning, environment tracking, and deployment dashboards that external CI systems require plugins to achieve. Well-structured pipelines leverage these native features for comprehensive DevOps workflows.

## When to Trigger
- Creating CI/CD pipelines for projects hosted on GitLab (SaaS or self-managed)
- Migrating pipelines from Jenkins, CircleCI, or GitHub Actions to GitLab CI
- Optimizing slow GitLab CI pipelines that exceed 15 minutes for standard CI jobs
- Implementing security scanning and compliance pipelines using GitLab's built-in templates

## Context Gathering
Before starting, check:
- Whether the project uses GitLab SaaS (shared runners) or self-managed (custom runners) and what runner tags are available
- What GitLab tier the project has (Free, Premium, Ultimate) since security scanning features vary by tier
- Whether the organization has existing CI templates or include files that should be reused
- What deployment targets and environments the project needs (staging, production, review apps)

## Core Rules

1. **Structure stages logically.** Define stages: [build, test, security, deploy-staging, deploy-production]. Jobs in the same stage run in parallel automatically. Use needs: for DAG-based pipelines that bypass strict stage ordering when job dependencies allow earlier execution.
2. **Cache and artifact properly.** Cache is for dependencies (node_modules, .pip) that persist across pipeline runs. Artifacts are for build outputs (dist/, binaries) that pass between jobs in the same pipeline. Set cache policy: pull-push for jobs that update the cache and pull for jobs that only consume it.
3. **Use rules: instead of only/except.** The rules: keyword provides if/when/changes conditions and replaces the deprecated only/except syntax. Example: deploy only when branch is main AND changes are in src/. Use workflow:rules to control whether the entire pipeline runs at all.
4. **Leverage GitLab environments.** Define environment: name and url for deployment jobs to enable GitLab's deployment tracking dashboard. Use environment stops for automatic cleanup of review apps. Protected environments require approval from designated reviewers before deployment proceeds.
5. **Include templates for reuse.** Use include: with local, remote, or project template files for shared CI logic. GitLab provides built-in templates for SAST, dependency scanning, and container scanning. Create project-level .gitlab-ci includes for consistency across related repositories.
6. **Use DAG pipelines with needs: for speed.** The needs: keyword creates directed acyclic graph dependencies between jobs, allowing downstream jobs to start as soon as their specific dependencies complete rather than waiting for the entire previous stage. This can reduce pipeline duration by 30-50%.
7. **Configure cache keys correctly.** Use cache:key:files with lock file paths (package-lock.json, Gemfile.lock) to create cache keys tied to dependency versions. Cache invalidates only when dependencies actually change, maximizing hit rates.
8. **Set artifact expiry on all artifacts.** Use artifacts:expire_in: 1 week for CI artifacts and never for release artifacts. Without expiry, artifacts accumulate and consume GitLab storage quotas rapidly, eventually blocking new pipelines.
9. **Use extends: for job inheritance.** Define hidden jobs (starting with .) as templates and use extends: .template-name to inherit configuration. This reduces duplication without the complexity of includes for project-internal reuse.
10. **Implement review apps for merge requests.** Use dynamic environments with environment: name: review/$CI_MERGE_REQUEST_IID to deploy temporary preview environments per merge request. Configure on_stop to automatically clean up when the MR is merged or closed.

## Output Format
A .gitlab-ci.yml file with stage definitions, job configurations using rules: and needs:, dependency caching with proper keys, artifact definitions with expiry, environment deployments, include references for security scanning, and extends: for job inheritance.

## Examples

### Example 1: Monorepo with Multiple Services
**Prompt:** "Create a GitLab CI pipeline for our monorepo with frontend, API, and worker services"
Use rules:changes to trigger jobs only when relevant directories change. Define parallel test jobs per service with needs: pointing to service-specific build jobs. Use extends: .deploy-template with per-service variable overrides for DRY deployment configuration. Add review apps for the frontend service.

### Example 2: Compliance-Required Pipeline
**Prompt:** "Set up GitLab CI with mandatory SAST, dependency scanning, and approval gates for production"
Include GitLab's built-in SAST and dependency scanning templates. Add a manual approval gate job in the deploy-production stage with environment protection. Use rules: to ensure security scanning jobs always run regardless of path changes. Store scan results as artifacts for audit trails.

## Advanced Techniques
- **Parent-child pipelines** -- Use trigger:include to spawn child pipelines for monorepo subdirectories, keeping the parent pipeline clean and allowing independent pipeline definitions per service
- **Merge train** -- Enable merge trains to test MRs in sequence with their expected merge result, catching integration conflicts before they reach the main branch
- **Pipeline subscriptions** -- Use trigger:project to subscribe to upstream pipeline completion, enabling cross-project deployment orchestration
- **Custom CI/CD variables** -- Use CI/CD variable scopes (protected, masked, environment-specific) to manage secrets per environment without duplicating pipeline logic

## Common Mistakes
- Jobs without proper rules that run unnecessarily on every pipeline, wasting runner capacity and slowing merge request feedback
- Large artifacts without expiry that consume storage quotas within weeks, eventually blocking new pipelines from running
- Manual deployment jobs without environment protection, allowing any developer to deploy to production without approval
- Using only/except instead of rules, losing access to advanced conditions and creating inconsistent pipeline behavior
- Cache keys that are too broad or too narrow, either causing constant cache misses or sharing incompatible caches between branches
` },
  { id: 'jenkins-pipelines', name: 'Jenkins Pipeline Design', category: 'devops', description: 'Build Jenkins pipelines with declarative syntax, shared libraries, and proper agent management.', tags: ['jenkins', 'ci-cd', 'pipelines', 'groovy'], downloads: 3540, badge: '', date: '2026-02-20', content: `---
name: Jenkins Pipeline Design
trigger: When creating or maintaining Jenkins pipelines
version: 1.0.0
---

# Jenkins Pipeline Design

## Purpose
Build maintainable Jenkins pipelines using declarative syntax, shared libraries, and proper credential management. Jenkins remains the most flexible CI/CD system for enterprises with complex build requirements, on-premises infrastructure, or legacy integrations. Well-designed pipelines leverage its ecosystem while avoiding the maintenance pitfalls of unconstrained Groovy scripting.

## When to Trigger
- Creating or refactoring Jenkinsfiles for existing Jenkins infrastructure
- Building shared libraries to standardize CI/CD patterns across an organization's Jenkins instance
- Migrating from freestyle jobs to pipeline-as-code for version control and reproducibility
- Configuring Jenkins for environments where SaaS CI/CD solutions are not permitted (air-gapped, compliance-restricted)

## Context Gathering
Before starting, check:
- Whether the Jenkins instance has specific plugins installed (Docker, Kubernetes, Blue Ocean, Credentials Binding)
- What agents are available and their labels (Docker-capable, specific OS, GPU-equipped)
- Whether the organization has existing shared libraries that should be reused
- What credential types are configured in the Jenkins Credentials store (SSH keys, API tokens, username/password)

## Core Rules

1. **Use declarative pipeline syntax.** The pipeline { agent, stages, post } structure is more readable and maintainable than scripted pipelines. Use script {} blocks only when declarative syntax cannot express the logic. Keep the Jenkinsfile in the repository root for pipeline-as-code.
2. **Create shared libraries.** Extract common pipeline logic into a shared library with vars/ for custom pipeline steps and src/ for Groovy classes. Load with @Library('my-lib') _. Version the library with tags and test it independently so updates do not break consuming pipelines.
3. **Manage agents properly.** Use Docker agents for reproducible builds: agent { docker { image 'node:20' } }. Label agents for specific workloads (gpu, large-memory). Use the Kubernetes plugin for dynamic agent provisioning that scales to zero when idle.
4. **Handle credentials securely.** Use the Jenkins Credentials store for all secrets. Access credentials with withCredentials() binding blocks. Never print credentials in console output and use credential IDs rather than values in pipeline code. Scope credentials to specific folders or pipelines.
5. **Implement proper post-build actions.** Use post { always { cleanWs() }, success { notify() }, failure { alert() } } to ensure artifacts are archived, test reports are published (junit), and the workspace is cleaned regardless of build outcome.
6. **Use parallel stages for speed.** Wrap independent stages in a parallel block to execute them concurrently. Test, lint, and security scan can run simultaneously. Combined with proper agent allocation, this can halve pipeline duration.
7. **Set timeouts on every pipeline.** Add options { timeout(time: 30, unit: 'MINUTES') } at the pipeline level and per-stage where appropriate. Without timeouts, a hung build blocks the agent indefinitely and the team does not discover it until they need the agent.
8. **Use stash/unstash for cross-agent artifact sharing.** When different stages run on different agents, stash compiled artifacts in one stage and unstash in the next. This is lighter than archiving artifacts and avoids rebuilding.
9. **Implement input steps for manual approval.** Use input message: 'Deploy to production?' with submitter restrictions for deployment gates. Place the input step outside the agent block to avoid holding an agent while waiting for human approval.
10. **Configure build retention.** Use options { buildDiscarder(logRotator(numToKeepStr: '20')) } to limit stored builds. Without retention, Jenkins accumulates build history and artifacts that consume disk and slow down the UI.

## Output Format
A declarative Jenkinsfile with named stages, parallel execution blocks, Docker or Kubernetes agents, credential binding, input approval gates, timeout configuration, post-build actions, and shared library integration.

## Examples

### Example 1: Multi-Environment Deployment Pipeline
**Prompt:** "Create a Jenkins pipeline that builds, tests, deploys to staging, waits for approval, then deploys to production"
Define stages: Build (Docker agent, compile and test), Deploy-Staging (use withCredentials for AWS creds, deploy via Helm), Approval (input step outside agent block with submitter: 'release-managers'), Deploy-Production (same deploy logic with production parameters). Post block sends Slack notifications on success and failure.

### Example 2: Shared Library for Microservice Pipelines
**Prompt:** "We have 20 Java microservices with nearly identical Jenkinsfiles, help us centralize"
Create a shared library with a vars/microservicePipeline.groovy that accepts parameters (service name, JDK version, deploy targets). Each microservice's Jenkinsfile reduces to three lines: load the library, call microservicePipeline(name: 'user-service', jdk: '21'). The library handles build, test, Sonar scan, Docker build, and deployment.

## Advanced Techniques
- **Replay for debugging** -- Use Jenkins Replay to modify a pipeline temporarily without committing, useful for debugging Groovy logic in shared libraries
- **Matrix builds** -- Use the matrix directive for cross-platform/version testing similar to GitHub Actions, with axes for OS and language version combinations
- **Pipeline durability settings** -- Set options { durabilityHint('PERFORMANCE_OPTIMIZED') } for non-critical pipelines to reduce I/O overhead from checkpoint persistence
- **Folder-level shared libraries** -- Scope shared libraries to Jenkins folders rather than globally, allowing different teams to use different library versions

## Common Mistakes
- Using scripted pipeline syntax when declarative suffices, creating hard-to-maintain Groovy spaghetti that only the original author understands
- Hardcoded credentials in Jenkinsfile that are visible in version control, violating security policy and requiring credential rotation
- Long-running builds without timeout configuration that block agents indefinitely when tests hang or deployments stall
- Holding agents during input steps by placing the input inside an agent block, wasting agent capacity while waiting for human approval
- Not cleaning the workspace in post { always {} }, causing disk exhaustion on build agents and stale artifact interference between builds
` },
  { id: 'terraform-modules', name: 'Terraform Module Design', category: 'devops', description: 'Create reusable Terraform modules with proper input/output design, state management, and versioning.', tags: ['terraform', 'iac', 'modules', 'cloud'], downloads: 5680, badge: 'popular', date: '2026-01-12', content: `---
name: Terraform Module Design
trigger: When creating Terraform modules or infrastructure as code
version: 1.0.0
---

# Terraform Module Design

## Purpose
Create reusable, composable Terraform modules that encapsulate infrastructure patterns with clean interfaces, proper variable definitions, outputs, and documentation. Well-designed modules let teams provision complex infrastructure by setting a few values rather than understanding hundreds of resource attributes, while enforcing organizational standards for security, tagging, and naming conventions.

## When to Trigger
- Creating infrastructure that will be replicated across environments (dev, staging, production)
- Encapsulating a cloud architecture pattern (VPC, ECS cluster, RDS) that multiple teams need
- Refactoring a monolithic Terraform configuration into composable, testable components
- Building an internal module registry to standardize infrastructure provisioning across the organization

## Context Gathering
Before starting, check:
- What cloud resources the module needs to manage and their interdependencies
- Which values must differ between environments vs. which should be constant (organizational standards)
- Whether consumers will use the module via a registry, Git source, or local paths
- What provider versions the module needs to support and whether provider configuration should be inherited

## Core Rules

1. **Follow standard module structure.** Use main.tf for resources, variables.tf for inputs, outputs.tf for outputs, and versions.tf for provider constraints. Add locals.tf for computed values and data.tf for data sources. Following conventions makes modules immediately navigable for any Terraform user.
2. **Design narrow, composable modules.** One module per infrastructure concern (VPC, ECS cluster, RDS instance). Compose modules in root configurations. Avoid mega-modules that create 50+ resources because they become difficult to understand, test, and refactor.
3. **Validate inputs thoroughly.** Use variable validation blocks to catch misconfigurations before apply: validation { condition = length(var.name) > 0, error_message = "Name cannot be empty" }. Set type constraints and provide sensible defaults where appropriate to reduce required configuration.
4. **Output everything consumers need.** Output IDs, ARNs, endpoints, connection strings, and security group IDs. Consumers should never need data sources to look up resources your module created. Missing outputs force workarounds that break module encapsulation.
5. **Version modules with semantic versioning.** Use git tags (v1.0.0) for module versions. Source modules with version constraints: source = "git::https://..." with version = "~> 1.0". Breaking changes to variables or outputs must increment the major version to prevent consumer breakage.
6. **Use consistent naming and tagging.** Accept a common tags variable and merge module-specific tags. Apply a naming convention (project-environment-component) to all resources. Consistent naming enables cost allocation, monitoring, and incident response across the organization.
7. **Write a comprehensive README with examples.** Document every variable with description, type, default, and example values. Include a complete usage example in the README that consumers can copy-paste. The README is the module's primary interface documentation.
8. **Use moved blocks for safe refactoring.** When renaming resources within a module, add moved { from = aws_instance.old to = aws_instance.new } to prevent Terraform from destroying and recreating resources. This makes module updates safe for consumers.
9. **Keep modules provider-agnostic where possible.** Do not hardcode provider configuration (region, profile, assume_role) inside modules. Accept provider configuration from the caller via required_providers in versions.tf. This allows the same module to work across accounts and regions.
10. **Use preconditions and postconditions.** Add lifecycle preconditions to validate runtime data (e.g., AMI exists in the target region) and postconditions to verify resource creation (e.g., endpoint is reachable). These catch issues that static validation cannot detect.

## Output Format
A Terraform module directory with variables.tf (typed, validated, documented inputs), main.tf (resources with consistent naming and tagging), outputs.tf (all consumer-needed values), versions.tf (provider constraints), locals.tf (computed values), README.md with usage examples, and example/ directory with a working root configuration.

## Examples

### Example 1: VPC Module with Public/Private Subnets
**Prompt:** "Create a reusable Terraform module for our standard VPC with public and private subnets across 3 AZs"
Define variables for CIDR block, environment name, number of AZs, and tags. Create the VPC, public subnets, private subnets, NAT gateway, route tables, and flow logs. Output VPC ID, subnet IDs (public and private lists), NAT gateway IP, and route table IDs. Validate that the CIDR block is a valid /16 or /20 range.

### Example 2: RDS Module with Multi-AZ and Monitoring
**Prompt:** "Build a Terraform module for RDS PostgreSQL that enforces our security standards"
Accept variables for instance class, storage, engine version, and backup retention. Enforce encryption at rest, multi-AZ deployment, and private subnet placement. Create the parameter group, subnet group, security group, and CloudWatch alarms. Output the endpoint, reader endpoint, and security group ID.

## Advanced Techniques
- **Module composition pattern** -- Create a root module that composes networking, compute, and database modules together with cross-module references, providing a single-command infrastructure stack
- **Feature flags with count/for_each** -- Use variables like enable_monitoring = true to conditionally create resource groups within the module without requiring separate module variants
- **Dynamic blocks** -- Use dynamic blocks to create variable numbers of ingress rules, tags, or configuration items from input variables, avoiding repetitive resource definitions
- **Terraform test framework** -- Use terraform test (built-in since Terraform 1.6) to write .tftest.hcl files that provision, validate, and destroy module infrastructure automatically

## Common Mistakes
- Hardcoded values for region, account ID, or environment name that should be variables, making the module unusable outside the author's specific context
- Modules without outputs that force consumers to use data sources for resource lookup, breaking the abstraction the module is supposed to provide
- Provider configuration inside modules that conflicts with the caller's provider setup, causing authentication errors and region mismatches
- No version constraints on modules, allowing consumers to accidentally pull breaking changes when they run terraform init
- Creating mega-modules with 50+ resources that are impossible to test incrementally and have blast radius equal to the entire infrastructure
` },
  { id: 'terraform-state', name: 'Terraform State Management', category: 'devops', description: 'Manage Terraform state safely with remote backends, state locking, and workspace strategies.', tags: ['terraform', 'state', 'backend', 's3'], downloads: 4280, badge: '', date: '2026-02-01', content: `---
name: Terraform State Management
trigger: When configuring Terraform state backends or managing state files
version: 1.0.0
---

# Terraform State Management

## Purpose
Manage Terraform state files safely to prevent corruption, conflicts, and security exposure. State files are the source of truth for what Terraform manages, containing resource mappings and often sensitive data like database passwords and private keys. Proper state management with remote backends, locking, and encryption is essential for any team using Terraform beyond single-person projects.

## When to Trigger
- Setting up Terraform for a new project or team that needs collaborative infrastructure management
- Migrating from local state to remote backends for team collaboration
- Splitting a monolithic state file into smaller, safer blast-radius segments
- Troubleshooting state locking conflicts, state drift, or corruption issues

## Context Gathering
Before starting, check:
- What cloud provider is in use and which remote backend options are available (S3/DynamoDB, GCS, Azure Blob, Terraform Cloud)
- How many engineers will be running Terraform concurrently and from where (local machines, CI/CD pipelines, both)
- Whether the existing state contains sensitive values that need encryption and access control
- What the current infrastructure segmentation looks like and whether a single state covers too many resources

## Core Rules

1. **Always use remote state backends.** S3 + DynamoDB (AWS), GCS (GCP), Azure Blob, or Terraform Cloud. Never commit state files to git — they contain secrets in plaintext. Remote state enables collaboration, locking, encryption, and versioning that local files cannot provide.
2. **Enable state locking.** Use DynamoDB for S3 backend or native locking for GCS and Terraform Cloud. State locking prevents concurrent terraform apply operations from corrupting the state file by serializing access. Locks are acquired automatically and released on completion or error.
3. **Encrypt state at rest and in transit.** State contains sensitive data including passwords, private keys, and IP addresses. Enable SSE (server-side encryption) on the S3 bucket with a KMS key. Require HTTPS for all state access. Restrict bucket access with IAM policies to authorized operators only.
4. **Split state by blast radius.** Maintain separate state files for networking, compute, databases, and monitoring. A bad terraform apply to compute should not risk destroying the VPC or database. Use terraform_remote_state data sources to reference outputs across state boundaries.
5. **Use workspaces or directory structure for environments.** A directory structure (envs/prod, envs/staging) with separate state files is the most explicit and safest approach. Workspaces share the same backend and can be confused. Terragrunt provides DRY multi-environment configurations with separate state per environment.
6. **Enable state versioning for recovery.** Enable S3 bucket versioning on the state bucket. If state is corrupted by a failed apply, you can roll back to a previous version. Without versioning, a corrupted state may require manual reconstruction from cloud provider APIs.
7. **Restrict state access with IAM policies.** Not every developer needs write access to production state. Use IAM policies to grant read-only state access for plan operations and write access only for CI/CD pipelines or senior engineers. This prevents accidental production changes.
8. **Use terraform state commands, never manual edits.** Use terraform state mv to rename resources, terraform state rm to remove resources from management, and terraform import to bring existing resources under management. Manual state file edits risk JSON corruption and resource orphaning.
9. **Audit state access.** Enable CloudTrail (AWS) or audit logging on the state bucket. Know who accessed or modified state and when. This is essential for compliance and for investigating unexpected infrastructure changes.
10. **Automate state backup.** Beyond S3 versioning, consider cross-region replication for the state bucket. State is the single most critical file in your infrastructure-as-code workflow. Losing state means losing the mapping between your code and real resources.

## Output Format
Terraform backend configuration with S3/DynamoDB setup, encryption settings, IAM policies for state access, environment separation strategy using directory structure or workspaces, and documented procedures for state import, migration, and recovery.

## Examples

### Example 1: AWS S3 Backend Setup
**Prompt:** "Set up Terraform remote state with S3 and DynamoDB for our team of 8 engineers"
Create an S3 bucket with versioning, SSE-KMS encryption, and a bucket policy restricting access to the infrastructure team's IAM role. Create a DynamoDB table for state locking with LockID as the partition key. Configure the backend block with encrypt = true, dynamodb_table, and kms_key_id. Add IAM policies granting plan-only access to developers and full access to the CI pipeline role.

### Example 2: State Migration and Splitting
**Prompt:** "Our single Terraform state has 200 resources and applies take 10 minutes, help us split it"
Identify logical boundaries (networking, compute, data, monitoring) and create separate root modules for each. Use terraform state mv -state-out=networking.tfstate to migrate resources. Configure terraform_remote_state data sources for cross-state references (VPC ID from networking state referenced by compute state). Each state now has a 50-resource blast radius instead of 200.

## Advanced Techniques
- **State import blocks** -- Use the import block (Terraform 1.5+) to declaratively import existing cloud resources into management without running terraform import commands manually
- **Terraform Cloud workspaces** -- Use Terraform Cloud or Enterprise for managed state with built-in locking, encryption, RBAC, run history, and cost estimation without self-managing S3 buckets
- **Terragrunt for multi-environment state** -- Use Terragrunt to generate backend configuration per environment automatically, ensuring every environment gets an isolated state file with consistent naming
- **Partial backend configuration** -- Use -backend-config flags to pass sensitive backend values (bucket name, region) at init time rather than hardcoding them in backend blocks

## Common Mistakes
- Local state files in team environments that cause merge conflicts, lost changes, and have no locking to prevent concurrent corruption
- A single state file for all infrastructure where a bad apply to a monitoring resource can destroy the production database due to shared blast radius
- Manually editing state JSON files that breaks internal consistency and can orphan real cloud resources or cause duplicate resource creation
- No versioning on the state bucket, making recovery from a corrupted apply impossible without manual cloud API reconstruction
- Granting all developers full write access to production state, where a mistaken terraform destroy from a local machine can delete production infrastructure
` },
  { id: 'ansible-playbooks', name: 'Ansible Playbook Design', category: 'devops', description: 'Write idempotent Ansible playbooks with proper role structure, variable management, and testing.', tags: ['ansible', 'configuration-management', 'automation', 'playbooks'], downloads: 3670, badge: '', date: '2026-02-15', content: `---
name: Ansible Playbook Design
trigger: When writing Ansible playbooks or roles for configuration management
version: 1.0.0
---

# Ansible Playbook Design

## Purpose
Write idempotent Ansible playbooks that configure infrastructure reliably and repeatably across any number of servers. Properly structured roles, variable management, and testing ensure that configuration changes are safe, auditable, and can be applied to hundreds of servers with confidence that the outcome is identical every time.

## When to Trigger
- Configuring servers or VMs that require software installation, service configuration, or security hardening
- Creating reusable configuration management roles for organizational standards (base OS, monitoring agent, logging)
- Automating multi-step server provisioning workflows that were previously done manually via SSH
- Migrating from shell scripts or manual runbooks to version-controlled, testable automation

## Context Gathering
Before starting, check:
- What operating systems and versions the target hosts run (Debian/Ubuntu, RHEL/CentOS, Amazon Linux)
- Whether Ansible is connecting via SSH keys, and if a bastion/jump host is needed for access
- What existing roles the organization maintains internally or uses from Ansible Galaxy
- Whether secrets (passwords, API keys, certificates) need to be managed and how they are currently stored

## Core Rules

1. **Use roles for reusability.** Structure roles as roles/webserver/{tasks,handlers,templates,defaults,vars,meta}/main.yml. Roles are reusable across playbooks and inventories. Use ansible-galaxy init for scaffolding. Publish shared roles to Galaxy or an internal repository for organization-wide reuse.
2. **Ensure idempotency in every task.** Running a playbook twice should produce zero changes on the second run. Use declarative modules (apt, copy, template, user) instead of shell/command. When shell is necessary, add creates: or changed_when: to report state correctly and prevent unnecessary re-execution.
3. **Manage variables with proper precedence.** Use defaults/main.yml for overridable defaults, vars/main.yml for role internals, and group_vars/host_vars for inventory-specific values. Understanding the 22-level variable precedence hierarchy is essential to predicting which value wins when the same variable is set in multiple places.
4. **Use handlers for service restarts.** Notify handlers from tasks with notify: restart nginx. Handlers run once at the end of the play regardless of how many tasks trigger them, preventing unnecessary service interruptions. Use listen for grouping related handlers.
5. **Test with Molecule.** Use Molecule for role testing with Docker or Vagrant drivers. Write verify.yml to assert the desired state is achieved. Test multiple scenarios (default, with_ssl, clustered) to cover configuration variants. Run Molecule in CI on every change.
6. **Use tags for selective execution.** Tag tasks and roles (tags: [packages, security, monitoring]) so operators can run subsets with --tags or --skip-tags. Without tags, even a minor configuration change requires running the entire playbook against all hosts.
7. **Encrypt secrets with ansible-vault.** Use ansible-vault encrypt_string for inline secrets or ansible-vault encrypt for entire files. Store the vault password in a file excluded from version control or use a password manager integration. Never commit plaintext secrets.
8. **Use block/rescue for error handling.** Wrap risky tasks in block/rescue/always structures to handle failures gracefully. The rescue section can roll back changes or notify operators, and always ensures cleanup runs regardless of task success.
9. **Limit blast radius with serial and max_fail_percentage.** Set serial: 5 to apply changes to 5 hosts at a time instead of all simultaneously. Set max_fail_percentage: 10 to abort the play if more than 10% of hosts fail, preventing a bad configuration from propagating to the entire fleet.
10. **Use Jinja2 templates for complex configuration.** Place configuration files in templates/ as .j2 files with variable substitution. Validate generated config with a task (nginx -t, apachectl configtest) immediately after deploying the template to catch syntax errors before service restart.

## Output Format
Ansible playbook with role directory structure, defaults and vars files, Jinja2 templates, handlers for service management, group_vars/host_vars for environment configuration, ansible-vault encrypted secrets, and Molecule test scenarios with verification assertions.

## Examples

### Example 1: Web Server Role with SSL
**Prompt:** "Create an Ansible role to configure Nginx with Let's Encrypt SSL on Ubuntu servers"
Define defaults for domain name, SSL email, and Nginx settings. Tasks install Nginx and Certbot, deploy the Nginx config template with SSL parameters, run certbot for certificate issuance, and set up a cron job for renewal. Handlers restart Nginx when the config changes. Molecule tests verify Nginx is running and responds on HTTPS.

### Example 2: Security Hardening Playbook
**Prompt:** "Write an Ansible playbook that applies CIS benchmark hardening to all our Linux servers"
Create a hardening role with tags for each section: ssh (disable root login, key-only auth), firewall (UFW with default deny), packages (remove unnecessary packages, enable auto-updates), audit (configure auditd rules), and filesystem (mount options, permissions). Apply with serial: 3 and max_fail_percentage: 5 for safe rollout across the fleet.

## Advanced Techniques
- **Dynamic inventory** -- Use cloud provider inventory plugins (aws_ec2, gcp_compute) to auto-discover hosts instead of maintaining static inventory files that drift from reality
- **Callback plugins** -- Use the json or yaml callback plugins for machine-parseable output, or the profile_tasks plugin to identify slow tasks for optimization
- **Ansible pull mode** -- Use ansible-pull for nodes to pull and apply their own configuration on a schedule, useful for auto-scaling groups where new instances configure themselves
- **Custom modules** -- Write custom modules in Python for tasks that no existing module handles, packaging them in the library/ directory of roles or collections

## Common Mistakes
- Using shell/command when a module exists, which breaks idempotency and hides change detection from Ansible's reporting
- Storing secrets in plain text in variable files committed to version control, exposing credentials to anyone with repository access
- Playbooks without tags that force operators to run everything even when only a single configuration aspect needs updating
- Not setting serial for large fleets, causing a bad configuration to be applied to all servers simultaneously before anyone notices the failure
- Hardcoding distribution-specific package names instead of using variables or when conditionals for cross-distribution compatibility
` },
  { id: 'pulumi-iac', name: 'Pulumi Infrastructure as Code', category: 'devops', description: 'Define cloud infrastructure with Pulumi using real programming languages for type-safe, testable IaC.', tags: ['pulumi', 'iac', 'typescript', 'cloud'], downloads: 2680, badge: 'new', date: '2026-04-05', content: `---
name: Pulumi Infrastructure as Code
trigger: When using Pulumi for infrastructure as code
version: 1.0.0
---

# Pulumi Infrastructure as Code

## Purpose
Define cloud infrastructure with Pulumi using real programming languages (TypeScript, Python, Go) for type-safe, testable, and composable infrastructure definitions. Pulumi enables infrastructure authors to leverage the full power of their language ecosystem -- loops, conditionals, classes, packages, and testing frameworks -- while maintaining the declarative resource model that makes infrastructure as code predictable and auditable.

## When to Trigger
- Starting a new infrastructure project where the team has strong TypeScript, Python, or Go expertise
- Building complex infrastructure patterns that are difficult to express in HCL (dynamic resource creation, conditional logic)
- Creating infrastructure SDKs or platform abstractions that application teams consume as packages
- Migrating from Terraform when type safety, unit testing, or language ecosystem features are priorities

## Context Gathering
Before starting, check:
- What programming language the infrastructure team is most comfortable with (TypeScript, Python, Go, C#)
- Whether the organization already uses Pulumi Cloud or needs a self-managed state backend (S3, Azure Blob)
- What cloud providers and services the infrastructure targets (AWS, GCP, Azure, Kubernetes)
- Whether the project needs to coexist with existing Terraform configurations (Pulumi can consume Terraform state)

## Core Rules

1. **Use ComponentResource for reusable abstractions.** Create classes extending ComponentResource that encapsulate related resources (VPC with subnets, security groups, NAT gateway). This is Pulumi's equivalent of Terraform modules but with full OOP inheritance, composition, and encapsulation.
2. **Leverage type safety.** TypeScript types catch misconfiguration at compile time rather than during plan or apply. Use enums for instance sizes and regions. IDE autocomplete shows all valid properties and catches typos instantly. This eliminates entire categories of runtime errors that HCL configuration misses.
3. **Use stack references for cross-stack dependencies.** Separate stacks by lifecycle (networking, compute, database) so they can be updated independently. Use StackReference to read outputs from other stacks. This provides blast radius isolation where a bad compute deploy cannot affect networking.
4. **Write unit tests for infrastructure.** Mock cloud APIs with Pulumi's mocking framework to test that resources are created with correct properties, tags are applied, security groups have expected rules, and naming conventions are followed. Unit tests run in milliseconds without provisioning real resources.
5. **Configure state backend securely.** Use Pulumi Cloud (managed), S3, or Azure Blob for state storage. Enable encryption with a passphrase or KMS key. State contains sensitive values including connection strings and passwords, requiring the same security posture as any secret store.
6. **Use Pulumi Config for environment-specific values.** Store stack-specific configuration with pulumi config set rather than hardcoding values. Use pulumi config set --secret for sensitive values. Access config with new pulumi.Config() in code for type-safe configuration retrieval.
7. **Apply transformations for organizational policy.** Use stack transformations to enforce policies across all resources (required tags, encryption settings, naming conventions). Transformations run automatically and cannot be bypassed by individual resource definitions.
8. **Use Automation API for programmatic workflows.** Embed Pulumi operations in applications, CLIs, or platforms using the Automation API. This enables building self-service infrastructure portals, custom deployment workflows, and infrastructure testing frameworks.
9. **Structure projects with clear package boundaries.** Publish ComponentResource classes as packages (npm, PyPI) for cross-team reuse. Versioning packages with semver gives consumers the same stability guarantees as any library dependency.
10. **Use pulumi preview before every up.** Always run pulumi preview to see what changes will be made before applying them. In CI/CD, run preview on pull requests and up only after merge. Preview output should be reviewed just like a code diff.

## Output Format
A Pulumi program with ComponentResource classes for reusable infrastructure patterns, stack configuration files, typed outputs for cross-stack references, unit tests using the mocking framework, and a Pulumi.yaml project definition with stack-specific configuration.

## Examples

### Example 1: AWS VPC Component
**Prompt:** "Create a reusable Pulumi component for our standard VPC pattern with public/private subnets"
Define a VpcComponent class extending ComponentResource that accepts configuration for CIDR block, number of AZs, and tags. The component creates the VPC, public and private subnets, NAT gateway, route tables, and flow logs. Expose subnet IDs and VPC ID as component outputs. Consumers create instances with new VpcComponent("prod-vpc", { cidr: "10.0.0.0/16", azCount: 3 }).

### Example 2: Kubernetes Cluster with Add-ons
**Prompt:** "Define an EKS cluster with Pulumi that includes core add-ons like cert-manager and nginx-ingress"
Create a stack that provisions an EKS cluster using the @pulumi/eks package, then deploys Helm charts for cert-manager and nginx-ingress using @pulumi/kubernetes. Use stack configuration to toggle add-ons per environment. Unit tests verify the cluster has the correct node group configuration and add-on charts are deployed.

## Advanced Techniques
- **Policy as Code** -- Use Pulumi CrossGuard to write policy packs in TypeScript/Python that validate resources during preview, blocking non-compliant infrastructure before deployment
- **Dynamic providers** -- Create custom Pulumi providers for internal APIs or unsupported resources using the dynamic provider interface, extending Pulumi to manage any resource type
- **Import existing resources** -- Use pulumi import to bring existing cloud resources under Pulumi management without recreating them, enabling gradual migration from manual provisioning
- **Multi-language components** -- Write a ComponentResource in one language and generate SDKs for all Pulumi-supported languages, enabling cross-team reuse regardless of language preference

## Common Mistakes
- Using imperative patterns (if-else to decide whether to create a resource) instead of declarative resource definitions, which makes the desired state ambiguous and previews unreliable
- Large single stacks without ComponentResource abstractions that become impossible to understand and have blast radius spanning the entire infrastructure
- Forgetting that pulumi up changes real infrastructure, and running it without preview in a CI pipeline that deploys on every commit without approval gates
- Not using Pulumi Config for environment-specific values, leading to hardcoded production settings that get accidentally applied to development stacks
- Ignoring Pulumi's Output type and trying to use resource values synchronously, causing undefined values and runtime errors in resource definitions
` },
  { id: 'cloudformation-stacks', name: 'CloudFormation Stack Design', category: 'devops', description: 'Design AWS CloudFormation stacks with proper nesting, parameters, and cross-stack references.', tags: ['cloudformation', 'aws', 'iac', 'stacks'], downloads: 3190, badge: '', date: '2026-02-28', content: `---
name: CloudFormation Stack Design
trigger: When creating AWS CloudFormation templates or managing stacks
version: 1.0.0
---

# CloudFormation Stack Design

## Purpose
Design AWS CloudFormation templates that are maintainable, reusable, and safe to deploy. CloudFormation is AWS's native IaC service with deep integration into AWS services, automatic rollback on failure, and drift detection. Using nested stacks, proper parameterization, and change sets ensures reliable infrastructure management with clear audit trails and automatic dependency ordering.

## When to Trigger
- Provisioning AWS infrastructure where native AWS integration and automatic rollback are priorities
- Working in organizations that standardize on CloudFormation or AWS-native tooling
- Creating infrastructure templates that will be distributed via AWS Service Catalog
- Managing AWS resources that have first-class CloudFormation support with features not available in third-party tools

## Context Gathering
Before starting, check:
- How many AWS resources the template needs to manage (guides decision on nested stack splits at ~200 resources)
- Whether the template will be shared across teams or accounts (determines parameterization depth)
- What existing stacks export outputs that this template might need to import
- Whether the organization uses AWS Service Catalog, which imposes specific template structure requirements

## Core Rules

1. **Use nested stacks for modularity.** Break large templates into nested stacks by concern (vpc.yaml, database.yaml, compute.yaml). The parent stack passes parameters to children and aggregates outputs. Keep individual templates under 200 resources to stay within CloudFormation's limits and maintain readability.
2. **Parameterize with constraints.** Use AllowedValues, AllowedPattern, MinLength, MaxLength, and Default on all parameters. Use AWS::SSM::Parameter::Value for dynamic lookups from Parameter Store. Document every parameter with Description so consumers understand what to provide.
3. **Always use change sets.** Never apply templates directly with create-stack or update-stack. Create a change set, review the proposed changes for replacements and deletions, then execute. Use aws cloudformation deploy which creates and executes change sets automatically with review.
4. **Handle updates safely with lifecycle policies.** Understand UpdatePolicy, DeletionPolicy, and UpdateReplacePolicy. Set DeletionPolicy: Retain on databases and S3 buckets to prevent accidental data loss. Use UpdateReplacePolicy: Retain for resources that cannot tolerate replacement during updates.
5. **Export outputs for cross-stack references.** Use Fn::ImportValue to reference resources from other stacks. Export VPC IDs, subnet IDs, and security group IDs with unique, namespaced export names. Be aware that imported values create hard dependencies: the exporting stack cannot be deleted while any import exists.
6. **Use Conditions for optional resources.** Define Conditions based on parameters (Conditions: IsProd: !Equals [!Ref Environment, production]) and attach them to resources with Condition: IsProd. This enables one template to serve multiple environments without separate templates.
7. **Leverage CloudFormation macros and transforms.** Use AWS::Serverless transform for SAM templates, AWS::Include for reusable snippets, and custom macros for template preprocessing. Transforms simplify common patterns that would otherwise require verbose CloudFormation syntax.
8. **Use cfn-lint for validation.** Run cfn-lint on every template before deployment to catch type errors, invalid property names, and reference issues statically. Integrate cfn-lint into CI to prevent broken templates from reaching any environment.
9. **Implement stack policies for production.** Stack policies prevent unintentional updates to critical resources. Set a stack policy that denies updates to databases and encryption keys by default, requiring explicit policy overrides for intentional changes.
10. **Use resource import for existing infrastructure.** CloudFormation resource import brings existing AWS resources under stack management without recreating them. This enables gradual adoption of CloudFormation for infrastructure that was created manually or by other tools.

## Output Format
CloudFormation YAML templates with Parameters (constrained and documented), Conditions for environment differences, Resources with lifecycle policies, Outputs with exports, and nested stack references. Include a cfn-lint configuration and example change set commands.

## Examples

### Example 1: Three-Tier Architecture
**Prompt:** "Create CloudFormation templates for a VPC, RDS PostgreSQL, and ECS Fargate service"
Design three nested stacks: vpc.yaml (VPC, subnets, NAT gateway, outputs for subnet IDs), database.yaml (RDS instance with DeletionPolicy: Snapshot, parameter group, security group), and compute.yaml (ECS cluster, task definition, service, ALB). The parent stack passes VPC outputs as parameters to database and compute stacks.

### Example 2: Service Catalog Product
**Prompt:** "Build a CloudFormation template for AWS Service Catalog that teams use to provision S3 buckets with our security standards"
Create a template with parameters for bucket name, versioning, and lifecycle rules. Enforce encryption with aws:kms, block public access, enable access logging, and apply standard tags. Use AllowedValues to restrict choices to approved configurations. Output the bucket ARN and endpoint for consumers.

## Advanced Techniques
- **CloudFormation StackSets** -- Deploy the same template across multiple AWS accounts and regions simultaneously for organization-wide infrastructure standards
- **Drift detection** -- Use CloudFormation drift detection to identify resources that have been manually modified outside of CloudFormation and reconcile the differences
- **Custom resources with Lambda** -- Create CloudFormation custom resources backed by Lambda functions for operations CloudFormation does not natively support (API calls, DNS verification, custom wait conditions)
- **Rain CLI** -- Use the aws-cloudformation/rain CLI for faster template development with formatting, deployment visualization, and diff capabilities beyond the standard AWS CLI

## Common Mistakes
- Monolithic templates with 100+ resources that are impossible to review, debug, and hit CloudFormation resource limits
- Updating stacks without change set review, risking accidental resource replacement or deletion that causes data loss
- Circular cross-stack references where stack A exports to B and B exports to A, creating deadlocks that prevent either stack from being updated or deleted
- Missing DeletionPolicy on stateful resources (RDS, S3, DynamoDB), allowing CloudFormation to delete data when stacks are accidentally removed
- Hardcoded AMI IDs and account numbers instead of using SSM parameters and pseudo-parameters, making templates non-portable across accounts and regions
` },
  { id: 'nginx-config', name: 'Nginx Configuration', category: 'devops', description: 'Configure Nginx as a reverse proxy, load balancer, and static file server with proper security and performance tuning.', tags: ['nginx', 'reverse-proxy', 'web-server', 'load-balancer'], downloads: 5210, badge: '', date: '2026-01-22', content: `---
name: Nginx Configuration
trigger: When configuring Nginx for reverse proxy, load balancing, or static serving
version: 1.0.0
---

# Nginx Configuration

## Purpose
Configure Nginx as a high-performance reverse proxy, load balancer, and static file server with proper SSL termination, security headers, and performance tuning. Nginx handles millions of concurrent connections efficiently with its event-driven architecture, making configuration decisions around worker processes, buffer sizes, and caching critical to both performance and security.

## When to Trigger
- Setting up a reverse proxy in front of application servers (Node.js, Python, Go, Java)
- Configuring SSL/TLS termination with Let's Encrypt or custom certificates
- Serving static files with caching and compression alongside a proxied API
- Load balancing traffic across multiple upstream application instances

## Context Gathering
Before starting, check:
- What upstream applications Nginx will proxy to and on which ports they listen
- Whether SSL/TLS termination happens at Nginx or at an upstream load balancer (cloud ALB)
- What traffic volume and connection count the server needs to handle (guides worker and connection tuning)
- Whether the server serves static files directly or only proxies to backends

## Core Rules

1. **Structure configuration modularly.** Use nginx.conf for global settings and conf.d/ for individual server blocks via include directives. Separate concerns into reusable snippets: ssl.conf for TLS settings, security-headers.conf for headers, upstream.conf for backends. Modular configuration prevents errors from editing monolithic files.
2. **Configure reverse proxy headers correctly.** proxy_pass to an upstream block with proxy_set_header for Host, X-Real-IP, X-Forwarded-For, and X-Forwarded-Proto. Enable proxy_http_version 1.1 and set proxy_set_header Connection "" to enable keepalive connections to upstream servers, reducing connection overhead.
3. **Tune performance settings.** Set worker_processes auto to match CPU cores and worker_connections 1024-4096. Enable sendfile, tcp_nopush, and tcp_nodelay. Set keepalive_timeout 65 and enable gzip with appropriate MIME types. Use open_file_cache for static files to avoid repeated stat() calls.
4. **Configure SSL/TLS correctly.** Use ssl_protocols TLSv1.2 TLSv1.3 with a modern cipher suite. Enable ssl_session_cache shared:SSL:10m and ssl_session_tickets for TLS session resumption. Add HSTS header with max-age=31536000. Configure OCSP stapling to speed up certificate verification.
5. **Set security headers on all responses.** Add X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Content-Security-Policy, Referrer-Policy: strict-origin-when-cross-origin, and Permissions-Policy. These headers prevent XSS, clickjacking, and MIME type attacks at the edge.
6. **Implement rate limiting.** Define limit_req_zone $binary_remote_addr zone=login:10m rate=5r/s and apply limit_req zone=login burst=10 to authentication and API endpoints. Rate limiting prevents brute force attacks and protects backends from traffic spikes.
7. **Configure proxy buffering and timeouts.** Set proxy_connect_timeout, proxy_read_timeout, and proxy_send_timeout based on your application's response characteristics. Enable proxy_buffering for backends that respond quickly, disable it for streaming/SSE endpoints.
8. **Use map for conditional logic.** Replace if statements in location blocks with map directives for variable-based routing. Nginx's if is notorious for unexpected behavior in location contexts. Map evaluates once during request processing and is both safer and more performant.
9. **Configure access logging thoughtfully.** Use conditional logging to exclude health check requests from access logs. Define a JSON log format for structured log aggregation. Buffer logs with access_log path buffer=32k flush=5s to reduce I/O overhead.
10. **Hide server information.** Set server_tokens off to prevent exposing the Nginx version in response headers and error pages. Remove or customize the Server header entirely with the headers-more-nginx-module for defense in depth.

## Output Format
Nginx configuration files with a main nginx.conf, modular include files for SSL, security headers, and upstream definitions, server blocks with location routing, rate limiting zones, and performance tuning parameters. Include test commands for syntax validation.

## Examples

### Example 1: API Gateway with SSL
**Prompt:** "Configure Nginx as a reverse proxy for our Node.js API with SSL and rate limiting"
Create an upstream block pointing to the Node.js instances on port 3000. Configure a server block listening on 443 with SSL certificates, modern TLS settings, and security headers. Add location /api/ with proxy_pass, proper headers, and rate limiting at 100r/s. Redirect port 80 to 443. Include a /health location that bypasses rate limiting for monitoring.

### Example 2: Static Site with API Proxy
**Prompt:** "Set up Nginx to serve our React frontend and proxy /api requests to the backend"
Configure a server block with root /var/www/html and try_files $uri $uri/ /index.html for SPA routing. Add location /api/ that proxy_passes to the backend upstream. Enable gzip for JS, CSS, and HTML. Set Cache-Control headers: immutable for hashed assets, no-cache for index.html. Include security headers for XSS prevention.

## Advanced Techniques
- **Dynamic upstream with resolvers** -- Use resolver and set $upstream variables to dynamically resolve upstream hostnames, enabling Nginx to handle DNS-based service discovery in containerized environments
- **Lua scripting with OpenResty** -- Embed Lua scripts for complex request processing, authentication, and dynamic routing that cannot be expressed with standard Nginx directives
- **Microcaching** -- Cache dynamic responses for 1 second with proxy_cache to handle traffic spikes while keeping content nearly real-time, dramatically reducing backend load during bursts
- **HTTP/2 server push** -- Use http2_push to proactively send critical CSS and JS files before the browser requests them, improving initial page load time

## Common Mistakes
- Using if statements in location blocks where map or try_files would be safer, causing the notorious "Nginx if is evil" behavior with unexpected request processing
- Missing rate limiting on login and API endpoints, leaving the application vulnerable to brute force attacks and denial of service
- Exposing the Nginx version via server_tokens, giving attackers information about which CVEs might apply to your installation
- Not setting proxy_read_timeout for slow upstream endpoints, causing Nginx to return 504 errors when the backend legitimately needs more than 60 seconds
- Forgetting to redirect HTTP to HTTPS, allowing unencrypted connections to bypass all SSL/TLS security configuration
` },
  { id: 'load-balancer-config', name: 'Load Balancer Configuration', category: 'devops', description: 'Configure load balancers with proper health checks, algorithms, and session persistence strategies.', tags: ['load-balancer', 'ha', 'scaling', 'traffic-management'], downloads: 3420, badge: '', date: '2026-03-01', content: `---
name: Load Balancer Configuration
trigger: When configuring load balancers or traffic distribution
version: 1.0.0
---

# Load Balancer Configuration

## Purpose
Configure load balancers for high availability and optimal traffic distribution across backend servers. The load balancer is the single most critical component in a web architecture -- it determines how traffic reaches your application, detects unhealthy backends, and enables zero-downtime deployments. Choosing the right algorithm, health check strategy, and session persistence directly impacts availability and user experience.

## When to Trigger
- Setting up high availability for a web application with multiple backend instances
- Configuring AWS ALB/NLB, GCP Load Balancer, Azure Application Gateway, or HAProxy
- Troubleshooting uneven traffic distribution, dropped connections during deployments, or health check flapping
- Migrating from a single server to a multi-instance architecture with load balancing

## Context Gathering
Before starting, check:
- What type of traffic the load balancer will handle (HTTP/HTTPS, TCP, gRPC, WebSocket)
- Whether the application requires session persistence or is fully stateless
- What backend health check endpoint exists and what response indicates a healthy service
- How deployments are performed and whether connection draining is needed during rolling updates

## Core Rules

1. **Choose the right algorithm.** Round-robin for simple equal distribution. Least connections for backends with varying request durations. IP hash for session affinity without cookies. Weighted for heterogeneous backends with different capacities. Start with least connections as the safest default for most HTTP workloads.
2. **Configure health checks thoroughly.** Use HTTP health checks (not just TCP) against a /health endpoint that verifies the application can process requests. Set check interval to 10s, unhealthy threshold to 3 consecutive failures, healthy threshold to 2 successes, and timeout to 5s. Match both the expected response code and body content.
3. **Handle session persistence correctly.** Prefer stateless architecture where no sticky sessions are needed. If session affinity is required, use application-level cookies rather than IP-based affinity (which breaks with NAT and mobile networks). Set cookie TTL to match session duration. For true statelessness, move session data to Redis.
4. **Configure connection draining.** When removing a backend during deployments or scaling, allow in-flight requests to complete with a 30-60s drain timeout. New requests route to healthy backends while draining connections finish. Without draining, active users experience dropped requests during every deployment.
5. **Use L7 load balancing for HTTP.** Layer 7 load balancers can route based on path, host, headers, and query parameters. Route /api/* to API servers and /static/* to CDN origin servers. SSL termination at the LB reduces backend CPU load. Enable HTTP/2 at the edge for multiplexed connections.
6. **Configure SSL/TLS termination correctly.** Terminate SSL at the load balancer to offload cryptographic work from backends. Use modern TLS settings (1.2+, strong ciphers). Forward the original protocol via X-Forwarded-Proto so backends can detect HTTPS. Use backend SSL re-encryption only when compliance requires end-to-end encryption.
7. **Set appropriate timeouts.** Configure connection timeout (how long to wait for a backend connection), request timeout (how long to wait for a complete response), and idle timeout (how long to keep inactive connections open). WebSocket and streaming endpoints need longer idle timeouts than standard HTTP.
8. **Implement cross-zone load balancing.** Enable cross-zone balancing so traffic is distributed evenly across all backends regardless of which availability zone the request enters. Without it, zones with fewer backends receive disproportionately more traffic per instance.
9. **Configure access logging.** Enable load balancer access logs to capture client IP, backend target, response code, latency, and bytes transferred. These logs are essential for debugging routing issues, identifying slow backends, and detecting attack patterns.
10. **Plan for failover scenarios.** Configure backup or standby backend pools that activate when all primary backends are unhealthy. Define what the load balancer serves when all backends are down (a static maintenance page is better than a connection refused error).

## Output Format
Load balancer configuration with backend pools and target groups, HTTP health check definitions, routing rules for path and host-based routing, SSL/TLS termination settings, connection draining, access logging, and timeout configuration.

## Examples

### Example 1: AWS Application Load Balancer
**Prompt:** "Configure an ALB for our microservices with path-based routing to different ECS services"
Create target groups for each service (user-service, order-service, product-service) with HTTP health checks on /health. Configure listener rules: /api/users/* routes to user-service, /api/orders/* to order-service, and default to product-service. Enable connection draining with 60s timeout, cross-zone load balancing, and access logs to S3.

### Example 2: HAProxy for On-Premises
**Prompt:** "Set up HAProxy to load balance across our three application servers with zero-downtime deploys"
Configure a frontend listening on 443 with SSL termination. Define a backend with three servers using leastconn algorithm. Add HTTP health checks to /health every 5 seconds with 3 failures to mark down. Enable server drain via the stats socket for deployment automation. Add a maintenance backend that serves a static page when all primary servers are unavailable.

## Advanced Techniques
- **Weighted target groups** -- Assign different weights to target groups for canary deployments, gradually shifting traffic from the stable version to the new version at the load balancer level
- **WAF integration** -- Attach a Web Application Firewall to the load balancer to filter malicious requests (SQL injection, XSS, bot traffic) before they reach backends
- **gRPC load balancing** -- Use L7 load balancers with gRPC support and content-type routing to distribute gRPC streams across backend instances with proper connection multiplexing
- **Custom error pages** -- Configure custom error pages for 502/503/504 responses so users see a branded maintenance page rather than a raw load balancer error

## Common Mistakes
- TCP-only health checks that report backends as healthy even when the application is returning 500 errors, hiding application-level failures from the load balancer
- Sticky sessions as the default configuration, which limits horizontal scaling and causes uneven load distribution as some sessions are longer-lived than others
- Missing connection draining that causes in-flight requests to be dropped during every deployment, resulting in user-facing errors during what should be zero-downtime updates
- Idle timeout shorter than backend processing time for long-running requests, causing the load balancer to close connections before the backend finishes responding
- Not enabling access logging, making it impossible to debug routing issues or identify which backend served a problematic request
` },
  { id: 'ssl-tls-certs', name: 'SSL/TLS Certificate Management', category: 'devops', description: 'Manage SSL/TLS certificates with automated renewal, proper chain configuration, and security best practices.', tags: ['ssl', 'tls', 'certificates', 'letsencrypt'], downloads: 4580, badge: '', date: '2026-01-30', content: `---
name: SSL/TLS Certificate Management
trigger: When managing SSL/TLS certificates or HTTPS configuration
version: 1.0.0
---

# SSL/TLS Certificate Management

## Purpose
Manage SSL/TLS certificates for secure HTTPS communication with automated issuance, renewal, and monitoring. Certificate expiry is one of the most common causes of preventable outages, and misconfigured TLS settings expose users to downgrade attacks and interception. Proper certificate lifecycle management eliminates manual renewal tasks and ensures cryptographic configuration meets current security standards.

## When to Trigger
- Setting up HTTPS for new domains or services
- Automating certificate renewal to prevent expiry-related outages
- Auditing TLS configuration for security compliance (PCI DSS, SOC 2)
- Migrating from self-signed or manually managed certificates to automated workflows

## Context Gathering
Before starting, check:
- How many domains and subdomains need certificates (single domain, SAN, wildcard)
- Whether the infrastructure supports HTTP-01 challenges (port 80 reachable) or requires DNS-01 (wildcard, internal services)
- What certificate authority the organization uses (Let's Encrypt, DigiCert, AWS ACM, internal CA)
- Where SSL/TLS terminates in the architecture (load balancer, CDN edge, application server)

## Core Rules

1. **Use Let's Encrypt with auto-renewal.** Use Certbot or ACME-compatible clients for free, automated certificates. Schedule renewal at 60 days (certificates last 90). Use DNS-01 challenge for wildcard certificates and HTTP-01 challenge for simpler single-domain setups. Automation eliminates the most common cause of certificate-related outages.
2. **Configure the full certificate chain.** Serve the leaf certificate plus all intermediate certificates. The root certificate is not needed (clients already have it). Missing intermediates cause trust failures on Android devices and older clients. Test the chain with SSL Labs or openssl s_client.
3. **Use strong TLS configuration.** Require TLS 1.2 minimum with TLS 1.3 preferred. Disable SSLv3, TLS 1.0, and TLS 1.1. Use AEAD cipher suites (AES-GCM, ChaCha20-Poly1305). Enable Forward Secrecy with ECDHE key exchange so compromised keys cannot decrypt past traffic.
4. **Monitor certificate expiry proactively.** Set up alerting for certificates expiring within 30, 14, and 7 days. Use Prometheus blackbox exporter, UptimeRobot, or cert-manager's built-in metrics. Check all endpoints and ports, not just the primary domain -- internal services and non-standard ports have certificates too.
5. **Implement certificate pinning carefully.** HPKP is deprecated and dangerous. For mobile apps, pin the intermediate CA rather than the leaf certificate. Always include a backup pin for key rotation. Certificate pinning prevents MITM attacks but can permanently lock out users if done incorrectly.
6. **Use managed certificate services where available.** AWS ACM, GCP-managed certificates, and Azure Key Vault automate issuance and renewal with zero configuration. When deploying behind cloud load balancers, use the cloud provider's managed certificates to eliminate all certificate management overhead.
7. **Automate certificate deployment.** After renewal, certificates must be deployed to all servers that use them. Use Certbot deploy hooks, cert-manager for Kubernetes, or configuration management (Ansible) to distribute renewed certificates automatically. A renewed certificate that is not deployed is as bad as an expired one.
8. **Enable OCSP stapling.** Configure the server to fetch and cache OCSP responses (ssl_stapling on in Nginx). This eliminates the client's need to contact the CA for revocation checks, improving TLS handshake performance by 100-300ms and improving privacy.
9. **Implement HSTS for HTTPS enforcement.** Add the Strict-Transport-Security header with max-age=31536000 and includeSubDomains. After verifying HSTS works correctly, submit the domain to the HSTS preload list for browser-enforced HTTPS that cannot be bypassed by users.
10. **Plan for certificate rotation.** Design the system so certificates can be replaced without downtime. Use load balancer certificate rotation, Kubernetes cert-manager automatic renewal, or blue-green certificate deployment. Test the rotation process before you need it for an emergency.

## Output Format
Certificate management configuration with ACME client setup, automated renewal cron/timer, deploy hooks for certificate distribution, TLS configuration with modern cipher suites, HSTS headers, OCSP stapling, and monitoring alerts for expiry and chain validity.

## Examples

### Example 1: Let's Encrypt with Certbot on Nginx
**Prompt:** "Set up automated SSL certificates for our three domains on an Nginx server"
Install Certbot with the Nginx plugin. Obtain certificates for all three domains using HTTP-01 challenge. Configure Certbot's Nginx plugin to automatically update server blocks with certificate paths. Set up a systemd timer for renewal checks twice daily. Add a deploy hook that runs nginx -t && systemctl reload nginx after successful renewal. Monitor with a Prometheus blackbox probe on each domain.

### Example 2: Kubernetes cert-manager with Let's Encrypt
**Prompt:** "Automate TLS certificates for all our Kubernetes Ingress resources"
Install cert-manager via Helm. Create a ClusterIssuer for Let's Encrypt production using DNS-01 challenge with Route53 for wildcard support. Annotate Ingress resources with cert-manager.io/cluster-issuer to automatically request and renew certificates. Cert-manager stores certificates as Kubernetes Secrets and renews them 30 days before expiry.

## Advanced Techniques
- **Certificate transparency monitoring** -- Subscribe to CT log notifications for your domain to detect unauthorized certificates issued by compromised or rogue CAs
- **Short-lived certificates** -- Use certificate lifetimes of 24-72 hours (supported by some internal CAs) to eliminate the need for revocation infrastructure entirely
- **mTLS for service-to-service** -- Implement mutual TLS where both client and server present certificates, providing strong authentication for internal service communication
- **ACME DNS-01 with delegated zones** -- Delegate a specific DNS zone (_acme-challenge.example.com) to an automated DNS service for ACME challenges, avoiding giving Certbot write access to your main DNS zone

## Common Mistakes
- Manual certificate renewal processes that are forgotten until the certificate expires, causing outages at the worst possible time
- Self-signed certificates in production that cause browser warnings, break mobile app certificate validation, and erode user trust
- Using TLS 1.0 or 1.1 in new deployments, which are deprecated by all major browsers and fail PCI DSS compliance requirements
- Renewing certificates without deploying them to all servers, leaving some endpoints serving expired certificates while others are updated
- Not monitoring internal service certificates because "they are not public-facing," leading to internal service outages when internal certificates expire unnoticed
` },
  { id: 'dns-configuration', name: 'DNS Configuration Management', category: 'devops', description: 'Configure DNS records, failover, and management for reliable domain resolution and traffic routing.', tags: ['dns', 'domains', 'route53', 'cloudflare'], downloads: 3080, badge: '', date: '2026-03-08', content: `---
name: DNS Configuration Management
trigger: When configuring DNS records or managing domain resolution
version: 1.0.0
---

# DNS Configuration Management

## Purpose
Configure DNS for reliable domain resolution, traffic routing, and failover across all services and environments. DNS is the first step of every user request, and misconfigurations cause total outages that affect every service simultaneously. Managing DNS as code with proper TTL strategies, failover, and security records prevents accidental deletions and provides audit trails for one of the most critical pieces of infrastructure.

## When to Trigger
- Setting up DNS for new domains, services, or environments
- Planning a migration that requires DNS cutover between old and new infrastructure
- Implementing DNS-based failover or geographic traffic routing
- Adding email authentication records (SPF, DKIM, DMARC) or certificate authority restrictions (CAA)

## Context Gathering
Before starting, check:
- What DNS provider is in use (Route53, Cloudflare, Google Cloud DNS, Azure DNS) and its specific capabilities
- Whether the domain has existing records that must be preserved during changes
- What the current TTLs are (critical for migration planning -- TTL must be lowered before cutover)
- Whether email services depend on the domain (MX, SPF, DKIM, DMARC records must be migrated carefully)

## Core Rules

1. **Manage DNS as code.** Use Terraform, Pulumi, or OctoDNS to define DNS records in version-controlled files. Review all changes in pull requests before applying. This prevents accidental deletions, provides audit history, and enables rollback by reverting commits.
2. **Set TTLs based on change frequency.** Static records (MX, TXT): 3600-86400s for efficiency. Frequently changed records: 300s for flexibility. During migration: lower TTL to 60s several days before the cutover, change the record, then raise TTL after verification. Old TTL must expire before the cutover for instant propagation.
3. **Use CNAME vs A records correctly.** CNAME for aliases (www pointing to apex, cdn pointing to CDN provider). A/AAAA for the apex domain since CNAME on apex violates DNS specifications. Use ALIAS/ANAME records (provider-specific extensions) when the apex needs to point to another hostname like a load balancer.
4. **Configure DNS-based failover.** Use health-checked DNS records (Route53 health checks, Cloudflare load balancing) with primary/secondary targets and automatic failover. Set low TTLs (60s) on failover records so DNS resolvers switch to the secondary target within one minute of primary failure.
5. **Secure with DNSSEC and CAA.** DNSSEC prevents DNS spoofing by signing zone records and publishing DS records at the registrar. CAA records restrict which certificate authorities can issue certificates for your domain. Implement SPF, DKIM, and DMARC for email authentication to prevent domain spoofing.
6. **Plan DNS migrations with pre-cutover TTL reduction.** Lower TTLs to 60 seconds at least 48 hours before a migration (to ensure the old high TTL has expired from all caches worldwide). Perform the cutover during low-traffic hours. Monitor for resolution failures. Raise TTLs back after the migration is verified.
7. **Use weighted routing for gradual traffic shifts.** Route53 weighted records and Cloudflare load balancing allow splitting traffic between old and new infrastructure by percentage. Start with 10% to the new target, verify health, and gradually increase to 100%. This is safer than an instant cutover.
8. **Implement geographic routing for latency optimization.** Use geolocation or latency-based routing to direct users to the nearest backend region. Route53 latency records, Cloudflare load balancing, and Google Cloud DNS routing policies enable this. Test from multiple geographic locations to verify correct routing.
9. **Monitor DNS resolution from external vantage points.** Use monitoring services that query DNS from multiple global locations (Datadog Synthetics, Uptime Robot, Pingdom). Internal monitoring may resolve correctly while external users experience failures due to propagation delays or provider issues.
10. **Document the DNS zone.** Maintain a record of what each DNS record does, who owns it, and when it was added. Without documentation, teams are afraid to clean up old records because they do not know if something still depends on them.

## Output Format
DNS zone configuration as code (Terraform or OctoDNS format) with A/CNAME/MX/TXT records, TTL strategy documentation, failover configuration with health checks, email authentication records (SPF, DKIM, DMARC), and CAA records for certificate authority restrictions.

## Examples

### Example 1: Domain Migration to New Infrastructure
**Prompt:** "Migrate our domain from the old hosting provider to new AWS infrastructure without downtime"
Lower TTLs on all records to 60s in the old DNS zone 48 hours before migration. Create identical records in Route53. On cutover day, update the domain's nameservers at the registrar to Route53. Monitor resolution with dig and external monitoring tools. After 48 hours with no issues, raise TTLs back to production values (300s for dynamic, 3600s for static records).

### Example 2: Multi-Region Failover
**Prompt:** "Set up DNS failover between our US-East and EU-West application deployments"
Create Route53 health checks for both regions' endpoints. Configure primary failover record pointing to US-East and secondary pointing to EU-West. Set TTL to 60s for fast failover. Add a latency-based routing policy so users in Europe normally route to EU-West and US users to US-East. When a health check fails, traffic fails over to the healthy region automatically.

## Advanced Techniques
- **DNS delegation for microservices** -- Delegate a subdomain (services.example.com) to a team-managed DNS zone so each team controls their service DNS records independently
- **EDNS Client Subnet** -- Enable ECS on DNS resolvers to provide geographic routing based on the actual client IP rather than the DNS resolver's IP, improving accuracy for CDN and latency-based routing
- **Negative caching with SOA** -- Configure SOA minimum TTL to control how long negative responses (NXDOMAIN) are cached, important when creating new records that previously did not exist
- **Automated DNS record creation** -- Use external-dns in Kubernetes to automatically create DNS records from Ingress and Service annotations, keeping DNS in sync with deployed services

## Common Mistakes
- Editing DNS records manually in web consoles, which provides no audit trail, no review process, and makes accidental deletions irrecoverable
- Using CNAME on the apex domain, which violates the DNS specification and breaks MX, TXT, and other record types at the zone apex
- Very low TTLs on stable records that never change, which increases DNS query load and costs without providing any benefit
- Not lowering TTLs before a migration, causing users to reach the old infrastructure for hours after the DNS change because cached TTLs have not expired
- Forgetting to update email records (MX, SPF, DKIM) during domain migrations, silently breaking email delivery while the website works fine
` },
  { id: 'cdn-setup', name: 'CDN Setup & Configuration', category: 'devops', description: 'Configure CDN services for global content delivery with proper caching, purging, and origin protection.', tags: ['cdn', 'cloudflare', 'cloudfront', 'performance'], downloads: 3350, badge: '', date: '2026-03-15', content: `---
name: CDN Setup & Configuration
trigger: When configuring CDN for content delivery or caching
version: 1.0.0
---

# CDN Setup & Configuration

## Purpose
Configure CDN services for fast global content delivery with proper caching policies, cache invalidation, and origin protection. A well-configured CDN reduces page load times by 40-60% for global users, offloads 80-95% of traffic from origin servers, and provides DDoS protection at the edge. Incorrect caching configuration, however, can serve stale content, leak private data, or negate caching benefits entirely.

## When to Trigger
- Setting up content delivery for a website or application with global users
- Reducing origin server load by caching static assets and API responses at the edge
- Improving page load performance for users distant from the origin region
- Configuring Cloudflare, CloudFront, Fastly, or Akamai for a production application

## Context Gathering
Before starting, check:
- What types of content the application serves (static assets, dynamic HTML, API responses, user-uploaded media)
- Whether any responses are personalized or authenticated (requires careful cache configuration to avoid serving one user's content to another)
- What the deployment process looks like (content-hashed filenames vs. fixed filenames that need cache purging)
- What the origin infrastructure looks like and whether it can handle thundering-herd cache miss scenarios

## Core Rules

1. **Configure cache behaviors by content type.** Static assets (JS, CSS, images) with content hashes: cache indefinitely with max-age=31536000, immutable. HTML: short TTL or no-cache with s-maxage for CDN caching only. API responses: vary by authorization header, use short TTL or bypass cache entirely for personalized content.
2. **Use cache keys carefully.** The default cache key is the URL path. Include query parameters only when they affect the response content. Include relevant headers (Accept-Language for localized content, Accept for content negotiation). Exclude tracking parameters (utm_source, fbclid) from cache keys to maximize hit rates.
3. **Implement cache invalidation.** Prefer versioned URLs with content hashes over manual purging. When purging is necessary, purge by URL path, cache tag, or prefix rather than full purge. CloudFront invalidation has a 5-10 minute delay. Fastly and Cloudflare purge in seconds.
4. **Protect the origin server.** Enable origin shield to consolidate cache misses through a single edge location, reducing origin requests during cold cache scenarios. Whitelist CDN IP ranges at the origin firewall. Use a custom header (X-Origin-Verify) as a shared secret between CDN and origin.
5. **Enable modern web protocols at edge.** Enable HTTP/2 and HTTP/3 (QUIC) at the CDN edge for multiplexed connections. Configure automatic HTTPS with edge certificates. Enable Brotli compression (20-30% smaller than gzip). Use edge image optimization (WebP conversion, resizing) if the CDN supports it.
6. **Configure proper Vary headers.** Use Vary to cache different responses for the same URL based on request characteristics (Accept-Encoding, Accept-Language). Too many Vary headers fragment the cache and reduce hit rates. Normalize varying dimensions at the edge when possible.
7. **Set up custom error pages.** Configure the CDN to serve branded error pages for 502, 503, and 504 errors rather than exposing raw origin error responses. Cache the error page at the edge with a short TTL (10-30 seconds) to avoid thundering herd on the origin during outages.
8. **Implement geographic restrictions if needed.** Use CDN geo-blocking to restrict content access by country for licensing or compliance requirements. Configure custom responses for blocked regions rather than connection refused errors.
9. **Monitor cache hit ratio.** Track cache hit ratio by content type (target 90%+ for static assets, 50-80% for cacheable API responses). Investigate sudden drops in hit ratio which indicate configuration changes, deployment issues, or traffic pattern shifts.
10. **Configure request and response header manipulation.** Add security headers (CSP, HSTS, X-Frame-Options) at the CDN edge. Remove server identification headers (Server, X-Powered-By) before they reach clients. Normalize request headers for consistent caching.

## Output Format
CDN distribution configuration with cache behaviors per content type, cache key settings, origin shield configuration, origin verification headers, SSL/TLS edge settings, error page configuration, and monitoring for cache hit ratio.

## Examples

### Example 1: Static Website with API Backend
**Prompt:** "Configure CloudFront for our React app with API calls to /api/* on the same domain"
Create two cache behaviors: /api/* with no caching (forward all headers, cookies, and query strings to the API origin) and default (*) for the React SPA with long-term caching for hashed assets and no-cache for index.html. Enable Brotli compression. Configure custom error pages: 403 and 404 return /index.html with 200 for SPA client-side routing.

### Example 2: Media-Heavy Application
**Prompt:** "Set up Cloudflare for our image-heavy application with user-uploaded content"
Configure Cloudflare Polish for automatic image optimization and WebP conversion. Set cache TTLs of 1 year for static assets and 1 hour for user-uploaded images. Use Cache-Tag headers from the origin to enable targeted purging when users update their images. Enable origin shield through Cloudflare Argo Tiered Cache to protect the origin from thundering herd on cache expiry.

## Advanced Techniques
- **Edge compute (Workers/Functions)** -- Run custom logic at CDN edge locations for A/B testing, authentication, personalization, and request routing without hitting the origin
- **Stale-while-revalidate** -- Serve stale cached content immediately while fetching fresh content in the background, providing instant responses even when cache TTL has expired
- **Cache tags for surgical invalidation** -- Tag cached responses with logical identifiers (product-123, category-shoes) so you can purge all content related to a specific entity without knowing every URL
- **Early hints (103 status)** -- Configure the CDN to send 103 Early Hints with preload links for critical CSS and JS while waiting for the origin response, allowing browsers to start loading assets sooner

## Common Mistakes
- Caching authenticated or personalized content without proper Vary headers, causing one user to see another user's private data
- Full cache purges during deployments instead of using content-hashed URLs, temporarily sending all traffic to the origin and potentially causing an outage
- CDN without origin shield, where cache misses from 50+ edge locations simultaneously hit the origin server, creating thundering herd problems
- Setting max-age instead of s-maxage for content that should be cached at the CDN but not in browser caches, causing stale content in user browsers after deployments
- Not monitoring cache hit ratio, so caching misconfigurations go unnoticed and the origin handles all traffic despite having a CDN in front of it
` },
  { id: 'prometheus-monitoring', name: 'Prometheus Monitoring Setup', category: 'devops', description: 'Configure Prometheus for metrics collection with proper targets, recording rules, and alerting.', tags: ['prometheus', 'monitoring', 'metrics', 'observability'], downloads: 4870, badge: '', date: '2026-01-15', content: `---
name: Prometheus Monitoring Setup
trigger: When setting up Prometheus monitoring or metrics collection
version: 1.0.0
---

# Prometheus Monitoring Setup

## Purpose
Configure Prometheus for reliable metrics collection across your infrastructure, providing the foundation for dashboards, alerting, and capacity planning. Prometheus is the de facto standard for cloud-native monitoring, using a pull-based model that scales to millions of time series. Proper instrumentation and configuration determine whether your monitoring detects real problems or drowns the team in noise.

## When to Trigger
- Setting up metrics collection for a new application or infrastructure component
- Instrumenting services with custom metrics for latency, error rates, and throughput
- Configuring Prometheus scrape targets, recording rules, and alerting rules
- Optimizing Prometheus storage, query performance, or federation architecture

## Context Gathering
Before starting, check:
- What services and infrastructure components need monitoring (applications, databases, Kubernetes, cloud services)
- Whether applications already expose Prometheus metrics or need instrumentation
- What the expected metric volume is (number of targets, scrape interval, cardinality) to size Prometheus storage appropriately
- Whether Prometheus needs to federate across clusters or use long-term storage (Thanos, Cortex, Mimir)

## Core Rules

1. **Instrument the four golden signals.** Latency (request duration histogram), traffic (request rate counter), errors (error rate by status code), and saturation (resource utilization gauges). These four signals, defined by the Google SRE book, cover the vast majority of monitoring needs for any service.
2. **Use the right metric types.** Counter for cumulative values that only increase (total requests, bytes sent). Gauge for values that go up and down (active connections, queue depth). Histogram for distributions (request duration, response size). Summary is rarely needed -- prefer histograms because they support aggregation across instances.
3. **Follow naming conventions strictly.** Use the pattern namespace_subsystem_name_unit_total. Examples: http_requests_total, http_request_duration_seconds, node_memory_usage_bytes. The _total suffix is required for counters, _seconds and _bytes for units. Consistent naming makes metrics discoverable and dashboards portable.
4. **Create recording rules for dashboards.** Pre-compute expensive queries as recording rules. Example: rate(http_requests_total[5m]) recorded as job:http_requests:rate5m. Dashboards query recording rules instead of raw metrics, reducing query load and providing consistent granularity.
5. **Configure service discovery.** Use kubernetes_sd_configs for Kubernetes, ec2_sd_configs for AWS, or file_sd_configs for static targets. Apply relabel_configs to filter targets, set labels, and control scraping parameters per target type.
6. **Set appropriate scrape intervals.** 15-30 seconds for application metrics. 60 seconds for infrastructure metrics. Never below 10 seconds unless you have a specific low-latency alerting requirement. Shorter intervals increase storage, memory usage, and query load proportionally.
7. **Control label cardinality.** Never use unbounded values as label dimensions (user_id, request_id, email). Each unique label combination creates a new time series. High cardinality explodes memory usage and slows queries. Use logs for high-cardinality data.
8. **Use relabeling for target management.** Apply metric_relabel_configs to drop unnecessary metrics at scrape time and relabel_configs to filter targets. Dropping noisy metrics at ingestion saves 30-50% of storage compared to collecting everything and filtering at query time.
9. **Configure alerting rules alongside recording rules.** Place alerting rules in the same rule group as related recording rules. Use the for: duration to require conditions to persist before firing (5m for most alerts). This prevents transient spikes from triggering pages.
10. **Plan for long-term storage.** Prometheus local storage is designed for 15-30 days. Use Thanos, Cortex, or Mimir for long-term retention, global querying across clusters, and downsampling of historical data. Configure remote_write for streaming metrics to long-term storage.

## Output Format
Prometheus configuration (prometheus.yml) with global settings, scrape configs with service discovery and relabeling, recording rule files with pre-computed queries, alerting rule files with appropriate for: durations, and example application instrumentation code.

## Examples

### Example 1: Kubernetes Cluster Monitoring
**Prompt:** "Set up Prometheus to monitor all services in our Kubernetes cluster with kube-state-metrics"
Configure kubernetes_sd_configs for pod, service, and node discovery. Deploy kube-state-metrics for cluster state metrics and node-exporter as a DaemonSet for node-level metrics. Apply relabel_configs to add namespace, pod, and service labels automatically. Create recording rules for cluster-wide error rates and resource utilization aggregations.

### Example 2: Custom Application Instrumentation
**Prompt:** "Add Prometheus metrics to our Express.js API to track request latency, error rate, and active connections"
Use the prom-client library to create an http_request_duration_seconds histogram with method and route labels, an http_requests_total counter with method, route, and status_code labels, and an active_connections gauge. Expose metrics on /metrics endpoint. Configure Prometheus to scrape the endpoint every 15 seconds.

## Advanced Techniques
- **Exemplars for trace correlation** -- Attach trace IDs to histogram observations as exemplars, enabling drill-down from a slow latency bucket in Grafana directly to a specific distributed trace
- **Federation for multi-cluster** -- Use federation to aggregate metrics from cluster-level Prometheus instances into a global Prometheus for cross-cluster dashboards and alerting
- **Push gateway for batch jobs** -- Use the Pushgateway for short-lived batch jobs that cannot be scraped, pushing metrics at job completion rather than relying on pull-based collection
- **Remote write tuning** -- Configure remote_write with queue_config settings (max_shards, max_samples_per_send) to optimize throughput to long-term storage backends without overwhelming them

## Common Mistakes
- High cardinality labels like user_id or request_id as metric label values, which explode time series count and eventually crash Prometheus with out-of-memory errors
- Scrape intervals under 15 seconds for standard monitoring, which doubles storage and query load with minimal alerting benefit
- Missing rate() on counter metrics in alert expressions, causing alerts that evaluate raw counter values which always increase and never return to normal
- Not using recording rules for dashboard queries, causing Prometheus to re-compute expensive rate() and histogram_quantile() queries on every dashboard refresh
- Collecting metrics from every possible exporter without filtering, generating millions of unused time series that consume storage and slow queries
` },
  { id: 'grafana-dashboards', name: 'Grafana Dashboard Design', category: 'devops', description: 'Design effective Grafana dashboards with proper visualization, variable templates, and alert integration.', tags: ['grafana', 'dashboards', 'visualization', 'monitoring'], downloads: 4350, badge: '', date: '2026-02-08', content: `---
name: Grafana Dashboard Design
trigger: When creating Grafana dashboards or monitoring visualizations
version: 1.0.0
---

# Grafana Dashboard Design

## Purpose
Design Grafana dashboards that provide actionable insights at a glance, enabling teams to detect problems quickly and drill down to root causes efficiently. A well-designed dashboard answers the question "is everything okay?" in under 5 seconds and "where is the problem?" in under 30 seconds. Poor dashboards overwhelm with data, hide critical signals, and create the illusion of monitoring without actually enabling action.

## When to Trigger
- Creating operational dashboards for new services or infrastructure
- Redesigning existing dashboards that have become cluttered or unhelpful
- Building SLO status dashboards for reliability reporting
- Setting up on-call dashboards that support incident investigation

## Context Gathering
Before starting, check:
- Who will use the dashboard (executives, on-call engineers, application developers, SREs) -- each audience needs different detail levels
- What data sources are available (Prometheus, CloudWatch, Elasticsearch, Loki) and what metrics/logs they contain
- What the key indicators are for the service or system being monitored (latency SLOs, error budgets, throughput targets)
- Whether the dashboard needs to support multiple environments, clusters, or services via variables

## Core Rules

1. **Structure dashboards by audience.** Executive overview: 4-6 panels showing business KPIs and SLO status. Service dashboard: request rate, error rate, latency percentiles (p50/p95/p99), and resource usage. Debug dashboard: detailed metrics with higher cardinality for investigation. Separate dashboards enable each audience to find what they need without information overload.
2. **Use variables for reusability.** Create template variables for service, environment, and instance. Chain variables (region -> cluster -> service) so selections cascade. Use $__interval for automatic time grouping that adapts to the selected time range. One parameterized dashboard serves all environments without duplication.
3. **Choose the right visualization.** Time series for trends over time. Stat panel for current values with thresholds. Heatmap for latency distributions. Table for top-N lists. Bar gauge for resource utilization percentages. Avoid pie charts for time-series data because they hide trends and comparisons.
4. **Set meaningful thresholds and colors.** Green for normal operation, yellow for warning (approaching SLO budget consumption), red for critical (SLO breached or service degraded). Use absolute thresholds based on SLO targets, not relative thresholds. Color should convey status at a glance without requiring the viewer to read exact numbers.
5. **Provision dashboards as code.** Store dashboard JSON in version control. Deploy with Terraform grafana_dashboard resource, Grafana provisioning, or Grafonnet (Jsonnet library). Review dashboard changes in pull requests just like code. Tag every dashboard with team ownership.
6. **Group panels into logical rows.** Organize panels into collapsible rows: Overview (top), Latency, Errors, Throughput, Resources. Users scan top-to-bottom from high-level health to detailed metrics. Collapsed rows hide detail until needed, keeping the default view clean.
7. **Add annotations for context.** Configure deployment annotations from CI/CD, incident annotations from PagerDuty, and manual annotations for important events. When a metric changes suddenly, annotations reveal whether a deployment or incident coincided, dramatically speeding investigation.
8. **Include links and drill-downs.** Add dashboard links to related dashboards (service -> database -> infrastructure). Add data links on panels that open related logs in Loki/Kibana filtered to the selected time range and service. A dashboard should be a starting point for investigation, not a dead end.
9. **Use consistent panel sizes and alignment.** Standardize on a grid layout with panels at consistent heights. Misaligned panels look unprofessional and make scanning harder. Use a 24-column grid with panels at full, half, or third width for visual consistency.
10. **Set auto-refresh and default time range.** Configure a sensible default time range (last 1 hour for operational dashboards, last 24 hours for daily trends) and auto-refresh interval (30 seconds for real-time monitoring, 5 minutes for overview dashboards). Viewers should not need to manually set these every time.

## Output Format
Grafana dashboard JSON with collapsible row organization, template variables with chaining, panels with appropriate visualization types and threshold colors, annotations for deployments and incidents, data links for drill-down, and a documented default time range and refresh interval.

## Examples

### Example 1: Service SLO Dashboard
**Prompt:** "Create a Grafana dashboard showing our API's SLO compliance with error budget tracking"
Design a dashboard with a top row showing current SLO compliance percentage (stat panel, green/red threshold at 99.9%), remaining error budget (gauge), and burn rate (time series with threshold annotations). Second row shows request rate, error rate by status code, and latency percentiles (p50, p95, p99). Variables for service and environment. Annotations for deployments.

### Example 2: Kubernetes Cluster Overview
**Prompt:** "Build a dashboard to monitor our Kubernetes cluster health and resource utilization"
Create a top row of stat panels: total pods running, failed pods, node count, and cluster CPU/memory utilization. Second row: time series for pod restart count by namespace, node CPU/memory utilization with capacity lines. Third row: heatmap of pod scheduling latency, table of top resource consumers by namespace. Variable for cluster and namespace with chaining.

## Advanced Techniques
- **Grafonnet library** -- Define dashboards programmatically using Jsonnet with the Grafonnet library for type-safe panel construction, reusable components, and dashboard generation across services
- **Alert integration in panels** -- Overlay alert state on time series panels so the dashboard shows when alerts were firing alongside the metric that triggered them
- **Transformations for calculated fields** -- Use Grafana transformations to compute ratios, merge queries, and create calculated fields without modifying the underlying data source queries
- **Dashboard as library panels** -- Create reusable library panels for common visualizations (standard latency panel, error rate panel) that are shared across dashboards and update everywhere when modified

## Common Mistakes
- Dashboards with 30+ panels that cause information overload, slow rendering, and make it impossible to find the signal that matters
- Missing time range selector or auto-refresh setting, forcing users to manually configure viewing parameters every session
- Panels without descriptions explaining what the metric represents, what normal values look like, and when the viewer should take action
- Using averages instead of percentiles for latency panels, which hide the tail latency that affects the worst user experiences
- Not using variables, leading to dozens of nearly identical dashboards per environment that drift out of sync over time
` },
  { id: 'alerting-rules', name: 'Alerting Rule Design', category: 'devops', description: 'Design effective alerting rules that reduce noise, prevent alert fatigue, and trigger on actionable conditions.', tags: ['alerting', 'monitoring', 'pagerduty', 'oncall'], downloads: 3740, badge: '', date: '2026-02-22', content: `---
name: Alerting Rule Design
trigger: When designing alerting rules or configuring alert notifications
version: 1.0.0
---

# Alerting Rule Design

## Purpose
Design alerting rules that notify the right people about actionable issues without causing alert fatigue. The goal is that every alert that fires requires a human to do something, and every significant incident is detected before users report it. Alert fatigue -- where on-call engineers ignore alerts because most are noise -- is the primary failure mode of monitoring systems, and it stems from poorly designed alerting rules.

## When to Trigger
- Defining alerting rules for a new service being deployed to production
- Reducing alert noise for an on-call rotation that is overwhelmed with false positives
- Implementing SLO-based alerting to replace static threshold alerts
- Setting up alert routing and escalation policies in PagerDuty, OpsGenie, or Alertmanager

## Context Gathering
Before starting, check:
- What SLOs exist for the service (availability, latency targets) that should drive alerting thresholds
- What the current alert volume is and what percentage of alerts are actionable vs. false positives
- How the on-call rotation is structured (primary, secondary, escalation) for routing decisions
- What runbooks exist and whether alert-to-runbook linking is already established

## Core Rules

1. **Alert on symptoms, not causes.** Alert when users are affected: high error rate, increased latency, failed transactions. Not on causes: high CPU (may be normal under load), single pod restart (Kubernetes self-heals). Symptom-based alerts are more actionable because they directly indicate user impact.
2. **Use multi-window burn rate for SLO alerts.** Instead of static thresholds, alert based on error budget consumption rate. Fast burn (5% of budget consumed in 1 hour) pages immediately. Slow burn (10% of budget consumed in 6 hours) creates a ticket. This approach dramatically reduces false positives compared to static threshold alerts.
3. **Set appropriate severity levels.** Critical/P1: user-facing impact requiring immediate response, routed to phone/SMS. Warning/P2: degraded but functional, respond within business hours, routed to Slack. Info: awareness only, no action needed, logged to dashboard. Consistent severity levels enable correct routing and response prioritization.
4. **Include runbook links in every alert.** Every alert must include a link to a runbook explaining what the alert means, how to investigate, common resolutions, and escalation path. An alert without a runbook wastes the on-call engineer's time while they search for context at 3 AM.
5. **Tune alerts continuously.** Review alerts monthly. Track: alerts that were not actionable (false positives), incidents that were missed (false negatives), time to acknowledge, and time to resolve. Delete alerts nobody acts on. An untuned alerting system degrades into noise within months.
6. **Use appropriate for: durations.** Require alert conditions to persist for a duration before firing: 5 minutes for most alerts, 1 minute for critical user-facing issues, 15 minutes for capacity warnings. This eliminates transient spikes from triggering unnecessary pages.
7. **Group related alerts to reduce noise.** Configure Alertmanager group_by labels (service, environment) so related alerts arrive as a single notification. Five alerts about the same service failure should produce one notification with context, not five separate pages.
8. **Route alerts based on ownership.** Route alerts to the team that owns the service, not to a generic operations channel. Use labels (team, service, tier) for routing decisions. The team that builds the service should operate it and receive its alerts.
9. **Implement inhibition for cascading failures.** Configure alert inhibition so that when a database is down, the 50 dependent services do not all page separately. The database alert inhibits downstream service alerts, reducing noise during cascading failures.
10. **Test alerting rules before production.** Use amtool or promtool to validate alerting rules syntactically. Use unit test frameworks (promtool test rules) with sample data to verify alerts fire when expected and stay silent when conditions are not met. Untested alert rules have the same risk as untested code.

## Output Format
Alerting rules with PromQL/LogQL expressions, for: durations, severity labels, Alertmanager routing configuration with grouping and inhibition, runbook URL annotations, and example Alertmanager configuration for routing and notification channels.

## Examples

### Example 1: SLO-Based API Alerting
**Prompt:** "Create alerting rules for our API that has a 99.9% availability SLO and 200ms p99 latency target"
Define a multi-window burn rate alert: fast burn alerts when 5% of the 30-day error budget is consumed in 1 hour (rate of 36x normal), slow burn when 10% is consumed in 6 hours (rate of 12x). Add a latency alert for p99 exceeding 200ms for more than 5 minutes. Route fast burn to PagerDuty P1, slow burn to Slack as P2. Both include runbook links.

### Example 2: Infrastructure Capacity Alerts
**Prompt:** "Set up alerts for our Kubernetes cluster before it runs out of resources"
Create predictive alerts using linear prediction: alert when disk usage will exceed 90% within 4 hours based on current growth rate. Alert when cluster CPU or memory reservation exceeds 80% for 15 minutes (new pods cannot schedule). Route capacity alerts as P2 during business hours. Include runbook with scaling procedures.

## Advanced Techniques
- **Dead man's switch alerts** -- Create a Watchdog alert that always fires and route it to a dead man's switch service (Deadman's Snitch, PagerDuty heartbeat). If the alert stops firing, the monitoring system itself is broken.
- **Anomaly detection** -- Use Prometheus predict_linear() or external ML tools to detect deviations from normal patterns rather than static thresholds, catching issues that occur at unusual times when normal baselines differ
- **Alert correlation** -- Use PagerDuty Event Intelligence or BigPanda to automatically correlate related alerts across services, presenting a unified incident view instead of separate alert streams
- **Seasonal thresholds** -- Use recording rules to compute day-of-week and hour-of-day baselines, enabling alerts that adapt to expected traffic patterns (higher thresholds during peak hours, lower during off-peak)

## Common Mistakes
- Alerting on every metric crossing a threshold, creating alert fatigue where the on-call engineer ignores all alerts because most are not actionable
- Alerts without clear severity or routing, causing everything to go to the same channel where critical signals are lost in noise
- Static thresholds that do not account for time-of-day patterns, triggering nightly during low-traffic periods when metrics naturally change
- Missing for: duration on alerts, causing transient 30-second spikes to page the on-call engineer unnecessarily
- Not implementing inhibition rules, so a single infrastructure failure generates dozens of dependent service alerts simultaneously
` },
  { id: 'elk-logging', name: 'ELK Log Aggregation', category: 'devops', description: 'Set up the ELK stack (Elasticsearch, Logstash, Kibana) for centralized log aggregation and analysis.', tags: ['elk', 'elasticsearch', 'logstash', 'kibana'], downloads: 3580, badge: '', date: '2026-03-05', content: `---
name: ELK Log Aggregation
trigger: When setting up centralized logging with ELK or log aggregation
version: 1.0.0
---

# ELK Log Aggregation

## Purpose
Set up centralized log aggregation with the ELK stack (Elasticsearch, Logstash/Fluentd, Kibana) for searchable, analyzable logs across all services. Centralized logging is essential for debugging distributed systems where a single request traverses multiple services. Without it, engineers spend hours SSH-ing into individual servers and grep-ing through local log files during incidents.

## When to Trigger
- Setting up centralized logging for a new platform or migrating from file-based logging
- Troubleshooting Elasticsearch performance issues (slow queries, high disk usage, mapping explosions)
- Designing log retention and lifecycle management policies
- Creating Kibana dashboards for operational visibility and error investigation

## Context Gathering
Before starting, check:
- How many services and hosts will ship logs, and what the estimated daily log volume is (GB/day determines cluster sizing)
- Whether applications emit structured JSON logs or unstructured text that needs parsing
- What compliance requirements exist for log retention (30 days, 1 year, 7 years)
- Whether the team prefers the ELK stack, or alternatives like Loki/Grafana or Datadog are viable options

## Core Rules

1. **Use Filebeat or Fluentd as log shippers.** Deploy lightweight agents on each host to collect and forward logs. Filebeat for simplicity and low overhead, Fluentd for complex routing and transformation. Use Kubernetes DaemonSet for container log collection. Never ship logs directly from applications to Elasticsearch.
2. **Parse and structure logs in the pipeline.** Use Logstash grok patterns or Fluentd parsers to extract fields from unstructured log lines. Better yet: emit structured JSON logs from applications so no parsing is needed. Always add metadata labels (host, service, environment, version) for filtering.
3. **Design index patterns for retention.** Use daily indexes (logs-2026.01.15) for easy lifecycle management. Configure ILM (Index Lifecycle Management) to move old indexes to warm/cold storage tiers and delete after the retention period (30-90 days). This keeps hot storage costs manageable while retaining logs for compliance.
4. **Create useful Kibana dashboards.** Build dashboards for error rate by service, top error messages, request latency distribution, and log volume trends. Save common searches as dashboards for quick access during incidents. Use Kibana Lens for ad-hoc exploration without writing raw queries.
5. **Manage index templates and mappings.** Define field types explicitly (keyword vs text, date format, numeric types) in index templates. Apply templates automatically to new indexes. Avoid dynamic mapping in production, which causes field explosion and type conflicts when unexpected fields appear.
6. **Size the Elasticsearch cluster correctly.** Plan for hot nodes (fast SSDs for recent logs), warm nodes (larger HDD for older logs), and the ingest pipeline. Use 3 master-eligible nodes for quorum. Size shards at 20-50GB each. Too many small shards waste resources, too few large shards slow queries.
7. **Implement log sampling for high-volume services.** For services that emit thousands of log lines per second, sample non-error logs at 10-50% in the shipping pipeline. Keep 100% of error and warning logs. This dramatically reduces storage costs while preserving diagnostic value.
8. **Add correlation IDs to all log entries.** Include trace_id or correlation_id in every log line so you can follow a request across services. Configure the application to propagate these IDs. In Kibana, filtering by trace_id instantly shows all logs for a single request path.
9. **Secure Elasticsearch access.** Enable Elasticsearch security (X-Pack or OpenSearch Security). Use TLS for node-to-node and client-to-node communication. Implement RBAC so developers can search their own service's indexes without accessing other teams' sensitive logs.
10. **Monitor the logging pipeline itself.** Track Filebeat/Fluentd throughput, Logstash pipeline latency, Elasticsearch indexing rate, and cluster health. A broken logging pipeline means flying blind during the next incident. Alert on pipeline backpressure and Elasticsearch cluster yellow/red status.

## Output Format
ELK stack deployment configuration with Filebeat/Fluentd shipping config, Logstash pipeline definitions, Elasticsearch index templates with explicit mappings, ILM policy for lifecycle management, Kibana dashboard definitions, and cluster monitoring setup.

## Examples

### Example 1: Kubernetes Log Aggregation
**Prompt:** "Set up ELK to collect logs from all pods in our Kubernetes cluster"
Deploy Filebeat as a DaemonSet that reads container logs from /var/log/containers/. Configure Filebeat autodiscover with kubernetes provider to add pod metadata (namespace, labels, container name) to every log event. Ship to Logstash for JSON parsing and enrichment. Create index pattern logs-k8s-* with ILM policy: hot (7 days, SSD), warm (23 days, HDD), delete after 30 days. Build a Kibana dashboard with namespace and pod filters.

### Example 2: Multi-Environment Log Separation
**Prompt:** "Configure ELK so each environment's logs are separated and production logs have longer retention"
Use Logstash conditionals to route logs to environment-specific indexes: logs-prod-*, logs-staging-*, logs-dev-*. Apply different ILM policies: production retains 90 days (compliance requirement), staging 14 days, development 3 days. Configure Kibana spaces per team with index pattern restrictions so each team sees only their relevant environments.

## Advanced Techniques
- **Elasticsearch cross-cluster search** -- Federate queries across multiple Elasticsearch clusters (one per region or team) without copying data, enabling global log search from a single Kibana instance
- **Runtime fields** -- Define fields at query time for ad-hoc analysis without re-indexing, useful for parsing new patterns from existing data during incident investigation
- **Elasticsearch transforms** -- Create scheduled aggregations that pre-compute error counts, latency percentiles, and log volumes per service, powering summary dashboards without running expensive aggregations on raw data
- **Logstash dead letter queue** -- Configure Logstash DLQ to capture events that fail processing instead of dropping them, enabling later replay after fixing parsing issues

## Common Mistakes
- Dynamic field mapping without limits, causing mapping explosion that crashes Elasticsearch when applications log arbitrary JSON with thousands of unique field names
- Storing debug-level logs in production, which can increase log volume by 10-100x and overwhelm storage without providing proportional diagnostic value
- Single-node Elasticsearch for production, which provides no redundancy and loses all logs if the node fails or needs maintenance
- Not setting shard count appropriately, leading to thousands of tiny shards (oversharding) that consume excessive memory and slow cluster operations
- Missing pipeline monitoring, so log shipping silently fails and the team only discovers it when they cannot find logs during an incident
` },
  { id: 'apm-setup', name: 'Application Performance Monitoring', category: 'devops', description: 'Set up APM tooling to monitor application performance, detect bottlenecks, and track user experience.', tags: ['apm', 'performance', 'monitoring', 'new-relic'], downloads: 3020, badge: '', date: '2026-03-22', content: `---
name: Application Performance Monitoring
trigger: When setting up APM or application performance monitoring tools
version: 1.0.0
---

# Application Performance Monitoring

## Purpose
Set up application performance monitoring to detect bottlenecks, track response times, and understand real user experience in production environments. APM provides distributed tracing that follows a single request across microservices, revealing exactly where time is spent. Combined with metrics and logs, APM enables teams to identify the root cause of performance degradation in minutes rather than hours.

## When to Trigger
- Deploying a new service to production that needs performance visibility
- Investigating performance complaints or SLO violations in existing services
- Setting up distributed tracing across a microservice architecture
- Implementing Real User Monitoring (RUM) for frontend performance tracking

## Context Gathering
Before starting, check:
- What APM tool the organization uses (Datadog APM, New Relic, Elastic APM, Jaeger/Tempo, AWS X-Ray)
- What languages and frameworks the services use (determines available auto-instrumentation agents)
- Whether OpenTelemetry is already in use or preferred for vendor-neutral instrumentation
- What the expected request volume is (determines sampling strategy to control costs and overhead)

## Core Rules

1. **Instrument key transactions.** Track response time, throughput, and error rate for every HTTP endpoint and background job. Use auto-instrumentation to cover HTTP, database, and cache calls automatically. Add custom spans for business-critical operations (payment processing, search ranking) that auto-instrumentation cannot capture.
2. **Set performance baselines and budgets.** Establish p50, p95, and p99 latency baselines per endpoint using at least two weeks of production data. Set budgets: API responses under 200ms at p95, page loads under 2 seconds. Alert when baselines degrade by 20% or more to catch regressions before users notice.
3. **Track database query performance.** APM agents automatically capture SQL queries and execution times. Use this data to identify slow queries (over 100ms), N+1 query patterns, and missing indexes. Most application performance issues originate in the database layer, making this the highest-value instrumentation.
4. **Correlate metrics, traces, and logs.** Link APM traces with log entries via trace_id injected into log context. This enables clicking from a slow trace directly to its related log entries. Three-pillar observability (metrics, traces, logs) dramatically speeds root cause analysis.
5. **Monitor real user experience.** Real User Monitoring (RUM) captures actual browser and mobile performance from end users. Track Core Web Vitals (LCP, INP, CLS). Segment by geography, device type, and connection speed to identify performance issues affecting specific user populations.
6. **Implement intelligent sampling.** Sample 100% of error traces and slow traces (above p99). Sample normal traces at 1-10% depending on volume. Head-based sampling decides at request start, tail-based sampling decides after the request completes (captures interesting traces but requires more infrastructure).
7. **Add service dependency mapping.** Use trace data to automatically build a service dependency graph showing which services call which others, with latency and error rates on each edge. This map reveals critical paths, single points of failure, and unexpected dependencies.
8. **Track deployment impact on performance.** Correlate deployment markers with performance metrics to instantly see whether a deploy caused regression. APM tools that overlay deployment events on latency charts make it trivial to identify "it was fine until we deployed at 2 PM."
9. **Monitor asynchronous operations.** Instrument message queue consumers, scheduled jobs, and event handlers with the same trace context as HTTP endpoints. Background job performance affects user experience indirectly through delayed processing, failed retries, and queue buildup.
10. **Use OpenTelemetry for vendor neutrality.** Instrument applications with OpenTelemetry SDK and export traces/metrics to any backend. This avoids vendor lock-in and allows switching between Datadog, Jaeger, Tempo, or New Relic without re-instrumenting applications.

## Output Format
APM agent configuration with auto-instrumentation setup, custom span definitions for business operations, sampling configuration, performance baselines with alerting thresholds, RUM integration, and service dependency map visualization.

## Examples

### Example 1: Node.js Microservice with OpenTelemetry
**Prompt:** "Add distributed tracing to our Node.js Express services that communicate via HTTP and RabbitMQ"
Install @opentelemetry/sdk-node with auto-instrumentation for Express, HTTP, and amqplib. Configure a BatchSpanProcessor exporting to an OTLP endpoint (Jaeger or Tempo). Propagate W3C trace context through HTTP headers and RabbitMQ message properties so traces span across service boundaries. Add custom spans around business logic like order processing.

### Example 2: Performance Regression Detection
**Prompt:** "Set up APM alerting to catch performance regressions from deployments automatically"
Configure deployment markers from CI/CD to the APM tool. Create alerts that compare the p95 latency of each endpoint in the 30 minutes after deployment against the 24-hour baseline. If any endpoint degrades by more than 25%, alert the deploying team with a link to the comparison view. Include the trace for the slowest request in the alert.

## Advanced Techniques
- **Continuous profiling** -- Use always-on production profiling (Pyroscope, Datadog Continuous Profiler) to identify CPU and memory hotspots without the overhead of traditional profilers
- **Span-level SLOs** -- Set SLO targets on individual spans (database queries under 50ms, external API calls under 500ms) rather than just overall endpoint latency, pinpointing which component is consuming the budget
- **Trace-based testing** -- Capture production traces and replay them in staging to verify that performance characteristics are consistent across environments
- **eBPF-based instrumentation** -- Use eBPF tools (Pixie, Cilium) for zero-code instrumentation that captures HTTP, gRPC, and database calls at the kernel level without any application modifications

## Common Mistakes
- APM agents in production without sampling, adding overhead to every request and generating enormous data volumes that are expensive to store and slow to query
- Ignoring background job performance because it does not directly affect HTTP response times, while slow jobs cause delayed emails, stale caches, and processing backlogs
- Alert thresholds based on averages instead of percentiles, hiding the fact that 1% of users experience 10x the average latency
- Not propagating trace context across asynchronous boundaries (message queues, event buses), breaking distributed traces at service boundaries
- Instrumenting only the happy path without adding spans for error handling, retry logic, and fallback paths that execute during failures
` },
  { id: 'uptime-monitoring', name: 'Uptime & Synthetic Monitoring', category: 'devops', description: 'Set up external uptime monitoring with synthetic checks, SSL monitoring, and incident detection.', tags: ['uptime', 'synthetic', 'monitoring', 'availability'], downloads: 2540, badge: '', date: '2026-04-01', content: `---
name: Uptime & Synthetic Monitoring
trigger: When setting up uptime monitoring or synthetic checks
version: 1.0.0
---

# Uptime & Synthetic Monitoring

## Purpose
Monitor service availability from outside your infrastructure to detect outages that internal monitoring cannot see. Synthetic checks continuously verify critical user journeys and API endpoints from the perspective of real users worldwide. When your cloud provider has a networking issue, your Prometheus may report everything as healthy while external users cannot reach your service -- external synthetic monitoring catches exactly these blind spots.

## When to Trigger
- Setting up availability monitoring for a newly launched service or API
- Implementing a public status page for customer-facing transparency
- Verifying that CDN, DNS, and SSL configurations are working correctly from all regions
- Monitoring third-party service dependencies (payment processors, auth providers)

## Context Gathering
Before starting, check:
- What the critical user journeys are (login, checkout, API health, key page loads) that determine whether the service is "up"
- What SLA commitments exist that require availability measurement and reporting
- From which geographic regions users access the service (determines monitoring locations)
- Whether a public status page is needed and what tool to use (Statuspage, Betteruptime, Instatus)

## Core Rules

1. **Monitor from multiple geographic locations.** Check from at least 3 regions (US, EU, Asia-Pacific). Compare response times across regions to detect geographic performance disparities. Regional outages from DNS, CDN, or cloud provider issues are invisible to single-location monitoring.
2. **Check what matters to users.** Monitor critical endpoints: login page, API health, checkout flow, and homepage. Use multi-step synthetic checks that execute user journeys (login, search, add to cart, checkout). Verify response content, not just status code -- a 200 response with an error message is still broken.
3. **Set check intervals by criticality.** Critical revenue paths: every 1 minute. Standard pages and APIs: every 5 minutes. Non-critical internal tools: every 15 minutes. More frequent checks detect outages faster and improve MTTD (Mean Time To Detect) at the cost of higher monitoring spend.
4. **Configure escalating alerts.** Single failure: recheck immediately from a different location to confirm. 2 consecutive failures: alert on-call via Slack. 3 consecutive failures from multiple locations: page via PagerDuty/phone. Downtime exceeding 5 minutes: escalate to management and update status page.
5. **Monitor SSL certificate expiry.** Alert at 30, 14, and 7 days before expiry. Check certificate chain validity and intermediate certificate presence. Monitor certificate transparency logs for unauthorized certificates issued for your domain by compromised CAs.
6. **Integrate with a public status page.** Automatically update status page components based on synthetic check results. Provide real-time availability data to customers. Historical uptime data demonstrates SLA compliance and builds trust.
7. **Monitor third-party dependencies separately.** Create dedicated checks for external services your application depends on (Stripe, Auth0, SendGrid). When a third-party dependency fails, your team needs to know immediately to activate fallback behavior or communicate impact.
8. **Track response time trends, not just availability.** A service can be "up" while response times degrade from 200ms to 5 seconds. Track p50 and p95 response times from synthetic checks and alert on performance degradation, not just complete outages.
9. **Use realistic synthetic browser checks.** For web applications, use browser-based synthetic checks (Puppeteer, Playwright) that render JavaScript, execute user interactions, and measure Core Web Vitals. API-only checks miss frontend performance issues.
10. **Deduplicate alerts from multiple locations.** Require failures from at least 2 of 3 monitoring locations before alerting. A single-location failure usually indicates a monitoring infrastructure issue, not a real outage. Multi-location confirmation eliminates these false positives.

## Output Format
Synthetic monitoring configuration with check definitions (URL, expected status, content match, multi-step flows), monitoring location selection, alert escalation rules with multi-location confirmation, SSL certificate monitoring, and status page integration.

## Examples

### Example 1: E-Commerce Platform Monitoring
**Prompt:** "Set up synthetic monitoring for our e-commerce site covering the critical purchase flow"
Create checks for homepage (every 2 min, 5 locations), product search API (every 1 min, 3 locations), and a multi-step browser check: navigate to homepage, search for a product, add to cart, proceed to checkout, verify cart total displays correctly (every 5 min, 3 locations). Alert on 2 consecutive failures from 2+ locations. Auto-update Statuspage components.

### Example 2: API Platform Health
**Prompt:** "Monitor our public API endpoints from multiple regions with latency tracking"
Create API checks for authentication (POST /auth/token), core data endpoints (GET /api/v2/resources), and webhook delivery (POST to a test endpoint). Check every 1 minute from 5 global regions. Track response time trends and alert when p95 latency exceeds 500ms or when any region's p50 exceeds 1 second. Publish availability metrics to the developer portal status page.

## Advanced Techniques
- **Synthetic transaction monitoring** -- Execute real API transactions (create test orders, submit test forms) that exercise the full stack including database writes, then clean up test data automatically
- **Visual regression detection** -- Capture screenshots during browser-based synthetic checks and alert on unexpected visual changes that might indicate a broken deployment
- **Custom metrics from synthetics** -- Extract business metrics from synthetic checks (shopping cart total, search result count) to detect functional regressions that are not outages but are still broken
- **Private location monitoring** -- Deploy synthetic check agents inside your private network to monitor internal services, VPN endpoints, and private APIs that external monitors cannot reach

## Common Mistakes
- Single-location monitoring that misses regional outages affecting users in specific geographies while reporting all-green from the monitoring location
- Checking only the homepage, which may be cached by CDN and respond normally while the API and dynamic functionality are completely down
- Alert fatigue from flapping checks that alert on every transient network glitch instead of requiring consecutive failures from multiple locations
- Not verifying response content, where a 200 OK status code masks an error page or maintenance message being served to users
- No status page integration, forcing customer support to manually communicate outage status while engineering investigates
` },
  { id: 'incident-runbooks', name: 'Incident Runbook Creation', category: 'devops', description: 'Create actionable incident runbooks with diagnostic steps, remediation procedures, and escalation paths.', tags: ['incidents', 'runbooks', 'sre', 'operations'], downloads: 2870, badge: '', date: '2026-03-12', content: `---
name: Incident Runbook Creation
trigger: When creating incident runbooks or emergency response procedures
version: 1.0.0
---

# Incident Runbook Creation

## Purpose
Create clear, actionable runbooks that enable any on-call engineer to diagnose and resolve incidents quickly, regardless of their familiarity with the service. Runbooks encode tribal knowledge into repeatable procedures, reducing mean time to recovery from hours to minutes. Without runbooks, incident response depends on having the right person available -- with runbooks, any competent engineer can follow a structured path to resolution.

## When to Trigger
- Creating operational documentation for a new service being deployed to production
- After an incident where the on-call engineer struggled because no runbook existed
- When defining alerting rules that need paired response procedures
- During on-call handoff preparation to ensure coverage gaps are documented

## Context Gathering
Before starting, check:
- What alerts exist for the service and what conditions trigger each one
- What the most common failure modes have been historically (past incidents, post-mortems)
- What tools and access the on-call engineer has available (kubectl, AWS console, database access, VPN)
- Who the subject matter experts are for escalation when standard remediation does not work

## Core Rules

1. **Structure every runbook consistently.** Include: alert name, what the alert means in plain language, user impact description, diagnostic steps (numbered commands to run), remediation steps (specific actions with rollback), escalation path with contact details, and links to related dashboards and log queries.
2. **Write for the 3 AM engineer.** Assume the reader is tired, stressed, and unfamiliar with the service. Use numbered steps, never paragraphs. Provide copy-pasteable commands with clear variable placeholders (replace YOUR_SERVICE_NAME). Assume no tribal knowledge.
3. **Include diagnostic decision trees.** Structure diagnosis as: if metric X is high, check Y. If Y is normal, check Z. If Z is abnormal, take action A. Guide the engineer through systematic elimination without requiring deep system knowledge. Every branch should terminate at a specific action.
4. **Document common resolutions with exact commands.** "Restart the service: kubectl rollout restart deployment/api -n production". "Scale up: kubectl scale deployment/api --replicas=5 -n production". "Rollback: helm rollback api 1 -n production". Include the exact namespace and context for every command.
5. **Review and update after every incident.** During post-mortems, update the runbook with new diagnostic steps, missed scenarios, and lessons learned. Date-stamp all updates. If a runbook is consistently insufficient, prioritize its improvement in the next sprint.
6. **Include a "first 5 minutes" section.** The most critical part of any runbook is what to do immediately: confirm the alert is real, assess severity, communicate to the team, and start diagnosis. A consistent opening procedure reduces panic and ensures communication happens before deep debugging.
7. **Provide rollback procedures for every remediation.** Every action in the runbook should have a corresponding undo step. If "restart the service" makes things worse, the engineer needs to know what to try next. Never leave the engineer at a dead end.
8. **Link to pre-built log and dashboard queries.** Include direct URLs to Kibana/Grafana with filters pre-set for the relevant service and time range. The engineer should click a link and immediately see relevant data, not spend 5 minutes building a query while the outage continues.
9. **Specify when to escalate, not just how.** Define clear escalation triggers: "If the issue is not resolved within 15 minutes, escalate to the platform team. If data loss is suspected, escalate to the database team immediately regardless of time spent." Time-bound escalation prevents engineers from spinning too long.
10. **Version and review runbooks quarterly.** Schedule a quarterly review of all runbooks even if no incidents have triggered them. Infrastructure changes, dependency updates, and team changes can make runbooks stale. Outdated runbooks are worse than no runbook because they provide false confidence.

## Output Format
Incident runbook document with alert context section, first 5 minutes checklist, diagnostic decision tree with copy-pasteable commands, remediation steps with rollback procedures, escalation triggers and contacts, direct links to dashboards and log queries, and a revision history.

## Examples

### Example 1: High Error Rate Alert Runbook
**Prompt:** "Create a runbook for when our API error rate exceeds 5%"
Structure the runbook: First 5 minutes (verify in Grafana dashboard, check if a deploy happened in the last hour, communicate in #incidents Slack channel). Decision tree: if errors are 5xx, check pod logs for exceptions; if errors are concentrated on one endpoint, check that endpoint's dependencies; if errors started after a deploy, initiate rollback. Include helm rollback command with exact arguments. Escalation: 15 minutes without resolution, page the backend team lead.

### Example 2: Database Connection Exhaustion
**Prompt:** "Write a runbook for when PostgreSQL connection count hits the maximum"
Document the alert condition (active connections over 90% of max_connections). Diagnostic steps: query pg_stat_activity to identify connection sources, check for long-running transactions with pg_stat_activity.state, identify which application pods are holding connections. Remediation: terminate idle connections with pg_terminate_backend(), restart misbehaving application pods, increase connection pool limits if appropriate. Escalation: if connections are from an unknown source, escalate to security team.

## Advanced Techniques
- **Runbook automation** -- Use tools like Rundeck or PagerDuty Runbook Automation to make runbook steps executable, allowing engineers to run diagnostic commands directly from the runbook interface
- **Runbook testing** -- Schedule regular "runbook drills" where engineers follow runbooks for simulated incidents, identifying gaps and outdated commands before real incidents expose them
- **Contextual runbooks** -- Integrate runbooks into alerting tools so the alert notification includes the relevant runbook steps inline, reducing the number of context switches during response
- **Runbook metrics** -- Track which runbooks are used, which steps engineers skip or modify, and resolution success rate per runbook to identify runbooks that need improvement

## Common Mistakes
- Vague instructions like "check the logs" without specifying which logs, where to find them, what to search for, and what constitutes a problem
- Runbooks that require tribal knowledge not written down, rendering them useless for engineers who have not been on the team for years
- Missing escalation path that leaves the on-call engineer stuck without knowing who to call when standard remediation fails
- Runbook steps that require access the on-call engineer does not have (production database access, cloud console permissions), discovered only during a real incident
- Writing runbooks once and never updating them, so commands reference services that have been renamed, moved, or decommissioned
` },
  { id: 'oncall-rotation', name: 'On-Call Rotation Management', category: 'devops', description: 'Design sustainable on-call rotations with proper scheduling, escalation policies, and workload balance.', tags: ['oncall', 'pagerduty', 'incident-response', 'sre'], downloads: 2180, badge: '', date: '2026-04-08', content: `---
name: On-Call Rotation Management
trigger: When setting up on-call rotations or incident response processes
version: 1.0.0
---

# On-Call Rotation Management

## Purpose
Design sustainable on-call rotations that provide reliable incident coverage without burning out team members. On-call is often the largest source of engineer dissatisfaction and attrition, so getting it right is essential for both operational reliability and team retention. A well-managed rotation balances rapid incident response with quality of life through clear policies, fair compensation, and continuous improvement of alert quality.

## When to Trigger
- Establishing a new on-call rotation for a team taking ownership of production services
- Redesigning an existing rotation that has high burnout, slow response times, or coverage gaps
- Merging on-call rotations during team reorganizations
- Implementing PagerDuty, OpsGenie, or other incident management tooling

## Context Gathering
Before starting, check:
- How many engineers are available for the rotation (minimum 4 for sustainability, ideally 6-8)
- What the current alert volume is per week and what percentage of alerts are actionable vs. noise
- Whether the team is distributed across time zones (enables follow-the-sun rotation)
- What compensation and time-off policies exist or need to be established for on-call duties

## Core Rules

1. **Rotate weekly with handoff rituals.** One week per engineer in the rotation. Conduct a handoff meeting to discuss active issues, recent deployments, and areas of concern. Document handoff notes in a shared location. Minimum 4 people in rotation for sustainability; fewer than that means on-call every month, which leads to burnout.
2. **Define clear escalation policies.** Primary on-call: acknowledge within 5 minutes, resolve or escalate within 30 minutes. Secondary on-call: backup if primary does not acknowledge within the timeout. Manager escalation: if unresolved after 1 hour or if severity is P1/critical from the start.
3. **Compensate on-call fairly.** Provide an on-call stipend for availability during the rotation week. Pay additional compensation for incidents handled outside business hours. Offer comp time after high-incident rotations. Track and report toil hours per engineer to management.
4. **Set quiet hours policies.** Not all alerts need immediate 3 AM response. P3/P4 alerts queue until business hours. Only P1/P2 alerts page during nights and weekends. Regularly review which alerts page at night and either fix the underlying issue or reclassify the severity.
5. **Track on-call health metrics.** Monitor pages per shift, time to acknowledge, time to resolve, and pages outside business hours. Uneven distribution across shifts indicates that some weeks are worse than others -- investigate and fix the noisiest alerts or rebalance the rotation.
6. **Implement follow-the-sun for distributed teams.** If the team spans time zones, route alerts to the engineer whose local time is during business hours. This eliminates nighttime pages entirely for most incidents. Requires at least 2-3 time zone coverage with sufficient staff in each.
7. **Establish on-call expectations in writing.** Document: response time expectations, what tools and access are required, what constitutes a pageable vs. non-pageable issue, and what the on-call engineer is expected to do vs. hand off to the next business day. Written expectations prevent ambiguity and disputes.
8. **Run on-call retrospectives.** After each rotation (or weekly for the team), review what paged, what was actionable, and what should change. This is the primary mechanism for reducing on-call burden over time. Without retrospectives, alert noise grows unchecked.
9. **Provide shadow rotations for new team members.** New engineers shadow the primary on-call for one full rotation before taking primary responsibility. The shadow receives all alerts but is not expected to respond alone. This builds confidence and ensures the new engineer knows the tools and runbooks.
10. **Maintain a coverage calendar for holidays and vacations.** Require on-call engineers to find a swap if they cannot cover their scheduled rotation. Keep a coverage calendar visible to the team. Never leave a gap in on-call coverage because someone assumed someone else would cover.

## Output Format
On-call schedule configuration in PagerDuty/OpsGenie with primary and secondary rotations, escalation policies with timeout thresholds, compensation guidelines, handoff document template, on-call health dashboard tracking pages per shift and response metrics, and an on-call expectations document.

## Examples

### Example 1: Small Team Rotation
**Prompt:** "Set up an on-call rotation for our 5-person backend team"
Configure a weekly rotation in PagerDuty with 5 engineers. Primary on-call rotates Monday 10 AM to Monday 10 AM. Secondary on-call is the previous week's primary (they have context). Escalation: if primary does not ack in 5 minutes, page secondary. If secondary does not ack in 5 minutes, page engineering manager. Schedule a 15-minute handoff meeting every Monday at 10 AM.

### Example 2: Follow-the-Sun Across Time Zones
**Prompt:** "Design an on-call rotation for our team split between US-East and EU-West"
Create two rotation schedules: EU team covers 08:00-20:00 CET, US team covers 08:00-20:00 EST. During overlap hours, route to the team with more available engineers. Night hours (20:00-08:00 local) are covered by the other time zone's business hours. This eliminates nighttime pages. Each region maintains its own secondary on-call for escalation.

## Advanced Techniques
- **On-call load balancing** -- Use PagerDuty's intelligent routing to distribute incidents evenly across rotation members, compensating for weeks with unusually high or low alert volume
- **Interrupt budget** -- Track the total number of interruptions per engineer per quarter and cap it. When an engineer exceeds their interrupt budget, they are removed from the rotation until the next quarter, forcing the team to fix alert noise
- **Automated incident creation** -- Configure PagerDuty to automatically create incident tickets in Jira/Linear when alerts fire, pre-populated with runbook links and diagnostic dashboards, reducing manual overhead during response
- **On-call readiness checks** -- Run automated checks before each rotation starts to verify the on-call engineer has VPN access, necessary credentials, working pager app, and has reviewed recent deployments

## Common Mistakes
- Rotations with fewer than 4 people, resulting in on-call every 3-4 weeks which leads to burnout and attrition within months
- All alerts paging at the same severity, causing alert fatigue where the on-call engineer stops responding urgently because most alerts are noise
- No handoff process between rotations, resulting in lost context and the new on-call engineer being surprised by ongoing issues
- No compensation or recognition for on-call work, creating resentment when engineers sacrifice personal time without acknowledgment
- Not tracking on-call metrics, so management has no visibility into whether on-call burden is increasing or decreasing over time
` },
  { id: 'postmortem-templates', name: 'Post-Mortem Documentation', category: 'devops', description: 'Write blameless post-mortems that capture root causes, timeline, and actionable follow-ups for incident learning.', tags: ['postmortem', 'incidents', 'sre', 'documentation'], downloads: 2650, badge: '', date: '2026-03-28', content: `---
name: Post-Mortem Documentation
trigger: When writing post-mortem documents or incident reviews
version: 1.0.0
---

# Post-Mortem Documentation

## Purpose
Write blameless post-mortems that capture incident details, root causes, and actionable follow-ups for organizational learning. Post-mortems are the primary mechanism by which teams improve reliability over time. Without them, the same classes of failures repeat because the knowledge of what went wrong exists only in the heads of the people who responded. A well-written post-mortem prevents the same incident from happening twice.

## When to Trigger
- After any incident that caused user-facing impact (regardless of duration)
- After any incident where the response took longer than expected or revealed process gaps
- When a near-miss is identified that could have caused a major outage under slightly different conditions
- Quarterly, for reviewing patterns across smaller incidents that did not individually warrant post-mortems

## Context Gathering
Before starting, check:
- What monitoring data, alert histories, and chat logs exist from the incident timeline
- Who was involved in the incident response (responders, communicators, subject matter experts consulted)
- Whether similar incidents have occurred before and what their post-mortems recommended
- What the quantified business impact was (affected users, failed transactions, revenue loss, SLA credit)

## Core Rules

1. **Use a consistent template.** Every post-mortem includes: summary (1 paragraph), impact metrics (users affected, duration, revenue), timeline (minute-by-minute from detection to resolution), root cause analysis (5 whys), contributing factors, and action items with owners and due dates.
2. **Be blameless but accountable.** Never name individuals as the cause of an incident. Focus on systems and processes that failed to prevent human error. Write "the deploy pipeline lacked rollback automation" not "Bob deployed broken code." People make mistakes; systems should catch them.
3. **Write a detailed timeline.** Include timestamps, actions taken, decisions made, and who was involved. Example: 14:23 Alert fired for 5xx spike. 14:25 On-call acknowledged. 14:32 Identified recent deploy as likely cause. 14:35 Initiated rollback. 14:42 Service recovered. Precision in the timeline reveals where delays occurred.
4. **Action items must be specific and assigned.** Bad: "Improve monitoring." Good: "Add alert for error rate > 1% on /checkout endpoint (owner: Alice, due: Jan 30, ticket: OPS-1234)." Every action item has an owner, due date, priority, and tracking ticket. Untracked action items never get completed.
5. **Conduct a post-mortem meeting.** Review the document with all involved teams within 5 business days of the incident. Attendees add context and corrections. Focus discussion on what can be improved, not what went wrong. Publish the final document to the entire engineering organization.
6. **Identify contributing factors, not just root cause.** Most incidents have multiple contributing factors: the deploy that introduced the bug, the missing test that would have caught it, the alert that did not fire, and the runbook that was outdated. Capturing all factors produces more improvement opportunities than finding a single root cause.
7. **Include what went well.** Document what worked during the response: fast detection, effective communication, successful rollback. Reinforcing good practices is as valuable as fixing bad ones. It also makes the post-mortem meeting more constructive.
8. **Quantify the impact precisely.** Document: incident duration (detection to resolution), number of affected users, failed requests, revenue impact, SLA budget consumed, and customer support tickets generated. Quantified impact justifies the investment in prevention.
9. **Link to monitoring artifacts.** Include links to Grafana dashboards, Kibana log queries, and alert timelines from the incident period. These artifacts provide evidence for the timeline and allow reviewers to examine the incident data themselves.
10. **Follow up on action items.** Schedule a check-in 30 days after the post-mortem to verify action items are progressing. Track completion rate across all post-mortems. Organizations where action items have less than 80% completion rate are not actually learning from incidents.

## Output Format
Post-mortem document with 1-paragraph summary, quantified impact metrics, minute-by-minute timeline with linked monitoring artifacts, root cause analysis using 5 whys, contributing factors list, what went well section, prioritized action items with owners, due dates, and ticket links, and a revision history.

## Examples

### Example 1: Service Outage from Bad Deploy
**Prompt:** "Write a post-mortem for a 23-minute API outage caused by a database migration in yesterday's deployment"
Summary: 23-minute outage affecting all API users due to a migration that locked a critical table. Impact: 12,400 failed requests, 340 affected users, estimated $8,500 revenue impact. Timeline from alert to rollback to recovery. Root cause: ALTER TABLE on a high-traffic table without using pt-online-schema-change. Contributing factors: no migration review process, staging database too small to reveal locking issues. Action items: implement online DDL tooling (owner, date), add migration review checklist (owner, date), create staging database with production-scale data (owner, date).

### Example 2: Cascading Failure from Third-Party Outage
**Prompt:** "Document the incident where Stripe's 15-minute outage caused our checkout to fail for 2 hours"
Analyze why a 15-minute third-party outage caused 2 hours of impact. Root cause: the payment service had no timeout configuration, causing threads to block on Stripe API calls. Contributing factors: no circuit breaker pattern, no fallback for failed payments, health check did not verify payment service connectivity. Action items: implement circuit breaker with Polly/Resilience4j, add payment retry queue, add Stripe health to synthetic monitoring.

## Advanced Techniques
- **Incident severity classification** -- Define severity levels (SEV1-SEV4) with clear criteria for each, determining which severity levels require full post-mortems vs. lightweight reviews
- **Post-mortem gamification** -- Track and celebrate teams that produce the most impactful post-mortems with completed action items, creating positive incentives for thorough analysis
- **Pattern analysis across post-mortems** -- Quarterly review of all post-mortems to identify systemic themes (testing gaps, monitoring blind spots, deployment safety) that individual post-mortems cannot reveal
- **Pre-mortem exercises** -- Run hypothetical post-mortems for systems before incidents happen, identifying likely failure modes and mitigating them proactively

## Common Mistakes
- Blaming individuals, which creates a culture where people hide mistakes and avoid volunteering for on-call or incident response
- Action items without owners or due dates that never get completed, meaning the organization endures the incident without learning from it
- Skipping post-mortems for small incidents, missing the patterns that emerge from aggregating many small issues into systemic improvements
- Writing the post-mortem weeks after the incident when memories have faded and monitoring data has been rotated out of retention
- Treating the post-mortem as a one-time document rather than following up on action item completion, rendering the entire exercise performative
` },
  { id: 'sla-slo-definition', name: 'SLA/SLO/SLI Definition', category: 'devops', description: 'Define meaningful SLAs, SLOs, and SLIs that align reliability targets with business needs and user expectations.', tags: ['sla', 'slo', 'sli', 'reliability'], downloads: 3290, badge: '', date: '2026-02-18', content: `---
name: SLA/SLO/SLI Definition
trigger: When defining SLAs, SLOs, or service level indicators
version: 1.0.0
---

# SLA/SLO/SLI Definition

## Purpose
Define meaningful service level objectives that align engineering reliability targets with business needs and user expectations. SLIs measure what users experience, SLOs set internal reliability targets, and SLAs formalize external commitments. Together, they create a framework for making data-driven decisions about when to invest in reliability versus when to ship features, replacing endless debates about "how reliable should we be" with objective error budget math.

## When to Trigger
- Establishing reliability targets for a new production service
- Formalizing reliability commitments for customer-facing SLA contracts
- Implementing error budget policies to balance reliability with feature velocity
- Redesigning alerting to be SLO-based rather than threshold-based

## Context Gathering
Before starting, check:
- What the service does and who its users are (internal teams, paying customers, free users)
- What the current observed reliability is (you cannot set an SLO without a baseline)
- Whether the service has existing SLA commitments that constrain SLO choices
- What the business impact of downtime is (revenue per minute, user trust, contractual penalties)

## Core Rules

1. **Start with SLIs (Service Level Indicators).** Measure what users actually experience: request latency (p99 under 200ms), availability (successful requests / total requests), error rate (non-5xx / total), and throughput. SLIs must come from objective monitoring data, not subjective assessment.
2. **Set SLOs (Service Level Objectives) based on user needs.** 99.9% availability (8.7 hours downtime per year) is appropriate for most internal and B2B services. 99.99% for payment processing and authentication. SLOs should be achievable with the current architecture without heroic effort -- an aspirational SLO that requires constant firefighting is counterproductive.
3. **Use error budgets for velocity decisions.** Error budget equals 1 minus SLO. For 99.9%, you have 0.1% budget for errors over the measurement window. When the budget is consumed, freeze feature deployments and focus on reliability. When the budget is healthy, ship faster and take more risks. This math replaces subjective debates.
4. **SLAs are business commitments, not SLOs.** Set SLAs less strict than SLOs (SLO: 99.95%, SLA: 99.9%). SLA breach has financial or contractual consequences (service credits, contract termination). SLO breach triggers engineering response. The buffer between SLO and SLA prevents SLA violations.
5. **Measure SLOs with sliding windows.** Use 30-day rolling windows, not calendar months. Rolling windows avoid the "budget resets on the first" problem where teams take risks at the beginning of a new month. Track remaining error budget percentage continuously. Alert when the burn rate suggests the budget will be exhausted before the window closes.
6. **Define SLIs for each user journey, not just the service.** A single service may have multiple SLIs: search availability, checkout latency, image upload success rate. Each represents a different aspect of user experience. Aggregating everything into one "service availability" number hides where reliability investment is needed.
7. **Set SLO targets based on data, not aspiration.** Analyze 90 days of historical performance. If the service naturally achieves 99.95%, set the SLO at 99.9% to provide error budget for deployments and experiments. Setting the SLO above historical performance guarantees immediate budget exhaustion.
8. **Document SLO decisions and rationale.** Record why each SLO target was chosen, what user research or business requirements informed it, and when it should be reviewed. SLOs are living documents that should be revisited quarterly as the service and user expectations evolve.
9. **Implement automated error budget tracking.** Build dashboards showing remaining error budget, burn rate, and projected exhaustion date. Make this visible to the entire team. Automated tracking removes the overhead of manual SLO compliance reporting.
10. **Establish error budget policies with stakeholder agreement.** Document what happens when the error budget is exhausted: feature freeze, mandatory reliability sprint, deployment restrictions. Get product management and engineering leadership to agree on this policy before it is needed, not during an outage.

## Output Format
SLI definitions with Prometheus/monitoring queries, SLO targets with rationale and historical performance data, error budget calculations with burn rate alerting rules, SLA mapping with buffer analysis, and an error budget policy document agreed upon by engineering and product stakeholders.

## Examples

### Example 1: E-Commerce API SLOs
**Prompt:** "Define SLOs for our e-commerce API that serves both the web frontend and mobile app"
Define three SLIs: availability (non-5xx requests / total, target 99.95%), latency (p99 under 500ms for reads, under 1000ms for writes), and checkout success rate (successful checkouts / attempted checkouts, target 99.9%). Set 30-day rolling windows. Error budget for availability: 0.05% = 21.6 minutes of equivalent downtime per month. Burn rate alert: fast burn (page when consuming 5% of monthly budget in 1 hour).

### Example 2: Internal Platform SLOs
**Prompt:** "Set up SLOs for our internal CI/CD platform used by 200 developers"
Define SLIs: pipeline availability (percentage of pipelines that start within 60 seconds of trigger, target 99.5%), build success rate (non-infrastructure failures / total builds, target 99%), and artifact retrieval latency (p95 under 10 seconds). Internal services warrant lower SLO targets than customer-facing. Error budget: 0.5% availability budget = 3.6 hours/month. Budget policy: when exhausted, prioritize platform stability over new features.

## Advanced Techniques
- **Composite SLOs** -- Combine multiple SLIs into a weighted composite SLO where checkout availability counts more than search latency, reflecting actual business importance
- **User-segment SLOs** -- Set different SLO targets for different user tiers (enterprise vs. free), with enterprise SLOs driving alerting and error budget decisions
- **SLO-based feature flags** -- Automatically disable non-critical features when error budget is low, reducing system load and preserving budget for core functionality
- **SLO forecasting** -- Use linear regression on error budget consumption to predict SLO violations weeks in advance, enabling proactive reliability investment

## Common Mistakes
- Setting SLOs at 100%, which is mathematically impossible, prevents any deployments, and provides zero error budget for experimentation or maintenance
- SLOs that do not reflect real user experience, measuring internal proxy metrics that correlate poorly with what users actually care about
- SLAs stricter than SLOs, which guarantees contractual violations because the engineering response threshold (SLO) is less sensitive than the business commitment (SLA)
- Not getting product management buy-in on error budget policies, leading to conflicts when engineering wants to freeze features but product wants to ship
- Measuring SLOs over calendar months, which creates a perverse incentive to be cautious at month-end and reckless at month-start when the budget resets
` },
  { id: 'capacity-planning', name: 'Capacity Planning', category: 'devops', description: 'Plan infrastructure capacity based on growth projections, load testing, and resource utilization trends.', tags: ['capacity', 'scaling', 'planning', 'forecasting'], downloads: 2430, badge: '', date: '2026-04-12', content: `---
name: Capacity Planning
trigger: When planning infrastructure capacity or forecasting resource needs
version: 1.0.0
---

# Capacity Planning

## Purpose
Plan infrastructure capacity to handle expected growth without over-provisioning or risking outages. Capacity planning bridges the gap between "it works today" and "it will work in six months when traffic doubles." Data-driven forecasting with load testing validation ensures headroom for traffic spikes while keeping infrastructure costs justified by actual need rather than guesswork.

## When to Trigger
- Preparing for expected growth (new market launch, fundraising, viral marketing campaign)
- After load tests reveal the system is near its capacity limits
- During quarterly infrastructure reviews to right-size resources
- Before major events (Black Friday, product launches, seasonal peaks) that will create traffic surges

## Context Gathering
Before starting, check:
- What the current resource utilization looks like at average and peak (CPU, memory, disk, network, database connections)
- What the growth rate has been over the past 6-12 months (user count, request volume, data volume)
- Whether there are known upcoming events that will cause traffic spikes (marketing campaigns, launches, holidays)
- What the lead time is for scaling each resource (auto-scaling takes minutes, database scaling takes hours, new hardware takes weeks)

## Core Rules

1. **Baseline current resource utilization.** Measure CPU, memory, disk I/O, network bandwidth, and connection counts at both peak and average. Track daily, weekly, and seasonal patterns. You cannot plan capacity without knowing your current usage -- assumptions without data lead to either waste or outages.
2. **Project growth with multiple scenarios.** Linear growth: current + (monthly_growth * months). Exponential: current * (1 + growth_rate)^months. Model best case, expected case, and worst case (viral spike). Add 30% headroom above the expected case to absorb organic variations.
3. **Load test to find breaking points.** Use k6, Locust, or Artillery to simulate peak traffic at 2x current peak volume. Identify the first bottleneck (database connections, CPU, memory, network bandwidth). Scale that resource and retest. Document the verified capacity limit per service and resource.
4. **Plan for known events.** Marketing campaigns, product launches, Black Friday, and seasonal peaks require pre-scaling. Use historical data from previous events to estimate traffic multipliers. Pre-scale 24 hours before the event to allow health verification. Have runbooks for emergency manual scaling.
5. **Review quarterly and right-size.** Over-provisioned resources waste money (20-40% of cloud spend is typically waste). Under-provisioned resources risk outages. Review utilization quarterly. Downsize instances below 30% average utilization and upsize instances above 70%.
6. **Identify bottleneck resources early.** Every system has a first bottleneck: database connections, disk IOPS, network bandwidth, or CPU. Identify which resource will constrain capacity first under growth, and plan to scale or redesign that component before it becomes urgent.
7. **Account for provisioning lead time.** Auto-scaling new compute instances takes 2-5 minutes. Database scaling (RDS instance resize, adding read replicas) takes 15-60 minutes. Network changes may require support tickets. Plan capacity increases before they are urgently needed.
8. **Model costs alongside capacity.** Each capacity increase has a cost. Project infrastructure costs alongside capacity growth to give finance visibility into upcoming spend. Present capacity plans as "for X traffic growth, infrastructure cost increases by Y."
9. **Test auto-scaling behavior under realistic conditions.** Verify that auto-scaling triggers correctly and new instances become healthy within the time window your traffic pattern allows. A 5-minute scaling response is too slow for a traffic spike that reaches peak in 30 seconds.
10. **Plan for capacity in all dimensions, not just compute.** Database storage growth, log volume, backup sizes, CDN bandwidth, API rate limits on third-party services, and DNS query volume all need capacity planning. The non-obvious dimension often becomes the surprise bottleneck.

## Output Format
Capacity plan document with current utilization baseline, 3-6-12 month growth projections in multiple scenarios, load test results with identified bottlenecks and verified limits, auto-scaling configuration, cost projections, scaling thresholds for each resource dimension, and a quarterly review schedule.

## Examples

### Example 1: Pre-Launch Capacity Planning
**Prompt:** "We are launching in a new market next quarter and expect 3x our current traffic"
Baseline current utilization across all services. Load test at 3x current peak to identify bottlenecks. Create a scaling plan: pre-scale application tier to 3x replicas, add a read replica for the database, increase CDN bandwidth allocation, and verify third-party API rate limits support the projected volume. Budget the additional infrastructure cost and present to leadership with a timeline for scaling each component.

### Example 2: Database Growth Planning
**Prompt:** "Our PostgreSQL database is at 400GB and growing 30GB/month, when do we need to act?"
Project storage growth: 400GB + 30GB * months. At the current rate, the 1TB instance limit is reached in 20 months. However, query performance degrades before storage fills -- baseline current query latency and test with a dataset at 600GB and 800GB. Plan for: storage upgrade at 600GB (4-month runway), partitioning strategy design at 500GB (7-month runway), and budget for a larger instance class.

## Advanced Techniques
- **Predictive auto-scaling** -- Use AWS Predictive Scaling or custom ML models that learn traffic patterns to scale proactively based on time-of-day and day-of-week patterns
- **Chaos capacity testing** -- Combine chaos engineering with load testing by killing instances during a load test to verify the system degrades gracefully rather than failing catastrophically
- **Capacity reservation** -- Use AWS Reserved Instances or committed-use discounts for the baseline capacity you know you need, and on-demand/spot for the elastic capacity above baseline
- **Red line dashboards** -- Build dashboards showing each resource's utilization as a percentage of its known capacity limit with color thresholds, providing an at-a-glance view of how close each component is to its ceiling

## Common Mistakes
- Planning based on averages without understanding peaks, because outages happen at peak load, not average load
- Setting auto-scaling without testing scaling speed, discovering during a traffic spike that new instances take 5 minutes to become ready while the existing instances are overwhelmed
- Ignoring database and network capacity in favor of compute, when databases and network often bottleneck first due to harder scaling characteristics
- Capacity planning once and never revisiting, allowing growth to silently erode headroom until a traffic spike reveals the infrastructure is at its limit
- Not accounting for cascading capacity effects, where scaling the application tier increases load on the database, cache, and network tiers proportionally
` },
  { id: 'auto-scaling', name: 'Auto-Scaling Configuration', category: 'devops', description: 'Configure auto-scaling policies for compute resources with proper metrics, cooldowns, and scaling strategies.', tags: ['auto-scaling', 'hpa', 'aws-asg', 'elasticity'], downloads: 3860, badge: '', date: '2026-02-25', content: `---
name: Auto-Scaling Configuration
trigger: When configuring auto-scaling for compute resources
version: 1.0.0
---

# Auto-Scaling Configuration

## Purpose
Configure auto-scaling to automatically adjust compute capacity based on demand, scaling out for traffic spikes and scaling in during quiet periods. Auto-scaling is the mechanism that makes cloud infrastructure elastic -- without it, you either over-provision (wasting money during off-peak) or under-provision (degrading during peak). Correct scaling metric selection, thresholds, and cooldowns determine whether scaling responds appropriately or oscillates destructively.

## When to Trigger
- Setting up auto-scaling for new services deployed to AWS ASG, Kubernetes HPA, or cloud-managed compute
- Troubleshooting scaling behavior (too slow to respond, oscillating, not scaling in)
- Optimizing costs for services with predictable daily traffic patterns
- Preparing for events that will cause significant traffic increases

## Context Gathering
Before starting, check:
- What the workload profile is (CPU-bound, I/O-bound, memory-bound) to select the right scaling metric
- How long new instances take to start and become healthy (determines how early scaling must trigger)
- What the traffic pattern looks like (predictable daily cycle, random spikes, event-driven)
- What the cost implications of scaling are (instance costs, license costs, downstream capacity limits)

## Core Rules

1. **Scale on the right metric.** CPU utilization for compute-bound workloads. Request count per target for web servers. Queue depth for worker services. Custom metrics (database connection count, WebSocket connections, active users) when standard metrics do not correlate with actual load.
2. **Set thresholds with headroom.** Scale out at 70% CPU (not 90%, because instances take minutes to start and traffic does not wait). Scale in at 30% CPU. Use step scaling for proportional response: +1 instance at 70%, +3 at 85%, +5 at 95%. Graduating the response matches scaling speed to urgency.
3. **Configure cooldown periods.** Scale-out cooldown: 60 seconds (react quickly to increasing load). Scale-in cooldown: 300 seconds (avoid flapping when load fluctuates around the threshold). Asymmetric cooldowns ensure fast response to spikes without instability during recovery.
4. **Set minimum and maximum limits.** Minimum: at least 2 instances for high availability across availability zones. Maximum: budget ceiling plus a safety margin for legitimate traffic spikes. Maximum limits prevent runaway scaling from bugs, attacks, or retry storms consuming unlimited resources.
5. **Pre-warm before predictable events.** Schedule scale-out 30 minutes before known traffic events (product launch, marketing campaign, daily morning peak). Scheduled actions alongside reactive scaling provide the fastest possible response because instances are already warm.
6. **Test scaling behavior under load.** Run load tests that gradually increase traffic and verify instances are added at the expected thresholds. Also test sudden traffic spikes to verify step scaling responds aggressively enough. Scaling that works in theory may fail in practice due to health check delays.
7. **Scale based on multiple metrics.** Use target tracking for the primary metric (request count per target) and add step scaling alarms for secondary metrics (CPU, memory). Multiple metrics catch scenarios where one metric is normal but another is saturated.
8. **Account for instance warmup time.** Set warmup period so new instances are not immediately used for scaling decisions. A freshly started instance has 100% CPU during initialization; without warmup exclusion, the auto-scaler thinks load is still high and launches even more instances.
9. **Configure scale-in protection for critical instances.** Use instance scale-in protection for instances that are in the middle of long-running jobs (batch processing, file uploads). This prevents the auto-scaler from terminating instances with active work.
10. **Monitor scaling events and costs.** Track scaling events (time, trigger, instances added/removed) to understand scaling behavior. Alert on rapid scaling that may indicate a problem. Correlate scaling events with cost to verify the cost-performance tradeoff is acceptable.

## Output Format
Auto-scaling configuration with target tracking or step scaling policies per metric, cooldown periods, minimum and maximum instance limits, scheduled scaling actions for predictable patterns, warmup configuration, and CloudWatch/Prometheus alarms for scaling event monitoring.

## Examples

### Example 1: Web Application with Daily Traffic Cycle
**Prompt:** "Configure auto-scaling for our API that handles 500 RPS at peak (noon) and 50 RPS at night"
Set up target tracking on ALBRequestCountPerTarget at 200 requests per instance. Minimum 2 instances (HA), maximum 10 instances. Add scheduled actions: scale to 4 instances at 8 AM before traffic ramps, allow scale-in to 2 instances after 10 PM. Step scaling alarm at 90% CPU adds 3 instances as a safety net. Scale-out cooldown 60s, scale-in cooldown 300s.

### Example 2: Kubernetes HPA for Microservices
**Prompt:** "Set up Horizontal Pod Autoscaler for our order-processing service that is CPU-bound"
Configure HPA with target CPU utilization of 70%, minReplicas: 3, maxReplicas: 15. Add custom metric scaling based on order_queue_depth from Prometheus using the prometheus-adapter. Set behavior: scaleUp: stabilizationWindowSeconds: 60 and scaleDown: stabilizationWindowSeconds: 300 for asymmetric cooldowns. Deploy PDB with minAvailable: 2 to protect against scaling decisions removing too many pods at once.

## Advanced Techniques
- **Predictive auto-scaling** -- AWS Predictive Scaling uses ML to analyze historical traffic patterns and proactively scale before demand increases, eliminating the lag between demand and capacity
- **KEDA event-driven scaling** -- Use KEDA (Kubernetes Event-Driven Autoscaling) to scale pods based on message queue length, HTTP request rate, or custom metrics from any source
- **Scaling based on SLO burn rate** -- Scale out when SLO error budget burn rate accelerates, adding capacity to prevent SLO violation rather than waiting for resource saturation
- **Spot instance integration** -- Mix on-demand instances (minimum count for HA) with spot instances (elastic capacity) to reduce auto-scaling costs by 60-90% for interruptible workloads

## Common Mistakes
- Scaling on CPU alone for I/O-bound workloads where CPU stays at 20% while requests queue waiting on database or network I/O
- Scale-in cooldown set too short, causing instances to oscillate up and down (scale out at peak, scale in 60 seconds later, scale out again) wasting money on startup costs
- Auto-scaling without maximum limits, allowing a traffic spike or retry storm to launch hundreds of instances and generate a massive unexpected cloud bill
- Not accounting for instance warmup time, causing the auto-scaler to see high CPU on initializing instances and launch even more instances in a feedback loop
- Scaling configuration that was never tested under load, so the first real traffic spike reveals that scaling triggers are set incorrectly or instances take too long to become healthy
` },
  { id: 'blue-green-deploy', name: 'Blue-Green Deployment', category: 'devops', description: 'Implement blue-green deployments for zero-downtime releases with instant rollback capability.', tags: ['blue-green', 'deployment', 'zero-downtime', 'release'], downloads: 4090, badge: '', date: '2026-01-28', content: `---
name: Blue-Green Deployment
trigger: When implementing blue-green or zero-downtime deployment strategies
version: 1.0.0
---

# Blue-Green Deployment

## Purpose
Implement blue-green deployments for zero-downtime releases with instant rollback capability. By maintaining two identical production environments and switching traffic atomically after verification, blue-green deployments eliminate the deployment window where users experience errors or downtime. The ability to roll back in seconds rather than minutes provides confidence to deploy frequently and during business hours.

## When to Trigger
- Implementing zero-downtime deployment strategy for critical production services
- Replacing in-place deployment processes that cause brief outages during releases
- Deploying to environments where rollback speed is a top priority (payment processing, authentication)
- Setting up deployment automation that requires human verification before traffic switch

## Context Gathering
Before starting, check:
- How the application connects to databases and whether both versions must be schema-compatible during the transition
- What the infrastructure provisioning time is for the standby environment (pre-provisioned vs. on-demand)
- Whether the application uses WebSocket connections or long-polling that requires special handling during traffic switch
- What verification tests exist that can validate the new version before switching traffic

## Core Rules

1. **Maintain two identical environments.** Blue (current production) and Green (new version). Deploy to Green while Blue serves traffic. After verification, switch the load balancer or DNS to Green. Blue becomes the instant rollback target with a known-good version.
2. **Verify before switching traffic.** Run comprehensive smoke tests against Green while it is isolated from production traffic. Check health endpoints, key user flows, and integration points with external services. Only switch traffic after all automated checks pass.
3. **Switch traffic atomically.** Use load balancer target group swap, DNS weighted routing (100% to Green), or Kubernetes service selector update. Atomic switching ensures no user experiences a half-migrated state. For databases, both versions must be compatible with the current schema.
4. **Keep Blue running for rollback.** After switching to Green, keep Blue running and healthy for at least 1 hour (longer for critical services or overnight deployments). If issues are detected in Green, switch back to Blue in seconds. Blue is your safety net.
5. **Handle database compatibility with expand-contract migrations.** Both the old and new versions must work with the same database schema during the transition window. Expand: add new columns/tables without removing old ones. Contract: remove deprecated columns/tables only after the old version is decommissioned. Never deploy a code change that requires a breaking schema change in the same step.
6. **Automate environment parity.** Use identical infrastructure-as-code (Terraform, CloudFormation) for both Blue and Green environments. Any configuration drift between environments means the new version was not truly tested in a production-identical setup.
7. **Handle stateful connections during switch.** WebSocket connections, long-polling, and file uploads in progress will be disrupted during the traffic switch. Implement connection draining with a timeout (30-60 seconds) to let in-flight operations complete before fully switching.
8. **Run canary verification after switching.** Even after smoke tests pass, monitor error rates and latency for the first 15-30 minutes after switching all traffic to Green. Automated monitoring should trigger rollback if metrics degrade beyond threshold.
9. **Implement pre-warming for the new environment.** Before switching traffic, send synthetic requests to Green to warm up caches, JIT compilers, and connection pools. Cold-start performance on the first real requests can be significantly worse than steady-state.
10. **Plan for cost efficiency.** Maintaining two full production environments doubles infrastructure cost during deployment. Minimize this by provisioning the Green environment on-demand for deployments and tearing it down after the Blue environment's rollback window expires.

## Output Format
Blue-green deployment pipeline with environment provisioning steps, automated health verification suite, atomic traffic switching procedure, rollback procedure with time constraints, database migration strategy for schema compatibility, and cost optimization for dual-environment overhead.

## Examples

### Example 1: AWS ECS Blue-Green with CodeDeploy
**Prompt:** "Set up blue-green deployments for our ECS Fargate services using AWS CodeDeploy"
Configure CodeDeploy with ECS deployment type. Create two target groups (blue and green) behind an ALB. CodeDeploy deploys the new task definition to the green target group, runs the BeforeAllowTraffic hook for smoke tests, then shifts traffic. Configure a 1-hour rollback window. Use the AfterAllowTraffic hook for post-deployment validation. If any hook fails, traffic automatically routes back to blue.

### Example 2: Kubernetes Blue-Green with Service Selector
**Prompt:** "Implement blue-green deployment for our Kubernetes services without Istio"
Create two Deployments: app-blue and app-green with different version labels. The Service selector points to the active deployment's version label. Deploy the new version to the inactive deployment, run health checks with a Job, then update the Service selector to point to the new deployment. Rollback requires only changing the selector back. Automate via a CI/CD pipeline that manages selector switches.

## Advanced Techniques
- **Database blue-green with read replicas** -- Promote a read replica as the new primary when changing database schema, providing atomic database-level blue-green switching for major schema changes
- **Feature flag-gated deployments** -- Deploy code to Green with new features hidden behind feature flags, switch traffic, then gradually enable features independent of the deployment
- **Synthetic traffic replay** -- Record production traffic and replay it against the Green environment during verification to test with realistic request patterns
- **Multi-region blue-green** -- Perform blue-green at the regional level, switching one region at a time to contain blast radius and validate with real traffic in the first region before proceeding

## Common Mistakes
- Database schema changes that break the old version, making instant rollback impossible because Blue cannot operate against the new schema
- Switching traffic without automated verification, relying on manual checks that miss regressions a smoke test suite would catch
- Deleting the old environment immediately after switching, removing the rollback option before enough time has passed to verify the new version is stable
- Not pre-warming the new environment, causing the first wave of real traffic to hit cold caches and uninitialized connection pools with degraded performance
- Ignoring long-running connections that are disrupted during the atomic switch, causing errors for users in the middle of multi-step operations
` },
  { id: 'canary-releases', name: 'Canary Release Strategy', category: 'devops', description: 'Implement canary releases that gradually shift traffic to new versions with automated rollback on error spikes.', tags: ['canary', 'progressive-delivery', 'deployment', 'feature-flags'], downloads: 3480, badge: '', date: '2026-02-10', content: `---
name: Canary Release Strategy
trigger: When implementing canary releases or progressive delivery
version: 1.0.0
---

# Canary Release Strategy

## Purpose
Implement canary releases that gradually roll out new versions to a small percentage of real production traffic first, detecting issues early before they affect all users. Unlike blue-green deployments that switch all traffic at once, canary releases provide a controlled ramp-up with automated metric analysis and rollback, making them the safest deployment strategy for high-traffic services where even brief incidents affect thousands of users.

## When to Trigger
- Deploying to high-traffic services where even a short outage affects many users
- Implementing progressive delivery in Kubernetes with Istio, Linkerd, or Argo Rollouts
- Replacing all-at-once deployments with a gradual rollout that can detect regressions automatically
- Deploying changes that are difficult to fully validate in staging (performance, external integrations)

## Context Gathering
Before starting, check:
- What traffic management layer is available for splitting traffic (service mesh, ingress controller, cloud load balancer)
- What metrics are available to compare canary health against baseline (error rate, latency percentiles, business metrics)
- Whether the application has stateful user flows that require session affinity during canary routing
- What the minimum viable canary traffic is to generate statistically significant metric comparisons

## Core Rules

1. **Start with minimal traffic.** Route 1-5% of traffic to the canary version. Monitor error rate, latency percentiles, and business metrics continuously. If the canary is healthy after 10-15 minutes, increase to 25%, then 50%, then 100%. Automate the progression so human error does not rush or forget a step.
2. **Compare canary metrics against baseline.** Use statistical comparison: is the canary error rate significantly higher than the stable version running alongside it? Simple approach: canary error rate exceeding baseline + 0.5%. Advanced: Mann-Whitney U test or Kolmogorov-Smirnov test for latency distribution comparison.
3. **Automate rollback on anomaly detection.** If canary metrics degrade beyond the defined threshold, automatically route all traffic back to the stable version and alert the team. Never require human intervention for rollback -- speed matters because even 5% of traffic experiencing errors affects real users.
4. **Use consistent routing for stateful flows.** If a user starts a checkout on the canary version, keep them on the canary for the entire flow. Use cookie-based or header-based routing affinity to maintain session consistency during multi-step operations.
5. **Leverage Flagger or Argo Rollouts.** Flagger (works with Istio, Linkerd, Nginx, and Gloo) and Argo Rollouts (Kubernetes-native) automate canary analysis, traffic shifting, and promotion. Define canary analysis templates with PromQL queries and pass/fail thresholds for fully automated progressive delivery.
6. **Include business metrics in canary analysis.** Error rate and latency are necessary but not sufficient. Also compare conversion rate, checkout completion rate, search result quality, or other business KPIs. A canary can have normal error rates while breaking business logic that reduces conversions.
7. **Bake time before full promotion.** After reaching 50% traffic, hold for 30-60 minutes before promoting to 100%. This bake time catches issues that only appear under sustained load or in specific code paths that do not execute immediately.
8. **Monitor background jobs and async processing.** HTTP traffic metrics alone miss regressions in message queue consumers, scheduled jobs, and event processors. Include job success rate, processing latency, and queue depth in canary analysis for services with async components.
9. **Configure canary analysis interval.** Run metric analysis every 60-120 seconds during the canary phase. Too frequent (every 10s) produces false positives from transient noise. Too infrequent (every 10m) delays detection of real regressions.
10. **Maintain canary deployment history.** Record every canary deployment: traffic percentages at each step, metric comparisons at each analysis interval, whether it was promoted or rolled back, and the reason. This history reveals patterns and helps tune analysis thresholds.

## Output Format
Canary deployment configuration with traffic split percentages and timing per stage, metric analysis queries with pass/fail thresholds, automated promotion criteria, rollback triggers, session affinity configuration, and deployment history logging.

## Examples

### Example 1: Argo Rollouts with Prometheus Analysis
**Prompt:** "Set up canary releases for our Kubernetes services using Argo Rollouts with Prometheus metrics"
Create an Argo Rollouts Rollout resource with canary strategy: 5% for 5 minutes, 25% for 10 minutes, 50% for 30 minutes, then 100%. Define an AnalysisTemplate that queries Prometheus for error rate (rate(http_requests_total{status=~"5.."}[5m]) / rate(http_requests_total[5m])) and compares against the stable version. Set failureLimit: 1 to roll back after one failed analysis. Configure an anti-affinity AnalysisRun for latency comparison.

### Example 2: AWS ALB Canary with CloudWatch
**Prompt:** "Implement canary deployments for our ECS service using ALB weighted target groups"
Create two ECS services (stable and canary) in separate target groups behind the same ALB. Use AWS CodeDeploy or a CI/CD script to adjust target group weights: 5%, 25%, 50%, 100%. At each step, query CloudWatch for HTTPCode_Target_5XX_Count on the canary target group and compare against the stable. If the canary's error rate exceeds the stable by more than 0.5%, set the canary weight back to 0% and alert.

## Advanced Techniques
- **Traffic mirroring** -- Mirror a copy of production traffic to the canary without routing real user requests to it, enabling validation of the new version with zero user impact before starting the actual canary
- **Sticky canary cohorts** -- Route a consistent cohort of users (by user ID hash) to the canary, enabling A/B testing of user experience alongside deployment validation
- **Multi-metric analysis with weighted scoring** -- Assign weights to different metrics (error rate: 50%, latency: 30%, business KPI: 20%) and compute a composite health score for more nuanced promotion decisions
- **Canary with feature flags** -- Deploy code to canary with features disabled, promote to 100%, then use feature flags to gradually enable the new functionality independent of the deployment

## Common Mistakes
- Canary percentage set too high initially (10-20%), which defeats the purpose of gradual rollout by exposing too many users to a potentially broken version
- Manual promotion without metric validation, where an engineer promotes the canary because "it looks fine" without running automated analysis
- Missing canary analysis for background jobs, where HTTP metrics look healthy but message queue consumers are failing silently
- Analysis thresholds set too tightly, causing every canary to roll back due to normal traffic variance rather than actual regressions
- Not accounting for cold-start effects where the canary has empty caches and connection pools, making its initial metrics look worse than they will be at steady state
` },
  { id: 'rollback-procedures', name: 'Deployment Rollback Procedures', category: 'devops', description: 'Design reliable rollback procedures for quick recovery from failed deployments across all infrastructure layers.', tags: ['rollback', 'deployment', 'disaster-recovery', 'release'], downloads: 2960, badge: '', date: '2026-03-18', content: `---
name: Deployment Rollback Procedures
trigger: When planning rollback procedures or recovering from failed deployments
version: 1.0.0
---

# Deployment Rollback Procedures

## Purpose
Design reliable rollback procedures that enable quick recovery from failed deployments, minimizing the time from "this is broken" to "we are back to the last working version." Rollback is the single most important safety mechanism in deployment. When a deployment fails, the speed and reliability of the rollback procedure directly determines how many users are affected and for how long. Every deployment method needs a tested, documented, one-command rollback path.

## When to Trigger
- Defining rollback procedures as part of a new deployment pipeline
- After an incident where rollback was slow, failed, or did not exist
- When changing deployment strategies (moving from manual to automated, adding database migrations)
- During deployment runbook creation for on-call engineers

## Context Gathering
Before starting, check:
- What deployment methods are used (Helm, kubectl, Terraform, ECS, Serverless) since each has different rollback mechanisms
- Whether deployments include database migrations that complicate rollback
- How long previous deployment artifacts are retained (container images, Helm releases, deployment packages)
- Whether there are downstream systems that may be affected by a rollback (API consumers, mobile apps with cached responses)

## Core Rules

1. **Keep previous versions deployable.** Retain previous container images, Helm release history, and deployment artifacts. Tag releases with immutable version identifiers (git SHA, semver). Never overwrite or delete previous versions within the rollback retention window.
2. **One-command rollback.** helm rollback release-name 1. kubectl rollout undo deployment/api. Terraform: git checkout previous-tag, terraform apply. The rollback command should be in the deployment runbook, copy-pasteable with no modifications needed. The on-call engineer should not need to figure out the rollback command during an incident.
3. **Test rollback regularly.** Include rollback as a step in deployment pipeline testing. Verify that rolling back does not corrupt data, lose transactions, or break dependent services. Practice rollbacks in staging at least monthly. An untested rollback will fail when needed most.
4. **Handle database rollback separately.** Code rollback is fast (seconds to minutes). Database rollback is complex and potentially destructive. Ensure every migration has a working down() method that has been tested. If data was written using the new schema during the bad deploy, plan for data cleanup or migration.
5. **Communicate during rollback.** Update the status page immediately. Notify stakeholders in the incident channel. Log the timeline of events. After rollback is complete, investigate root cause before attempting to redeploy. Communication reduces panic and duplicate escalations.
6. **Define rollback triggers explicitly.** Document what conditions warrant a rollback: error rate exceeding 5% for 2 minutes, p99 latency exceeding 2x baseline for 5 minutes, any data integrity issue. Clear triggers prevent the "should we roll back?" debate during incidents, which wastes critical minutes.
7. **Automate rollback detection where possible.** Configure deployment pipelines to monitor health metrics after deploy and automatically roll back if thresholds are breached within the first 10 minutes. ArgoCD, Argo Rollouts, and AWS CodeDeploy support automatic rollback on health check failure.
8. **Version all deployment artifacts.** Every configuration file, environment variable, and infrastructure change should be versioned alongside application code. Rolling back application code but not its matching configuration creates a mismatch that may be worse than the original problem.
9. **Practice under realistic conditions.** Run rollback drills where the on-call engineer follows the documented procedure without help from the deployment author. Time the rollback. If it takes longer than 5 minutes end-to-end, simplify the procedure.
10. **Document what cannot be rolled back.** Some changes are one-way: data format changes, third-party API version upgrades, published API contract changes. Document these explicitly so the team understands the risk and applies extra verification before deploying irreversible changes.

## Output Format
Rollback procedure document with one-command rollback instructions per deployment method (Helm, kubectl, Terraform, ECS), database migration rollback strategy, rollback trigger criteria, communication templates, post-rollback verification steps, and a list of non-rollbackable change types.

## Examples

### Example 1: Kubernetes Rollback Procedure
**Prompt:** "Create a rollback procedure for our Kubernetes deployments managed by Helm and ArgoCD"
Document three rollback paths: helm rollback <release> <revision> for Helm-managed releases, kubectl rollout undo deployment/<name> for direct kubectl deploys, and ArgoCD sync to the previous git commit for GitOps-managed services. Include commands to check rollback status, verify pod health after rollback, and validate via smoke tests. Define triggers: automatic rollback if readiness probe fails within 5 minutes of deploy.

### Example 2: Database-Coupled Rollback
**Prompt:** "Design a rollback plan for a deployment that includes database schema changes"
Separate the deployment into phases: Phase 1 deploys the schema expansion (add columns, create tables) without removing anything. Phase 2 deploys the application code that uses the new schema. If Phase 2 fails, roll back the application code only -- the schema expansion is backward-compatible. Phase 3 (next release) cleans up unused columns. If Phase 1 fails, run the migration down() method and verify data integrity before redeploy.

## Advanced Techniques
- **Deployment canary with automatic rollback** -- Use Argo Rollouts or Flagger to automatically roll back if canary analysis fails within the first traffic-split percentage, before the majority of users are affected
- **Feature flag rollback** -- Instead of rolling back the deployment, disable the problematic feature via feature flag, keeping other changes in the release active and reducing rollback blast radius
- **Traffic replay after rollback** -- Capture failed requests during the bad deployment and replay them after rollback to recover lost transactions
- **Rollback budget** -- Track how often rollbacks happen per team per quarter and investigate patterns (frequent rollbacks indicate testing gaps, not deployment process problems)

## Common Mistakes
- Rollback procedures that have never been tested, which will fail when needed most because commands are wrong, permissions are missing, or artifacts have expired
- Deleting old deployment artifacts (container images, Helm releases) before the rollback window expires, making rollback impossible when it is needed
- Rolling back database migrations without checking for data written during the bad deployment, causing data loss or constraint violations
- No clear rollback triggers, leading to prolonged debates about whether to roll back while users continue experiencing errors
- Rolling back application code but not matching configuration changes, creating a mismatched state that introduces different errors than the original problem
` },
  { id: 'backup-strategies', name: 'Backup & Recovery Strategies', category: 'devops', description: 'Design comprehensive backup strategies with proper scheduling, verification, and recovery testing.', tags: ['backup', 'recovery', 'disaster-recovery', 'data-protection'], downloads: 3710, badge: '', date: '2026-01-20', content: `---
name: Backup & Recovery Strategies
trigger: When designing backup strategies or disaster recovery plans
version: 1.0.0
---

# Backup & Recovery Strategies

## Purpose
Design comprehensive backup strategies that protect against data loss from hardware failure, human error, software bugs, and security incidents. The most critical aspect of backup strategy is not creating backups -- it is verifying that they can actually be restored. An untested backup provides false confidence that evaporates at the worst possible moment. A well-designed strategy with regular restoration testing ensures the organization can recover from any data loss scenario.

## When to Trigger
- Setting up data protection for a new production database or storage system
- Reviewing and improving existing backup procedures that have not been tested recently
- After a data loss incident that exposed gaps in the backup strategy
- During compliance preparation that requires documented RPO/RTO targets and evidence of backup testing

## Context Gathering
Before starting, check:
- What data stores need backup (relational databases, object storage, file systems, configuration, secrets)
- What the business-defined RPO (maximum acceptable data loss) and RTO (maximum acceptable downtime) are for each data store
- What compliance requirements exist for data retention (GDPR, HIPAA, SOX, PCI DSS may mandate specific retention periods)
- Whether the current backup storage is isolated from production credentials (critical for ransomware protection)

## Core Rules

1. **Follow the 3-2-1 rule.** Maintain 3 copies of data, on 2 different media or storage types, with 1 copy offsite. Example: primary database, daily snapshot to cloud object storage, cross-region replication to a separate cloud account. This protects against single-point failures at every level.
2. **Define RPO and RTO for every data store.** Recovery Point Objective: maximum acceptable data loss (1 hour? 5 minutes? zero?). Recovery Time Objective: maximum acceptable downtime (minutes? hours?). These drive backup frequency and recovery architecture decisions -- without them, backup strategy is arbitrary.
3. **Automate backup verification.** Restore backups to a test environment weekly. Run automated checks: row counts match production, critical data exists, referential integrity is intact, and the application can start against the restored data. An unverified backup is not a backup -- it is a hope.
4. **Use point-in-time recovery for databases.** Continuous WAL archiving (PostgreSQL) or binlog streaming (MySQL) enables restoring to any second in time. Full daily backup plus continuous transaction logs achieves RPO of seconds instead of hours, at minimal additional cost.
5. **Secure backups against ransomware.** Use immutable storage (S3 Object Lock, Azure Immutable Blob, WORM storage). Separate backup credentials from production credentials entirely. Backup to a different cloud account that production credentials cannot access. Verify that production compromises cannot delete backups.
6. **Document and test the recovery procedure.** Write a step-by-step recovery runbook that any engineer can follow. Include: how to identify the correct backup, how to restore it, how to verify data integrity after restore, and how to failover traffic to the recovered system. Test the full procedure quarterly.
7. **Implement backup monitoring and alerting.** Alert when a scheduled backup fails, when backup size changes dramatically (may indicate data loss or corruption), or when the last successful backup is older than RPO. A silent backup failure discovered during a disaster is catastrophic.
8. **Apply retention policies aligned with compliance.** Retain daily backups for 30 days, weekly backups for 90 days, and monthly backups for 1-7 years based on compliance requirements. Automate retention with lifecycle policies. Audit that retention policies are actually being applied.
9. **Back up configuration and secrets alongside data.** Database backups are necessary but not sufficient. Also back up: infrastructure-as-code state files, application configuration, encryption keys, and secrets vault data. Losing the encryption key for your backup makes the backup useless.
10. **Practice recovery from total loss.** Annually, test recovering the entire application stack from backups alone: infrastructure, databases, configuration, and secrets. Time the recovery. This validates that backups are truly comprehensive and the recovery procedure works end-to-end.

## Output Format
Backup strategy document with RPO/RTO targets per data store, backup schedule and method, retention policy aligned with compliance, recovery runbook with step-by-step procedures, backup monitoring and alerting configuration, and a quarterly verification test schedule.

## Examples

### Example 1: PostgreSQL Production Database
**Prompt:** "Design a backup strategy for our PostgreSQL database with RPO of 5 minutes and RTO of 1 hour"
Configure continuous WAL archiving to S3 with 5-minute segment upload. Take daily base backups using pg_basebackup. Store backups in an S3 bucket with Object Lock in a separate AWS account. Set up pgBackRest for efficient incremental backups and PITR. Automate weekly restore tests: restore to a test RDS instance, run data integrity checks, compare row counts against production. Alert if WAL archiving falls behind by more than 5 minutes.

### Example 2: Multi-Service Disaster Recovery
**Prompt:** "Create a comprehensive backup plan for our platform: PostgreSQL, Redis, S3 user uploads, and Terraform state"
PostgreSQL: continuous PITR with WAL shipping (RPO: 30 seconds). Redis: RDB snapshots every 6 hours to S3 (RPO: 6 hours, Redis is a cache). S3 user uploads: cross-region replication to a backup bucket with versioning (RPO: near-zero). Terraform state: S3 versioning plus cross-account replication. Recovery runbook covers restoring each component independently and together. Monthly test restores the full stack.

## Advanced Techniques
- **Logical backups for portability** -- Use pg_dump (PostgreSQL) or mysqldump (MySQL) alongside physical backups for portability across major versions and cloud providers
- **Backup encryption with separate key management** -- Encrypt backups with a KMS key stored in a different account, so compromising the production account cannot decrypt backups
- **Continuous data protection (CDP)** -- Use solutions that capture every transaction in real-time for RPO of zero seconds, enabling recovery to the exact moment before data corruption occurred
- **Cross-cloud backup** -- Replicate critical backups to a different cloud provider (AWS to GCP) to protect against total cloud provider failure or account compromise

## Common Mistakes
- Backups that have never been test-restored, which may be corrupt, incomplete, or use a format that requires tools no longer available
- Same credentials for production and backup storage, allowing ransomware that compromises production to also delete all backups
- Backup retention shorter than compliance requirements, creating legal liability that is discovered during audits or legal proceedings
- Not backing up encryption keys alongside encrypted data, making backups unrecoverable even though the backup files are intact
- Relying solely on cloud provider snapshots without offsite copies, providing no protection against account compromise or provider-level failures
` },
  { id: 'disaster-recovery', name: 'Disaster Recovery Planning', category: 'devops', description: 'Design disaster recovery plans for infrastructure failures with proper failover, communication, and testing.', tags: ['disaster-recovery', 'failover', 'business-continuity', 'drp'], downloads: 2790, badge: '', date: '2026-04-15', content: `---
name: Disaster Recovery Planning
trigger: When creating disaster recovery plans or business continuity strategies
version: 1.0.0
---

# Disaster Recovery Planning

## Purpose
Design disaster recovery plans that enable business continuity during major infrastructure failures, from cloud region outages to security breaches. DR planning is insurance -- the investment feels unnecessary until the disaster happens, and then its value is immeasurable. Organizations without tested DR plans experience outages measured in days rather than hours, and some never fully recover. A documented, practiced DR plan with clear ownership turns a potential catastrophe into a manageable operational event.

## When to Trigger
- Building the initial DR plan for a production platform that lacks one
- Preparing for compliance audits that require documented DR procedures and test evidence
- After an incident that exposed gaps in existing DR capabilities
- When expanding to multi-region architecture that changes the DR topology

## Context Gathering
Before starting, check:
- What systems and data stores are critical to business operations and revenue
- What the current replication architecture looks like (single region, multi-AZ, cross-region, multi-cloud)
- What the business-defined RTO and RPO are for each tier of systems
- What communication channels exist that are independent of the primary infrastructure (if Slack is on the same cloud provider, what is the backup?)

## Core Rules

1. **Classify systems by criticality.** Tier 1: Revenue-generating, must recover in minutes (payment processing, core API, authentication). Tier 2: Important, recover in hours (admin tools, reporting, non-critical APIs). Tier 3: Convenience, recover in days (internal tools, dev environments, analytics). Classification drives investment and recovery order.
2. **Design for the likely disasters.** Cloud region outage, database corruption, security breach, DNS provider failure, third-party service outage, and accidental infrastructure deletion. Each requires different recovery procedures. Document each scenario with specific steps rather than creating one generic "failover" plan.
3. **Implement active-passive or active-active failover.** Active-passive: standby region promoted during disaster (RPO minutes, RTO 30-60 minutes, moderate cost). Active-active: both regions serve traffic simultaneously (RPO zero, RTO seconds, highest cost and complexity). Choose based on RTO requirements and budget.
4. **Test DR plans quarterly.** Run game days that simulate a region failure and execute the failover procedure. Time the actual recovery. Document gaps and unexpected issues. Fix everything discovered during tests. Untested DR plans provide false confidence that collapses during real disasters.
5. **Establish communication channels independent of primary infrastructure.** Dedicated incident channel, status page hosted on a different provider, customer notification templates, and executive briefing template. If your communication tools (Slack, email) depend on the same cloud provider that failed, you cannot communicate during the disaster.
6. **Monitor replication lag continuously.** Failing over to a replica that is 30 minutes behind production means losing 30 minutes of data. Monitor replication lag for every replicated data store and alert when lag exceeds RPO. During failover, communicate the actual data loss based on the lag at the time of failure.
7. **Automate failover where possible.** DNS failover with health checks (Route53), database auto-failover (RDS Multi-AZ, Patroni), and load balancer target group switching can reduce RTO from 30 minutes of manual procedures to seconds of automated response. But keep manual overrides for safety.
8. **Document the recovery order.** During a disaster, systems must be recovered in dependency order: infrastructure (VPC, networking) first, then data stores (databases, caches), then application services, then edge services (CDN, DNS). Recovering in the wrong order wastes time on services that cannot start without their dependencies.
9. **Plan for security-specific disasters.** A security breach requires different procedures than an infrastructure failure: isolate compromised systems, preserve forensic evidence, rotate all credentials, assess data exposure, and notify affected parties. DR plans must include security incident playbooks.
10. **Assign clear ownership for every DR component.** Each system in the DR plan must have a named owner responsible for maintaining its DR readiness, testing it quarterly, and executing the failover procedure during a disaster. Unowned DR procedures are maintained by nobody and tested by nobody.

## Output Format
DR plan document with system criticality classification, per-scenario recovery procedures with dependency ordering, failover architecture diagrams, communication plan with templates, replication monitoring requirements, quarterly game day schedule, and ownership assignments for each DR component.

## Examples

### Example 1: Cloud Region Failover
**Prompt:** "Design a DR plan for our AWS platform in case of a full us-east-1 region outage"
Document: Tier 1 systems (API, database, authentication) fail over to us-west-2 where warm replicas are maintained. DNS fails over via Route53 health checks. RDS read replica in us-west-2 is promoted to primary (RPO: replication lag, typically under 1 second). Tier 2 systems (admin portal, reporting) accept 4-hour RTO and are restored from infrastructure-as-code. Communication via Statuspage (hosted outside AWS) and a backup PagerDuty-based notification chain.

### Example 2: Database Corruption Recovery
**Prompt:** "Create a DR plan for recovering from database corruption caused by a bad migration"
Stop application traffic immediately (set service to maintenance mode). Identify the exact time corruption began from audit logs. Restore from the most recent pre-corruption backup using point-in-time recovery (PITR) to the moment before the bad migration ran. Verify data integrity with automated checks. Gradually restore traffic starting with read-only operations. Post-recovery: audit all data written during the corruption window.

## Advanced Techniques
- **Chaos engineering for DR validation** -- Use tools like Gremlin or Litmus to inject realistic failures (AZ outage, network partition, database failover) and validate DR procedures under controlled conditions
- **Multi-cloud DR** -- Replicate critical systems to a second cloud provider (AWS to GCP) for protection against total cloud provider failure, using cloud-agnostic tools (Terraform, Kubernetes)
- **DR as code** -- Define DR infrastructure and failover procedures as executable code (Terraform, Ansible) rather than documents, enabling automated failover that is tested via CI/CD
- **Recovery time measurement** -- Instrument DR procedures to automatically measure and report recovery time during game days, tracking RTO improvement over time

## Common Mistakes
- DR plans that depend on the infrastructure being recovered, such as using a Slack channel hosted on the same cloud provider or documentation stored on the same network
- Untested failover procedures that have unexpected issues: missing DNS records, expired credentials, incompatible software versions, or insufficient capacity in the DR region
- Missing data replication lag monitoring, leading to failover that loses more data than the RPO allows because the team was unaware of replication lag
- No clear ownership, where the DR plan exists as a document but nobody is responsible for maintaining it, resulting in a plan that references decommissioned systems
- Treating DR as a one-time project rather than an ongoing practice that requires quarterly testing, updating, and investment
` },
  { id: 'db-replication', name: 'Database Replication Setup', category: 'devops', description: 'Configure database replication for high availability with proper failover, lag monitoring, and consistency guarantees.', tags: ['replication', 'database', 'high-availability', 'postgres'], downloads: 3130, badge: '', date: '2026-03-25', content: `---
name: Database Replication Setup
trigger: When setting up database replication or read replicas
version: 1.0.0
---

# Database Replication Setup

## Purpose
Configure database replication for high availability and read scaling, understanding the fundamental trade-offs between synchronous and asynchronous replication. Replication ensures that a single database failure does not cause data loss or extended downtime. The choice between sync and async replication, the failover mechanism, and the read routing strategy directly determine the RPO, RTO, and read scalability of the entire platform.

## When to Trigger
- Setting up high availability for a production database that currently runs as a single instance
- Adding read replicas to offload reporting, search, or analytics queries from the primary database
- Configuring automated failover for databases to reduce RTO from hours to minutes
- Troubleshooting replication lag, split-brain scenarios, or failover issues

## Context Gathering
Before starting, check:
- What database engine is in use (PostgreSQL, MySQL, MongoDB) since replication mechanisms differ significantly
- Whether the application requires read-after-write consistency (determines whether reads can be routed to replicas)
- What the acceptable RPO is (zero data loss requires synchronous replication)
- Whether the infrastructure is managed (RDS, Cloud SQL) or self-managed (installed on VMs)

## Core Rules

1. **Choose sync vs async replication based on RPO.** Synchronous: zero data loss because commits wait for replica acknowledgment, but adds write latency (1-5ms local, 50-100ms cross-region). Asynchronous: minimal write impact, but the replica may be behind by seconds on failover causing potential data loss. Use sync for financial and critical data, async for read scaling.
2. **Monitor replication lag continuously.** Alert when lag exceeds the acceptable threshold (1 second for user-facing reads, 30 seconds for analytics queries). High lag means reads from replicas return stale data that may confuse users. Lag spikes indicate replica capacity issues or long-running transactions on the primary.
3. **Configure automatic failover with caution.** Use Patroni (PostgreSQL), Orchestrator (MySQL), or managed service failover (RDS Multi-AZ) for automated failover. Require quorum consensus (not a single node deciding) to prevent split-brain. Test failover regularly. Manual failover is safer for small teams without deep database expertise.
4. **Route reads to replicas intentionally.** Send read-heavy queries (reports, search, dashboards) to replicas to offload the primary. Keep writes and read-after-write queries on the primary to ensure consistency. Use connection string parameters, application-level routing, or a database proxy (PgBouncer, ProxySQL) for routing.
5. **Handle split-brain scenarios.** If the network partitions and both nodes believe they are primary, data diverges and cannot be merged. Use fencing (STONITH) to shut down the old primary forcefully. Quorum-based systems (3+ nodes) can safely elect a new primary without fencing.
6. **Size replicas appropriately for their workload.** Read replicas running heavy analytics queries need more CPU and memory than the primary that handles OLTP writes. Under-sized replicas fall behind on replication because they cannot apply WAL/binlog fast enough while also serving queries.
7. **Configure connection pooling for replicas.** Each application instance connecting directly to replicas creates many connections. Use PgBouncer or ProxySQL to pool connections to replicas. This is especially important when auto-scaling adds application instances that each open new database connections.
8. **Plan for replica promotion during failover.** Document the exact steps for promoting a replica to primary: stop writes, verify replication is caught up, promote the replica, update connection strings or DNS, verify the application reconnects. Automate as many steps as possible.
9. **Test failover regularly.** Schedule monthly failover tests during maintenance windows. Promote the replica, verify application connectivity, verify data integrity, then fail back. Time the entire process. Every failover test reveals something that needs improvement.
10. **Implement cascading replication for multiple replicas.** When you need 3+ replicas, configure some to replicate from other replicas rather than all from the primary. This reduces the primary's replication overhead. Primary -> replica1 -> replica2,replica3 instead of primary -> replica1,replica2,replica3.

## Output Format
Replication configuration with primary/replica setup parameters, streaming replication configuration, failover procedure (manual and automated with Patroni/Orchestrator), replication lag monitoring and alerting, read routing strategy with application or proxy configuration, and a failover test schedule.

## Examples

### Example 1: PostgreSQL Streaming Replication with Patroni
**Prompt:** "Set up high availability PostgreSQL with automatic failover for our production database"
Deploy a 3-node Patroni cluster: 1 primary + 2 synchronous standby replicas. Configure etcd as the distributed consensus store. Patroni handles leader election and automatic failover with quorum. Set synchronous_commit = on for the primary write path. Configure PgBouncer as a connection proxy that tracks the current primary. Monitor replication lag with pg_stat_replication and alert at 1 second. Test failover monthly by killing the primary pod.

### Example 2: MySQL Read Replica for Reporting
**Prompt:** "Add a read replica to our MySQL database to offload reporting queries that slow down the primary"
Create an async read replica using MySQL GTID-based replication. Configure the application to route reporting and dashboard queries to the replica using a separate connection string. Monitor Seconds_Behind_Master and alert when lag exceeds 30 seconds. Set replica to read_only=ON. Size the replica with 2x the memory of the primary since analytics queries are memory-intensive.

## Advanced Techniques
- **Logical replication for selective sync** -- Use PostgreSQL logical replication to replicate only specific tables to specialized replicas (search service, analytics warehouse) rather than the full database
- **Delayed replicas for data recovery** -- Configure one replica with a deliberate delay (1-4 hours) that provides a recovery point for accidental data deletion without needing to restore from backup
- **Multi-master replication** -- Use Galera Cluster (MySQL) or BDR (PostgreSQL) for multi-master setups where writes can be sent to any node, but understand conflict resolution and the performance implications
- **Proxy-based read/write splitting** -- Use ProxySQL or PgBouncer to automatically route queries to primary or replica based on the query type (SELECT to replica, INSERT/UPDATE/DELETE to primary) without application code changes

## Common Mistakes
- Async replication without monitoring lag, causing reads from replicas to return silently stale data that misleads users and creates bugs
- Automatic failover without fencing mechanisms, allowing split-brain scenarios where two nodes accept writes simultaneously and data diverges permanently
- Reading from replicas for operations that require consistency (user changes a setting, immediately reads it back from a replica that has not caught up yet)
- Not testing failover, so the first real failover reveals that DNS does not update, connection pools do not reconnect, or the promoted replica has insufficient resources
- All replicas replicating directly from the primary, overloading the primary's WAL sending capacity when the replica count exceeds 3-4
` },
  { id: 'container-registry', name: 'Container Registry Management', category: 'devops', description: 'Manage container registries with proper image tagging, vulnerability scanning, and lifecycle policies.', tags: ['container-registry', 'docker', 'ecr', 'gcr'], downloads: 2840, badge: '', date: '2026-02-05', content: `---
name: Container Registry Management
trigger: When managing container registries or image lifecycle
version: 1.0.0
---

# Container Registry Management

## Purpose
Manage container image registries with proper tagging, vulnerability scanning, and lifecycle policies to ensure reproducible deployments and secure images. The container registry is the bridge between build and deploy -- it determines whether deployments are traceable, secure, and cost-effective. Poor registry management leads to non-reproducible deployments, deployed vulnerabilities, and unbounded storage costs that grow with every CI/CD run.

## When to Trigger
- Setting up a container registry for a new project or organization
- Implementing image vulnerability scanning in the CI/CD pipeline
- Reducing container registry storage costs that have grown unbounded
- Establishing image signing and verification policies for production deployments

## Context Gathering
Before starting, check:
- What registry service is in use (ECR, GCR, ACR, Docker Hub, Harbor, GitHub Container Registry)
- How many images are pushed per day and what the current storage usage is
- Whether vulnerability scanning is already enabled and what the policy is for blocking deploys
- What architectures the deployment targets require (amd64, arm64, or both)

## Core Rules

1. **Use immutable tags for production.** Tag images with git SHA or semantic version (v1.2.3-abc123). Never overwrite a tag. The latest tag is for development convenience only. Production deployments must reference specific immutable tags so every deployment is traceable to a specific build.
2. **Scan images for vulnerabilities.** Enable automatic scanning in ECR, GCR, or integrate Trivy/Snyk into CI. Block deployment of images with critical or high severity CVEs. Scan both on push and periodically, because new CVEs are discovered against images that were clean when first pushed.
3. **Implement lifecycle policies.** Auto-delete untagged images after 7 days. Keep the last 10-20 tagged versions per repository. Delete images older than 90 days except semantically tagged releases (v1.0.0). Lifecycle policies prevent storage costs from growing linearly with every build.
4. **Use multi-architecture images.** Build for linux/amd64 and linux/arm64 with docker buildx and push manifest lists. This supports both x86 servers and ARM instances (AWS Graviton, Apple Silicon) without requiring separate image references in deployment manifests.
5. **Restrict push access to CI/CD pipelines.** Only CI/CD pipelines should push images to the registry. Developers pull only. Enforce with IAM policies or registry RBAC. This ensures every production image has a traceable build provenance.
6. **Sign images for production deployment.** Use cosign (Sigstore) or Notary to sign images during CI. Verify signatures before deployment using admission controllers (Kyverno, OPA Gatekeeper). This prevents deploying tampered images or images that bypassed the CI pipeline.
7. **Use consistent naming conventions.** Name repositories to match service names: org/service-name. Tag with build metadata: v1.2.3-abc123 where abc123 is the short git SHA. Consistent naming makes it trivial to trace a running container back to its source code.
8. **Mirror upstream base images.** Pull base images (node, python, nginx) through your registry as a pull-through cache or mirror. This protects builds from Docker Hub rate limits, provides availability during upstream outages, and enables scanning of base images.
9. **Enable access logging and audit.** Track who pulls and pushes which images. Integrate registry access logs with your SIEM or log aggregation. Access logs help investigate supply chain security incidents and track image usage.
10. **Automate base image updates.** Use Dependabot, Renovate, or custom automation to detect when base images have newer versions with security patches. Automatically create PRs that update the FROM line in Dockerfiles and trigger rebuilds.

## Output Format
Registry configuration with repository naming conventions, tagging strategy documentation, vulnerability scanning policy with CI gate, lifecycle rules for cleanup, IAM/RBAC access policies, image signing workflow, and base image update automation.

## Examples

### Example 1: AWS ECR Setup for Microservices
**Prompt:** "Set up ECR with scanning, lifecycle policies, and CI integration for our 12 microservices"
Create an ECR repository per service with naming convention: org/service-name. Enable scan-on-push for all repositories. Create a lifecycle policy: expire untagged images after 3 days, keep last 15 tagged images, expire images older than 60 days except those matching v* tag pattern. Configure the CI pipeline to build, tag with git SHA, push, scan, and fail the pipeline if critical vulnerabilities are found.

### Example 2: Multi-Architecture Builds with Harbor
**Prompt:** "Configure Harbor registry with multi-arch builds and image signing for our on-premises Kubernetes"
Deploy Harbor with Trivy integration for vulnerability scanning. Configure a robot account for CI/CD with push scope. Use docker buildx in CI to build amd64 and arm64 images and push manifest lists. Sign images with cosign using a key stored in Vault. Deploy Kyverno admission policy that verifies cosign signatures before allowing pod creation.

## Advanced Techniques
- **SBOM generation** -- Generate Software Bill of Materials (SBOM) with syft during build and attach it to the image using cosign attest, enabling downstream consumers to audit all dependencies in the image
- **Pull-through cache** -- Configure the registry as a pull-through cache for Docker Hub and other upstream registries, avoiding rate limits and ensuring availability when upstream is down
- **Garbage collection scheduling** -- Schedule registry garbage collection during off-hours to reclaim storage from deleted image layers without impacting build and deployment pipelines
- **Image promotion pipelines** -- Implement promotion workflows where images are promoted from dev -> staging -> prod registries or repositories after passing environment-specific gates

## Common Mistakes
- Using the latest tag in production Kubernetes manifests, making deployments non-reproducible and making it impossible to determine what code is running
- No vulnerability scanning in the CI pipeline, deploying images with known critical vulnerabilities that could have been blocked before reaching production
- Unbounded image retention without lifecycle policies, causing registry storage costs to grow with every CI run until someone manually cleans up
- Allowing developers to push directly to the registry, bypassing CI/CD quality gates and creating images without traceable build provenance
- Not scanning periodically, only on push, missing newly discovered vulnerabilities in images that were clean when first pushed weeks ago
` },
  { id: 'secrets-management', name: 'Secrets Management with Vault', category: 'devops', description: 'Manage secrets securely with HashiCorp Vault or cloud-native solutions for dynamic credentials and encryption.', tags: ['vault', 'secrets', 'security', 'hashicorp'], downloads: 4640, badge: 'official', date: '2026-01-08', content: `---
name: Secrets Management with Vault
trigger: When managing secrets, credentials, or implementing secrets management
version: 1.0.0
---

# Secrets Management with Vault

## Purpose
Manage secrets securely using HashiCorp Vault or cloud-native secret managers to eliminate hardcoded credentials, enable automatic rotation, and provide audit trails for all secret access. Secrets sprawl -- where credentials are scattered across code, config files, CI/CD variables, and developer laptops -- is one of the most common attack vectors. Centralized secrets management with dynamic credentials and platform-based authentication closes these gaps systematically.

## When to Trigger
- Establishing secrets management for a platform that currently uses hardcoded or scattered credentials
- Implementing dynamic database credentials to replace long-lived shared passwords
- Setting up Vault or a cloud-native secret manager for a Kubernetes platform
- Auditing and remediating credential exposure after a security incident

## Context Gathering
Before starting, check:
- What types of secrets need management (database passwords, API keys, TLS certificates, encryption keys, OAuth tokens)
- What platforms applications run on (Kubernetes, ECS, EC2, Lambda) since this determines the authentication method
- Whether the organization prefers HashiCorp Vault or cloud-native solutions (AWS Secrets Manager, GCP Secret Manager)
- What compliance requirements exist for secret rotation frequency and access auditing

## Core Rules

1. **Centralize all secrets.** API keys, database passwords, TLS certificates, and encryption keys belong in Vault (or AWS Secrets Manager, GCP Secret Manager). Never store secrets in code, environment variables on disk, config files, or CI/CD variable stores. Centralization provides a single control point for access policy, rotation, and auditing.
2. **Use dynamic secrets when possible.** Vault generates short-lived database credentials per application on demand. When the lease expires, credentials are automatically revoked. This eliminates shared passwords, enables per-service audit trails, and makes credential leaks time-bounded.
3. **Authenticate applications with platform identity.** Use Kubernetes service account tokens, AWS IAM roles, or GCP service accounts to authenticate to Vault. This eliminates the bootstrap problem of needing a secret to access secrets. Platform identity is cryptographically verified by the infrastructure.
4. **Implement secret rotation.** Rotate all static secrets on a regular schedule (90 days maximum). Dynamic secrets should have short leases (hours, not days). Automate rotation with Vault's rotate API or AWS rotation Lambda. Applications must handle credential refresh gracefully without restart.
5. **Audit all secret access.** Enable Vault's audit backend to log who accessed which secret, when, and from what IP. Alert on unusual access patterns: new source IPs, unusual access times, bulk reads, or access to secrets outside the requesting service's normal scope.
6. **Use fine-grained access policies.** Each application should have a policy that grants access only to its own secrets. The user-service reads secret/data/user-service/* and nothing else. Overly broad policies defeat the purpose of centralized secrets management.
7. **Inject secrets via files or API, not environment variables.** Secrets in environment variables are visible via /proc/pid/environ, ps auxe, and in crash dumps. Use Vault Agent sidecar to write secrets to files, or have the application fetch secrets via the Vault API at startup.
8. **Enable secret versioning.** Vault KV v2 stores secret history, enabling rollback to a previous secret version if a rotation introduces a bad credential. Without versioning, a failed rotation requires manual recovery.
9. **Implement emergency access procedures.** Document the break-glass procedure for when Vault is unavailable: where backup credentials are stored (hardware security module, physical safe), who can access them, and how to restore normal operation afterward.
10. **Separate secrets by environment.** Use separate Vault paths or separate secret manager instances for development, staging, and production. A compromised development environment should not grant access to production secrets.

## Output Format
Vault deployment configuration with backend storage, auto-unseal setup, authentication method configuration per platform, secret engine configuration (KV, database, PKI), fine-grained access policies per service, audit backend configuration, and emergency access procedures.

## Examples

### Example 1: Vault with Kubernetes
**Prompt:** "Set up Vault to provide secrets to our Kubernetes services using the Vault Agent sidecar"
Deploy Vault with auto-unseal using AWS KMS. Enable Kubernetes authentication method pointing to the cluster's API server. Create KV v2 secret engine at secret/. Define a policy per service (user-service reads secret/data/user-service/*). Annotate pods with vault.hashicorp.com/agent-inject: "true" and vault.hashicorp.com/role. Vault Agent sidecar injects secrets as files into the pod.

### Example 2: Dynamic Database Credentials
**Prompt:** "Configure Vault to generate short-lived PostgreSQL credentials for each application"
Enable the database secret engine. Configure a PostgreSQL connection with a Vault-managed role that has CREATEROLE privileges. Define roles that grant specific permissions (read-only for reporting, read-write for the API). Each application authenticates to Vault and receives unique credentials with a 1-hour TTL. On TTL expiry, Vault revokes the credentials. Configure max_ttl to limit the longest possible lease.

## Advanced Techniques
- **Transit encryption engine** -- Use Vault's transit engine for application-level encryption as a service, where applications send plaintext to Vault and receive ciphertext without managing encryption keys themselves
- **PKI secret engine** -- Run an internal CA with Vault's PKI engine for automatic mTLS certificate issuance and rotation, providing service-to-service authentication with short-lived certificates
- **Sentinel policies** -- Use Vault Enterprise Sentinel policies for fine-grained, logic-based access control (restrict secret access to specific CIDR ranges, time windows, or multi-factor authentication requirements)
- **External secrets operator** -- Use the External Secrets Operator for Kubernetes to sync secrets from Vault (or AWS SM/GCP SM) into Kubernetes Secrets automatically, bridging Vault with Kubernetes-native secret consumption

## Common Mistakes
- Secrets in environment variables visible via /proc or ps commands, exposing credentials to any process that can inspect the environment of the application process
- Root tokens left in use after initial setup, providing unrestricted access when compromised instead of limited policy-scoped access
- Vault unsealed by a single person using a single key share, removing the security guarantee of Shamir secret sharing (use auto-unseal with cloud KMS or require 3-of-5 key shares)
- Overly broad Vault policies that give applications access to all secrets instead of just their own, violating the principle of least privilege
- Not monitoring audit logs, so unauthorized secret access goes undetected until a breach is discovered through other channels
` },
  { id: 'network-security-groups', name: 'Network Security Configuration', category: 'devops', description: 'Configure network security groups, firewalls, and segmentation for defense-in-depth infrastructure security.', tags: ['network-security', 'firewall', 'security-groups', 'vpc'], downloads: 3350, badge: '', date: '2026-03-01', content: `---
name: Network Security Configuration
trigger: When configuring network security groups, firewalls, or network segmentation
version: 1.0.0
---

# Network Security Configuration

## Purpose
Configure network security for defense-in-depth using security groups, NACLs, and network segmentation to restrict traffic to only what is necessary. Network security is the foundation of infrastructure protection -- it determines which systems can communicate with each other and from where. A well-segmented network ensures that a compromised application server cannot reach the database directly, and a compromised database cannot exfiltrate data to the internet.

## When to Trigger
- Designing the network architecture for a new cloud environment
- Auditing existing security groups and firewall rules for compliance or security review
- Implementing network segmentation after a flat network security assessment
- Configuring cross-VPC or cross-account network connectivity securely

## Context Gathering
Before starting, check:
- What cloud provider and networking primitives are available (AWS VPC/SG/NACL, GCP VPC/Firewall, Azure VNet/NSG)
- What services need to communicate with each other and on which ports
- What external access is required (internet-facing load balancers, VPN for admin access, third-party API access)
- What compliance requirements apply (PCI DSS network segmentation, HIPAA access controls)

## Core Rules

1. **Default deny, explicit allow.** Security groups should start with deny all and add only required ports and sources. Document why each rule exists with the rule description field. Review rules quarterly and remove any that cannot be justified.
2. **Segment by function.** Create separate subnets for public (load balancers), application (compute), and data (databases) tiers. Databases should be accessible only from the application tier. The application tier should be accessible only from the public tier. This layered approach limits lateral movement.
3. **Use private subnets for everything possible.** Place databases, application servers, and internal services in private subnets with no public IP assignment. Use NAT gateways for outbound internet access when needed. Only load balancers and bastion hosts belong in public subnets.
4. **Restrict CIDR ranges narrowly.** Allow 0.0.0.0/0 only for public-facing load balancers on ports 80 and 443. Internal services: allow only from specific security groups or CIDR ranges. SSH/RDP access: from VPN or bastion only, never from 0.0.0.0/0.
5. **Use VPC peering or PrivateLink for cross-service communication.** Never route traffic between your services over the public internet. Use VPC peering for same-account communication, PrivateLink for cross-account access or SaaS provider connectivity. Private networking keeps traffic off the internet and enables more restrictive security group rules.
6. **Implement security groups at the application level.** Rather than allowing entire subnet CIDRs, reference other security groups as sources. "Allow port 5432 from the API security group" is more precise than "allow port 5432 from 10.0.1.0/24" because it follows the application, not the network range.
7. **Use NACLs for coarse-grained subnet protection.** NACLs are stateless and apply to all traffic in a subnet. Use them as a safety net to block obviously wrong traffic (deny all non-HTTP from the internet to the public subnet) while using security groups for fine-grained application-level rules.
8. **Implement VPC flow logs for traffic analysis.** Enable VPC flow logs to capture all accepted and rejected traffic. Send to CloudWatch Logs or S3 for analysis. Flow logs reveal unexpected traffic patterns, failed connection attempts, and security group rule effectiveness.
9. **Restrict outbound traffic.** Most teams configure inbound rules but leave outbound unrestricted (0.0.0.0/0 on all ports). Restrict outbound traffic to known destinations: specific API endpoints, package registries, and monitoring services. Restricted outbound prevents data exfiltration from compromised hosts.
10. **Manage security rules as code.** Define all security groups, NACLs, and firewall rules in Terraform or CloudFormation. Review changes in pull requests. Audit the git history for when and why rules were added. Manual console changes should be blocked by policy.

## Output Format
Network architecture document with VPC design, subnet layout across availability zones, security group definitions with documented rules, NACL configurations, VPC peering/PrivateLink setup, VPC flow log configuration, and a traffic flow diagram showing allowed communication paths.

## Examples

### Example 1: Three-Tier Web Application VPC
**Prompt:** "Design a secure VPC for our web application with public load balancer, application tier, and database tier"
Create a VPC with public subnets (ALB), private application subnets (ECS tasks), and private data subnets (RDS) across 3 AZs. Security groups: ALB allows 80/443 from 0.0.0.0/0. Application allows the ALB port from the ALB security group only. Database allows 5432 from the application security group only. NAT gateway in public subnets for outbound. VPC flow logs to S3 for security analysis.

### Example 2: Multi-Account Network Architecture
**Prompt:** "Set up secure networking between our production, staging, and shared-services AWS accounts"
Create a Transit Gateway connecting VPCs across accounts. Shared-services VPC hosts Vault, monitoring, and CI/CD. Production VPC peers to shared-services via TGW with route table restrictions: production can reach Vault and monitoring, but shared-services cannot reach production databases. Staging is fully isolated from production (no TGW routes). Use PrivateLink for cross-account service access where TGW is too broad.

## Advanced Techniques
- **Network firewall for deep packet inspection** -- Deploy AWS Network Firewall or a third-party NGFW for stateful inspection, TLS decryption, and IDS/IPS capabilities beyond what security groups provide
- **Zero-trust networking** -- Implement zero-trust principles where every service-to-service connection requires authentication and authorization regardless of network position, using service mesh mTLS or BeyondCorp-style access
- **DNS-based traffic filtering** -- Use DNS firewall (Route53 Resolver DNS Firewall) to block DNS resolution of known malicious domains, preventing command-and-control communication from compromised hosts
- **Microsegmentation with security groups** -- Assign unique security groups to each microservice and define explicit rules between them, creating the finest possible network segmentation without physical network changes

## Common Mistakes
- Security groups with 0.0.0.0/0 on non-public ports (SSH port 22, database port 5432 open to the entire internet), which is the single most common cloud security misconfiguration
- Flat networks without segmentation, where a compromised host in any tier can access databases, internal services, and other hosts directly
- Rules without descriptions that no one understands, creating fear of removing potentially unused rules that accumulate over years
- Unrestricted outbound traffic that allows compromised hosts to exfiltrate data to any destination on the internet
- Manual security group changes via the console that are not tracked in version control, creating drift between documented and actual network rules
` },
  { id: 'service-mesh', name: 'Service Mesh Architecture', category: 'devops', description: 'Implement service mesh with Istio or Linkerd for observability, security, and traffic management between microservices.', tags: ['service-mesh', 'istio', 'linkerd', 'microservices'], downloads: 2720, badge: '', date: '2026-04-02', content: `---
name: Service Mesh Architecture
trigger: When implementing a service mesh or configuring Istio/Linkerd
version: 1.0.0
---

# Service Mesh Architecture

## Purpose
Implement a service mesh to handle cross-cutting concerns for microservice communication: mTLS encryption, observability, traffic management, and resilience patterns -- all without application code changes. A service mesh moves networking logic from application libraries to infrastructure, providing consistent security, observability, and traffic control across every service regardless of language or framework. This is most valuable for organizations with 10+ microservices where implementing these features per-service would be prohibitively expensive.

## When to Trigger
- Implementing zero-trust networking with mTLS between microservices
- Needing L7 observability (request rate, error rate, latency per service) without instrumenting every application
- Implementing advanced traffic management (canary routing, traffic mirroring, fault injection)
- Standardizing resilience patterns (retries, timeouts, circuit breaking) across a polyglot microservice platform

## Context Gathering
Before starting, check:
- How many microservices are in the platform (service mesh overhead is justified at 10+ services)
- What Kubernetes version and infrastructure the cluster runs on (mesh compatibility varies)
- Whether the team has capacity to operate the mesh control plane (Istio is powerful but operationally complex)
- What specific problems the mesh is solving (if only mTLS is needed, simpler solutions like cert-manager may suffice)

## Core Rules

1. **Choose the right mesh.** Istio: full-featured with the richest traffic management and security capabilities, but complex and resource-intensive. Linkerd: lightweight with simpler operations and lower sidecar overhead. Consul Connect: best if already using Consul for service discovery. Evaluate whether you truly need a mesh or if simpler alternatives suffice.
2. **Enable mTLS for all service-to-service communication.** The mesh sidecar handles certificate issuance, rotation, and mutual authentication automatically. This achieves zero-trust networking without any application-level TLS configuration. Every service proves its identity to every other service on every request.
3. **Use traffic management for safe releases.** Canary routing: send 5% of traffic to the new version based on weight. Header-based routing: internal testers see the new version via a special header. Fault injection: test resilience by injecting delays and errors in staging environments.
4. **Leverage automatic observability.** The mesh sidecar captures L7 metrics (request rate, error rate, latency percentiles) for every service without application instrumentation. Integrate with Prometheus and Grafana for automatic service dependency maps and per-service golden signal dashboards.
5. **Start with permissive mode.** Enable the mesh in permissive mode that allows both mesh and non-mesh traffic. Gradually enforce strict mTLS after all services are onboarded. This allows incremental adoption without breaking existing communication between meshed and non-meshed services.
6. **Configure circuit breaking and retries at the mesh level.** Define retry policies (max retries, retry-on conditions), timeouts, and circuit breaker thresholds in mesh configuration rather than in application code. This ensures consistent resilience behavior across all services regardless of language.
7. **Implement rate limiting at the mesh level.** Apply rate limits to protect services from being overwhelmed by upstream callers. Mesh-level rate limiting enforces limits regardless of whether the caller respects them, providing a safety net that application-level rate limiting cannot guarantee.
8. **Account for sidecar resource overhead.** Each sidecar proxy consumes 50-100MB of memory and some CPU. With hundreds of pods, sidecar overhead becomes significant. Include sidecar resources in capacity planning and resource requests/limits calculations.
9. **Use mesh authorization policies for service access control.** Define which services can communicate with which others using AuthorizationPolicy (Istio) or ServerAuthorization (Linkerd). This enforces the principle of least privilege at the network level: the frontend service can call the API, but the API cannot call the frontend.
10. **Monitor mesh control plane health.** The mesh control plane (istiod, linkerd-controller) is critical infrastructure. Monitor its health, certificate rotation success, and configuration distribution latency. A degraded control plane means degraded security and routing for all services.

## Output Format
Service mesh installation configuration, mTLS policy with permissive-to-strict migration plan, traffic routing rules for canary and header-based routing, circuit breaker and retry policies, authorization policies for service-to-service access control, observability integration with Prometheus/Grafana, and sidecar resource budget.

## Examples

### Example 1: Istio for Production Microservices
**Prompt:** "Install Istio on our Kubernetes cluster and enable mTLS between all services"
Install Istio with the production profile using istioctl. Enable automatic sidecar injection for application namespaces. Deploy PeerAuthentication in PERMISSIVE mode initially. Verify mTLS is working between services using istioctl analyze and the Kiali dashboard. After all services are meshed, switch to STRICT mode. Configure AuthorizationPolicy to restrict which services can call the database proxy.

### Example 2: Linkerd for Lightweight Service Mesh
**Prompt:** "Add a lightweight service mesh to our 15-service Kubernetes platform for observability and mTLS"
Install Linkerd with Helm. Annotate namespaces with linkerd.io/inject: enabled for automatic proxy injection. Linkerd automatically enables mTLS for all meshed services. Deploy the Linkerd Viz extension for the dashboard showing per-service success rates, latency percentiles, and traffic topology. Configure ServiceProfiles for retries on 5xx responses with budget-based retry limiting.

## Advanced Techniques
- **Traffic mirroring** -- Mirror a copy of production traffic to a test service for shadowing, validating new versions with real traffic without affecting user-facing responses
- **Locality-aware routing** -- Configure the mesh to prefer routing to service instances in the same availability zone, reducing cross-AZ network costs and latency
- **Wasm extensibility** -- Write custom mesh filters in WebAssembly (Istio) for specialized request processing (header manipulation, custom auth, logging) that runs in the sidecar proxy
- **Multi-cluster mesh** -- Extend the mesh across multiple Kubernetes clusters for cross-cluster mTLS and traffic management, enabling true multi-cluster service discovery and failover

## Common Mistakes
- Deploying a service mesh for fewer than 5 services, where the operational overhead of running the mesh control plane exceeds the benefits it provides
- Enforcing strict mTLS before all services are onboarded to the mesh, breaking communication between meshed and non-meshed services
- Ignoring sidecar resource overhead in capacity planning, causing resource pressure and scheduling failures when every pod gets an additional 100MB memory sidecar
- Not monitoring the mesh control plane, so certificate rotation failures or configuration distribution issues silently degrade security and routing
- Using the mesh as a replacement for application-level resilience, when some resilience patterns (semantic retries, fallback behavior) must be implemented in application code
` },
  { id: 'observability-pipelines', name: 'Observability Pipeline Design', category: 'devops', description: 'Design observability data pipelines for collecting, processing, and routing telemetry data efficiently.', tags: ['observability', 'telemetry', 'vector', 'otel-collector'], downloads: 2460, badge: '', date: '2026-04-08', content: `---
name: Observability Pipeline Design
trigger: When designing observability data pipelines or telemetry processing
version: 1.0.0
---

# Observability Pipeline Design

## Purpose
Design observability data pipelines that collect, process, and route telemetry data (logs, metrics, traces) efficiently while decoupling data producers from consumers. An observability pipeline is the infrastructure equivalent of an ETL system for telemetry -- it provides a central place to filter noise, enrich data, control costs, and switch backends without touching application code. Without a pipeline, every application directly couples to every observability backend, creating vendor lock-in and making cost control impossible.

## When to Trigger
- Setting up observability infrastructure that routes to multiple backends (Prometheus, Elasticsearch, Jaeger)
- Implementing cost control for high-volume telemetry by filtering and sampling before storage
- Migrating observability backends without changing application instrumentation
- Consolidating telemetry from multiple sources (applications, infrastructure, cloud services) into unified pipelines

## Context Gathering
Before starting, check:
- What telemetry types the platform produces (structured logs, metrics, distributed traces, events)
- What the estimated data volume is per type (GB/day for logs, time series count for metrics, traces/second)
- What observability backends are in use or planned (Prometheus, Elasticsearch, Loki, Tempo, Datadog, Splunk)
- What cost constraints exist for telemetry storage (often the largest line item in observability budgets)

## Core Rules

1. **Use a telemetry pipeline tool.** Deploy OpenTelemetry Collector, Vector, or Fluentd as an intermediate processing layer between applications and backends. This decouples producers from consumers, allowing you to switch observability vendors, adjust processing, and control costs without changing any application code.
2. **Process data in the pipeline.** Filter noise (debug logs in production, health check traces, kube-probe metrics), sample high-volume data (keep 10% of successful traces, 100% of error traces), enrich with metadata (environment, team, cost center), and transform formats. Every byte filtered before storage saves money continuously.
3. **Route data by type and priority.** Critical errors go to PagerDuty plus long-term storage. Metrics route to Prometheus. Traces route to Jaeger with sampling. Debug logs go to cheap storage with short retention. Different data has different business value and storage cost; routing enables matching them.
4. **Buffer for reliability.** Use disk-based buffers in the pipeline to handle destination outages. If Elasticsearch is down for 30 minutes, telemetry data should not be lost. Set buffer size limits to prevent disk exhaustion during extended outages and configure backpressure handling.
5. **Monitor the pipeline itself.** Track pipeline throughput, error rate, buffer depth, and end-to-end processing latency. A broken observability pipeline means flying blind during the next incident. Alert on pipeline health independently from application alerts using a separate notification channel.
6. **Deploy pipeline agents close to data sources.** Run lightweight pipeline agents (OpenTelemetry Collector, Vector) as DaemonSets in Kubernetes or on each host. These agents collect and batch telemetry locally before sending to a centralized pipeline tier. This reduces network traffic and provides local buffering.
7. **Implement tiered pipeline architecture.** Agent tier (per-host): collection and local processing. Aggregator tier (centralized): cross-host aggregation, enrichment, and routing. This two-tier architecture enables heavy processing in the aggregator without burdening application hosts.
8. **Version pipeline configurations.** Store pipeline configuration in version control and deploy via CI/CD. Configuration changes to the pipeline affect all telemetry routing and processing. Unreviewed changes can silently drop critical data or route sensitive logs to the wrong destination.
9. **Implement data sampling strategies.** Head-based sampling (decide at trace start): simple, consistent, but may miss interesting traces. Tail-based sampling (decide after trace completes): captures all errors and slow traces but requires more pipeline resources. Use tail-based for traces and rate-limiting for logs.
10. **Track telemetry costs by team and service.** Add team and service labels to telemetry in the pipeline, then report storage and ingestion costs per team. Cost visibility motivates teams to reduce unnecessary logging and high-cardinality metrics. Without attribution, costs are shared equally and nobody optimizes.

## Output Format
Pipeline architecture with agent-tier and aggregator-tier configurations, source definitions, transform rules for filtering and enrichment, routing rules per telemetry type, buffer configuration with backpressure policies, pipeline health monitoring setup, and cost attribution labels.

## Examples

### Example 1: OpenTelemetry Collector for Kubernetes
**Prompt:** "Set up an observability pipeline for our Kubernetes platform using OpenTelemetry Collector"
Deploy OTel Collector as a DaemonSet (agent tier) that collects logs from container stdout, receives OTLP traces from applications, and scrapes Prometheus metrics from pods. Deploy a centralized OTel Collector deployment (aggregator tier) that receives from agents, filters health check traces, samples normal traces at 10%, enriches with Kubernetes metadata, and routes: metrics to Prometheus, traces to Tempo, logs to Loki.

### Example 2: Cost-Optimized Log Pipeline with Vector
**Prompt:** "Our log ingestion costs are too high, design a pipeline that reduces volume by 60%"
Deploy Vector as the log processing pipeline. Configure transforms: filter out health check logs (/health, /ready), filter debug-level logs in production, sample info-level logs at 50% for high-volume services, deduplicate repeated error messages, and strip verbose stack traces from non-error logs. Route critical errors to both Elasticsearch (full retention) and PagerDuty. Route filtered logs to Loki (cheaper storage) with 14-day retention.

## Advanced Techniques
- **Dual-write for vendor migration** -- During observability vendor migration, configure the pipeline to send data to both old and new backends simultaneously, enabling validation before cutover
- **Dynamic sampling based on service health** -- Increase trace sampling rate automatically when error rates spike, capturing more data during incidents when it is most valuable and less during normal operation
- **Schema enforcement** -- Validate telemetry data against a schema in the pipeline, rejecting or transforming data that does not conform, preventing field explosion and type conflicts in storage backends
- **Federated pipeline architecture** -- For multi-cluster or multi-region setups, run regional pipeline aggregators that pre-process and reduce data volume before sending to a global pipeline for cross-region aggregation

## Common Mistakes
- Sending all telemetry directly from applications to backends, creating tight vendor coupling and making it impossible to filter, sample, or route without application changes
- Unbounded buffers that exhaust disk when a destination is down for hours, causing the pipeline agent to crash and lose all buffered data
- Processing pipelines that add significant latency to the real-time alerting path, delaying alert detection by minutes when the pipeline is under load
- Not monitoring the pipeline itself, so a silent pipeline failure means hours of missing data that only becomes apparent during the next incident investigation
- Over-filtering that drops data needed for debugging, requiring configuration rollback and data replay (which is often impossible)
` },
  { id: 'cloud-cost-optimization', name: 'Cloud Cost Optimization', category: 'devops', description: 'Optimize cloud spending with right-sizing, reserved instances, and resource lifecycle management.', tags: ['cost-optimization', 'cloud', 'finops', 'aws'], downloads: 4230, badge: '', date: '2026-02-15', content: `---
name: Cloud Cost Optimization
trigger: When optimizing cloud infrastructure costs or implementing FinOps practices
version: 1.0.0
---

# Cloud Cost Optimization

## Purpose
Optimize cloud spending without sacrificing reliability or developer productivity. Cloud cost optimization is not about cutting corners -- it is about eliminating waste and using pricing models that match actual usage patterns. Most organizations waste 20-40% of their cloud spend on over-provisioned instances, forgotten resources, and suboptimal pricing. Systematic optimization can recover this waste while maintaining or improving service reliability.

## When to Trigger
- Cloud bills have grown significantly without a proportional increase in traffic or features
- Preparing annual budget forecasts that require understanding cloud cost drivers
- After infrastructure reviews that reveal over-provisioned or idle resources
- Implementing FinOps practices with per-team cost visibility and accountability

## Context Gathering
Before starting, check:
- What the current monthly cloud spend is broken down by service (compute, storage, network, database)
- What resource utilization looks like at average and peak across the fleet
- Whether the organization has existing Reserved Instance or Savings Plan commitments
- What environments exist (production, staging, development) and their relative cost proportions

## Core Rules

1. **Right-size instances first.** Analyze CPU and memory utilization over 2-4 weeks. Downsize instances below 40% average utilization. Use cloud provider recommendations (AWS Compute Optimizer, GCP Recommender). This is the easiest optimization with typical savings of 20-40% on compute.
2. **Use Reserved Instances or Savings Plans.** Commit to 1-year or 3-year terms for stable workloads (databases, baseline compute). Achieve 30-60% savings over on-demand pricing. Use Convertible RIs for flexibility. Cover the steady-state baseline and use on-demand for variable spikes.
3. **Use Spot/Preemptible for interruptible workloads.** Achieve 60-90% savings for batch processing, CI/CD runners, dev environments, and stateless workers. Handle interruption gracefully (AWS gives 2-minute warning). Mix spot with on-demand instances for availability-sensitive workloads.
4. **Tag everything for cost allocation.** Require tags on all resources: team, environment, project, cost-center. Untagged resources cannot be attributed to teams. Set up tag policies with compliance checks and block resource creation without required tags. Generate per-team cost reports monthly.
5. **Automate lifecycle management.** Schedule dev environments to stop at nights and weekends (saves 70% of dev compute costs). Delete unattached EBS volumes, old snapshots, and unused Elastic IPs automatically. Use Lambda functions or cloud-native tools to enforce cleanup policies.
6. **Optimize data transfer costs.** Data transfer between AZs, regions, and to the internet is often a hidden cost driver. Use VPC endpoints to avoid NAT gateway charges for S3 and DynamoDB. Consolidate cross-AZ traffic with locality-aware routing. CDN offloads internet egress from origin servers.
7. **Use appropriate storage tiers.** Move infrequently accessed data to cheaper storage classes: S3 Intelligent-Tiering, S3 Glacier, or EBS cold HDD (sc1). Many organizations store all data on premium storage when 80% of it has not been accessed in 30 days.
8. **Optimize database costs.** Use Aurora Serverless for variable-traffic databases that sit idle overnight. Use RDS Reserved Instances for production databases. Consider Graviton (ARM) instances for 20% better price-performance. Evaluate whether managed databases justify their premium over self-managed.
9. **Review and eliminate zombie resources.** Identify resources that exist but serve no purpose: unattached EBS volumes, idle load balancers, unused Elastic IPs, RDS instances with no connections, and ECS services scaled to zero. These accumulate over time and are easy to miss.
10. **Set budget alerts and anomaly detection.** Configure budget alerts at 80% and 100% of monthly targets. Enable AWS Cost Anomaly Detection or similar tools to flag unexpected spending spikes. Catching anomalies in real-time prevents month-end billing surprises.

## Output Format
Cost optimization report with right-sizing recommendations (instance type changes with expected savings), RI/Savings Plan coverage analysis, spot instance candidates, automated cleanup policies, storage tier recommendations, data transfer optimization, per-team cost attribution, and budget alert configuration.

## Examples

### Example 1: Compute Cost Reduction
**Prompt:** "Our AWS compute bill is $50K/month and growing, help us optimize"
Analyze EC2 and ECS utilization with Compute Optimizer. Identify instances below 30% CPU utilization for right-sizing (typical: 40% of instances are oversized). Calculate Savings Plan coverage for baseline compute. Identify CI/CD and batch workloads for spot migration. Schedule dev/staging environments to shut down 6 PM-8 AM and weekends. Project savings: right-sizing 15%, Savings Plans 25%, spot 10%, scheduling 8% = ~$29K/month savings.

### Example 2: Storage Cost Cleanup
**Prompt:** "Our S3 and EBS costs have doubled in 6 months, find the waste"
Audit S3 buckets: enable S3 Storage Lens for usage analysis, identify buckets without lifecycle policies, move objects not accessed in 30 days to S3 Intelligent-Tiering. Audit EBS: find unattached volumes (delete after snapshot), identify gp2 volumes eligible for gp3 conversion (20% cheaper, better performance), snapshot volumes over 90 days old. Implement lifecycle policies and tag compliance.

## Advanced Techniques
- **Graviton/ARM migration** -- Migrate compatible workloads to ARM-based instances (AWS Graviton) for 20-40% better price-performance ratio with minimal effort for containerized and interpreted-language workloads
- **Commitment portfolio management** -- Manage a portfolio of Reserved Instances and Savings Plans with different term lengths and payment options to balance discount depth with flexibility
- **Cloud cost unit economics** -- Track cost per API call, cost per active user, or cost per transaction alongside total spend to distinguish growth-driven cost increases from inefficiency-driven increases
- **Automated rightsizing** -- Use tools like Kubecost (Kubernetes) or automated Instance Scheduler to continuously right-size resources based on observed utilization without manual intervention

## Common Mistakes
- Reserving capacity before right-sizing, which locks in commitments to oversized instances for 1-3 years with no ability to reduce
- Using spot instances for stateful or latency-sensitive production workloads, where interruption causes data loss or user-facing errors
- Cost cutting that reduces reliability below SLO targets, saving money but increasing incidents and on-call burden
- Focusing only on compute costs while ignoring data transfer, storage, and managed service costs that may be growing faster
- One-time cost reviews without ongoing automation, allowing waste to accumulate again within months of the optimization effort
` },
  { id: 'finops-practices', name: 'FinOps Cloud Financial Management', category: 'devops', description: 'Implement FinOps practices for cloud financial management with accountability, forecasting, and optimization.', tags: ['finops', 'cloud-costs', 'budgeting', 'governance'], downloads: 2190, badge: 'new', date: '2026-04-10', content: `---
name: FinOps Cloud Financial Management
trigger: When implementing FinOps practices or cloud financial management
version: 1.0.0
---

# FinOps Cloud Financial Management

## Purpose
Implement FinOps practices that give engineering teams visibility and accountability for cloud costs, enabling data-driven decisions that balance cost, speed, and quality. FinOps is not about reducing spending -- it is about maximizing the business value of every dollar spent on cloud infrastructure. The FinOps lifecycle of Inform (visibility), Optimize (efficiency), and Operate (governance) creates a sustainable culture where cost efficiency is everyone's responsibility rather than an annual cost-cutting exercise.

## When to Trigger
- Cloud spending has grown past the point where a single person can understand the bill
- Leadership requires per-team or per-product cloud cost attribution for budgeting decisions
- Engineering teams lack visibility into how their architectural choices affect cloud costs
- Implementing organizational cloud governance with budgets, tagging policies, and approval workflows

## Context Gathering
Before starting, check:
- What the current monthly cloud spend is and its growth rate over the past 6-12 months
- Whether cost allocation tags are in place and what percentage of resources are properly tagged
- What existing tooling exists for cost visibility (cloud-native tools, Kubecost, CloudHealth, Spot.io)
- Whether there is executive sponsorship for FinOps practices (critical for cross-team enforcement)

## Core Rules

1. **Make costs visible to engineering.** Share per-team cloud cost dashboards updated daily. Show cost per customer, cost per transaction, and cost per feature. Engineers cannot optimize what they cannot see, and abstract monthly totals do not motivate action at the individual team level.
2. **Set budgets with alerts.** Establish monthly budgets per team and project. Alert at 80% and 100% of budget. Forecast based on current run rate to predict month-end spend. Review overages in team retrospectives with the expectation that teams explain significant deviations.
3. **Establish a unit economics model.** Define cost per business unit: per API call, per active user, per GB processed, per order. Track unit cost trends over time. If unit cost increases without a corresponding feature improvement, investigate before total costs become problematic.
4. **Automate cost anomaly detection.** Alert on spending spikes exceeding 20% above forecast. Detect unused resources automatically (idle instances, unattached storage, zero-traffic load balancers). Flag resources without proper tags. Real-time anomaly detection catches issues in days instead of discovering them in the monthly bill.
5. **Create a cross-functional FinOps team.** Include engineering, finance, and product representatives. Meet monthly to review spending, forecasts, and optimization initiatives. Hold teams accountable for committed savings targets. The FinOps team provides tools and guidance; engineering teams own their costs.
6. **Implement showback and chargeback.** Showback: report costs per team for awareness. Chargeback: allocate costs to team budgets for accountability. Start with showback to build awareness, then move to chargeback once tagging and attribution are mature. Chargeback without accurate attribution creates more conflict than value.
7. **Track committed-use efficiency.** Monitor Reserved Instance and Savings Plan utilization rates. Unused commitments are worse than on-demand pricing because you pay regardless of usage. Target 95%+ utilization on all commitments and reallocate unused capacity.
8. **Integrate cost into architecture decisions.** Include cost estimates in design documents and architecture reviews. An architecture that costs 3x more than an alternative for 10% better performance may not be the right choice. Cost should be a first-class architectural consideration alongside performance and reliability.
9. **Automate governance policies.** Enforce tagging requirements at resource creation time (deny untagged resources). Auto-stop dev environments on schedule. Auto-delete ephemeral resources past their TTL. Policies enforced by automation are more effective than policies communicated by email.
10. **Benchmark against industry and historical trends.** Compare cloud spend as a percentage of revenue against industry benchmarks (typically 5-15% for SaaS companies). Track cost-per-customer and cost-per-transaction trends. Benchmarks provide context for whether spending is reasonable or excessive.

## Output Format
FinOps implementation plan with cost visibility dashboards (per-team, per-service, unit economics), budget configuration with alert thresholds, tagging policy and enforcement automation, anomaly detection setup, RI/Savings Plan coverage optimization, governance policies (tagging, scheduling, cleanup), and a monthly FinOps review meeting agenda.

## Examples

### Example 1: FinOps for a Growing SaaS Company
**Prompt:** "Our cloud bill grew from $100K to $250K/month in a year, implement FinOps to get it under control"
Phase 1 (Inform): Deploy cost visibility dashboards in Grafana showing per-team spend, top cost drivers, and unit economics (cost per active user). Enforce tagging policy. Phase 2 (Optimize): Right-size instances identified by Compute Optimizer, purchase Savings Plans for baseline, migrate CI/CD to spot. Phase 3 (Operate): Monthly FinOps review, per-team budgets with alerts, automated anomaly detection, dev environment scheduling.

### Example 2: Engineering Team Cost Dashboard
**Prompt:** "Create a dashboard that shows our platform team their infrastructure costs alongside usage metrics"
Build a Grafana dashboard with panels: total monthly spend (forecast vs. actual), spend by service (RDS, ECS, S3, data transfer), cost per 1000 API requests (unit economics), unused resources (idle instances, unattached volumes), RI utilization percentage, and spend trend over the last 6 months. Add annotations for significant events (new service launch, major traffic increase) that explain cost changes.

## Advanced Techniques
- **Cloud cost forecasting with ML** -- Use AWS Cost Explorer forecasting or custom models to predict monthly spend based on historical patterns and planned changes, enabling proactive budget management
- **Kubernetes cost allocation** -- Use Kubecost or OpenCost to attribute Kubernetes cluster costs to individual services and namespaces based on actual resource consumption, providing container-level cost visibility
- **Commitment automation** -- Use tools like Spot.io or ProsperOps to automatically manage Reserved Instance and Savings Plan portfolios, maximizing discount coverage while maintaining flexibility
- **Cost-aware auto-scaling** -- Implement scaling policies that factor in cost, preferring spot instances during scale-out and scaling in more aggressively when cost per unit exceeds thresholds

## Common Mistakes
- Top-down cost cutting without engineering input, which often cuts the wrong things (monitoring, redundancy, testing infrastructure) while missing the actual waste
- Optimizing costs without considering reliability impact, where removing redundancy or downsizing saves money but increases incident frequency and on-call burden
- Monthly bill review only, reacting to anomalies 30 days after they started instead of detecting and addressing them in real time
- Implementing chargeback before tagging and attribution are accurate, creating disputes and resentment when teams are charged for resources they do not own
- Treating FinOps as a one-time project rather than an ongoing practice with regular reviews, governance, and continuous optimization
` },
  { id: 'infrastructure-testing', name: 'Infrastructure Testing', category: 'devops', description: 'Test infrastructure code with proper unit tests, integration tests, and compliance checks.', tags: ['testing', 'terratest', 'inspec', 'infrastructure'], downloads: 2580, badge: '', date: '2026-03-10', content: `---
name: Infrastructure Testing
trigger: When testing infrastructure code or compliance
version: 1.0.0
---

# Infrastructure Testing

## Purpose
Test infrastructure code to catch misconfigurations before they reach production, validating that infrastructure meets security, compliance, and functional requirements at every layer. Infrastructure testing applies the same quality assurance principles that software development has long embraced: static analysis catches syntax and policy errors, unit tests verify module logic, and integration tests confirm real resources behave as expected. Without testing, infrastructure changes are deployed on faith, and misconfigurations are discovered through incidents.

## When to Trigger
- Adding CI/CD quality gates for Terraform, CloudFormation, or Pulumi changes
- Implementing security and compliance scanning for infrastructure code
- Creating automated tests for Terraform modules that will be consumed by multiple teams
- Preparing for compliance audits that require evidence of infrastructure validation

## Context Gathering
Before starting, check:
- What infrastructure-as-code tools are used (Terraform, Pulumi, CloudFormation, Ansible) since testing tools vary per ecosystem
- What compliance standards apply (CIS benchmarks, PCI DSS, HIPAA, SOC 2) and what checks are required
- Whether a dedicated test cloud account exists for integration tests that provision real infrastructure
- What the CI/CD pipeline looks like and where infrastructure tests should integrate

## Core Rules

1. **Lint and validate statically.** Run terraform validate, tflint, checkov, and tfsec to catch issues without provisioning anything. Integrate into CI on every pull request. Block merges on policy violations (public S3 buckets, open security groups, unencrypted storage). Static analysis is free, fast, and catches 60% of misconfigurations.
2. **Unit test infrastructure logic.** Test Terraform modules with Terratest (Go), pytest-terraform, or terraform test (built-in). Verify resource counts, attribute values, and output correctness. Mock cloud APIs for fast execution. Unit tests validate that module logic is correct without the cost and time of provisioning real resources.
3. **Integration test in ephemeral environments.** Provision real infrastructure in a dedicated test account, run assertions against the created resources, then destroy everything. Use Terratest's defer terraform.Destroy() to guarantee cleanup even on test failure. Keep test accounts isolated with billing alerts to catch orphaned resources.
4. **Compliance as code.** Use InSpec, Open Policy Agent, or Checkov to define compliance rules declaratively. Every server must have logging enabled. Every S3 bucket must have encryption. Every security group must not allow 0.0.0.0/0 on SSH. Run compliance checks continuously, not just at deploy time, to catch drift.
5. **Test disaster recovery procedures.** Automate DR testing: destroy a component, verify failover works, rebuild from IaC and verify recovery. Include infrastructure test scenarios in quarterly DR exercises. Infrastructure tests should cover not just creation but the recovery path.
6. **Test infrastructure idempotency.** Run terraform apply twice and verify the second run shows no changes. Non-idempotent infrastructure code causes unnecessary resource recreation, downtime, and state drift. This is especially important for modules that use dynamic blocks or external data sources.
7. **Scan for secrets in infrastructure code.** Use gitleaks, truffleHog, or detect-secrets to scan for accidentally committed credentials in Terraform variables, CloudFormation parameters, and Ansible playbooks. Run in CI alongside other static checks.
8. **Test with realistic variable combinations.** Infrastructure modules are parameterized with many options. Test with the default values, with production-like values, and with edge cases (minimum instance sizes, maximum replica counts, features disabled). Each combination may exercise different conditional logic paths.
9. **Validate cost impact before apply.** Use Infracost or Terraform Cloud cost estimation to predict the cost impact of infrastructure changes before they are applied. Include cost estimates in PR comments so reviewers can evaluate both technical and financial impact.
10. **Continuously scan for configuration drift.** Run terraform plan on a schedule (daily) to detect drift between the declared state and actual infrastructure. Drift indicates manual changes that bypass IaC, creating inconsistency and potential security gaps.

## Output Format
Infrastructure test suite with static analysis tools and CI configuration, unit tests for module logic, integration test scripts with ephemeral environment provisioning and cleanup, compliance-as-code rules, cost estimation integration, and drift detection scheduling.

## Examples

### Example 1: Terraform Module Test Suite
**Prompt:** "Create a comprehensive test suite for our VPC Terraform module"
Configure three test layers: Static (tflint for Terraform best practices, checkov for CIS compliance, tfsec for security). Unit (terraform test with a .tftest.hcl file that validates outputs, resource counts, and CIDR calculations without provisioning). Integration (Terratest in Go that provisions the VPC in a test account, verifies subnets are created in the correct AZs, validates route tables, then destroys). Add Infracost to PR comments for cost impact.

### Example 2: Compliance Scanning Pipeline
**Prompt:** "Set up automated compliance scanning for all our infrastructure code against CIS benchmarks"
Configure Checkov with CIS AWS benchmark checks in the CI pipeline. Create custom checks for organization-specific policies (all resources must have team and environment tags). Run terraform plan output through OPA policies for advanced logic (deny cross-region data replication for EU data). Block PR merges when compliance checks fail. Generate compliance reports for audit evidence.

## Advanced Techniques
- **Policy as code with OPA/Sentinel** -- Write complex infrastructure policies in Rego (OPA) or Sentinel that evaluate Terraform plan JSON output for conditions that static analysis cannot catch (cross-resource validation, cost thresholds)
- **Contract testing for shared modules** -- Define and test the interface contract (required inputs, guaranteed outputs) for shared Terraform modules to ensure module updates do not break consumers
- **Mutation testing for infrastructure** -- Intentionally introduce misconfigurations and verify that the test suite catches them, validating that tests are actually effective rather than passing by coincidence
- **Ephemeral test environments with Spacelift/Terraform Cloud** -- Use managed Terraform platforms to automatically provision, test, and destroy infrastructure for every PR, providing integration test results in the PR review

## Common Mistakes
- Skipping infrastructure tests because "it works in staging," ignoring that staging frequently drifts from the IaC definitions and does not represent what will actually be applied to production
- Integration tests without cleanup that orphan resources in test accounts, accumulating cost and potentially hitting account limits
- Testing only the happy path (creation) without testing failure modes, updates, and destruction, which are where most real-world infrastructure issues occur
- Running static analysis but not blocking merges on failures, creating a security theater where violations are reported but never enforced
- No drift detection, allowing manual console changes to accumulate until the IaC definitions no longer represent the actual infrastructure state
` },
  { id: 'chaos-engineering', name: 'Chaos Engineering Practice', category: 'devops', description: 'Implement chaos engineering experiments to verify system resilience under real failure conditions.', tags: ['chaos-engineering', 'resilience', 'litmus', 'gremlin'], downloads: 2370, badge: '', date: '2026-04-05', content: `---
name: Chaos Engineering Practice
trigger: When implementing chaos engineering or resilience testing
version: 1.0.0
---

# Chaos Engineering Practice

## Purpose
Implement chaos engineering to proactively discover system weaknesses before they cause real outages. Rather than waiting for failures to happen in production, chaos engineering deliberately injects controlled failures to validate resilience. This practice builds confidence that the system degrades gracefully under adverse conditions, and it reveals hidden assumptions, single points of failure, and missing fallback paths that only manifest under failure conditions that are difficult to reproduce in testing.

## When to Trigger
- Validating that a system's resilience mechanisms (retries, circuit breakers, failover) actually work under real failure conditions
- After deploying significant architectural changes that affect availability or redundancy
- Preparing for peak traffic events where failures are more likely and more impactful
- Building organizational confidence that production systems can tolerate individual component failures

## Context Gathering
Before starting, check:
- Whether comprehensive monitoring is in place to observe the impact of injected failures
- What the system's expected failure modes are and whether resilience mechanisms (retries, circuit breakers, fallback) are implemented
- Whether the team has agreed on the experiment scope and understands the risk
- What kill switch mechanisms exist to abort an experiment instantly if impact exceeds expectations

## Core Rules

1. **Start with a hypothesis.** State it clearly: "When one API pod crashes, the service continues to serve traffic with less than 1 second latency increase." Define expected behavior before injecting failure, then measure actual behavior against the hypothesis. Unexpected results are the findings that make chaos engineering valuable.
2. **Start small, expand gradually.** Begin with minimal-impact experiments: kill a single pod, add 100ms network latency, fill disk to 90%. Progress to more disruptive scenarios: kill a node, simulate AZ failure, corrupt cache data. Never start with large-blast-radius experiments.
3. **Run in production (carefully).** Staging environments have different traffic patterns, data volumes, and infrastructure configurations. Only production chaos provides real confidence. Start with off-peak hours and small blast radius. Always have a kill switch to stop experiments instantly.
4. **Use chaos engineering tools.** Litmus (Kubernetes-native, open source), Gremlin (SaaS with broad platform support), Chaos Monkey (Netflix, instance-level), and AWS Fault Injection Simulator (AWS-native). Tools provide controlled injection, automated abort mechanisms, and experiment result tracking.
5. **Fix findings and retest.** When an experiment reveals a weakness, prioritize the fix based on user impact, implement it, then rerun the experiment to verify the fix works. Track chaos experiments and findings in a backlog. The goal is to reduce the number of experiments that produce unexpected results over time.
6. **Ensure monitoring is comprehensive before experimenting.** If you cannot observe the impact of a failure injection, you cannot draw conclusions from the experiment. Verify dashboards show request rate, error rate, latency, and resource utilization for all services in the blast radius before starting.
7. **Communicate experiments to the team.** Never run chaos experiments in secret. Notify the on-call engineer, post in the team channel, and ensure someone is watching monitoring during the experiment. Surprise chaos experiments undermine trust and create false incidents.
8. **Define abort criteria before starting.** Set explicit conditions for aborting: "If error rate exceeds 5% or latency exceeds 3 seconds, abort immediately." The abort criteria should be automated where possible so the experiment stops before user impact exceeds acceptable thresholds.
9. **Track experiments as first-class artifacts.** Record every experiment: date, hypothesis, injection method, blast radius, duration, results (expected vs. actual), findings, and remediation. This history demonstrates resilience investment to leadership and reveals improvement trends.
10. **Make chaos engineering continuous.** Run experiments regularly (weekly or bi-weekly) to catch resilience regressions introduced by new deployments. One-time chaos experiments validate the current state but do not protect against future changes that break resilience.

## Output Format
Chaos experiment plan with hypothesis statement, failure injection method and blast radius, success criteria with specific metric thresholds, abort criteria and kill switch procedure, monitoring dashboard links, findings template, and a remediation tracking process.

## Examples

### Example 1: Kubernetes Pod Failure
**Prompt:** "Validate that our API service handles pod failures gracefully with zero user impact"
Hypothesis: "When 1 of 3 API pods is killed, the service continues serving all requests with less than 200ms p99 latency increase." Injection: Use Litmus to delete one API pod. Observe: monitor request rate, error rate, and latency on the Grafana dashboard. Expected: Kubernetes restarts the pod in 30 seconds, traffic is handled by remaining 2 pods, no 5xx errors. Abort if error rate exceeds 1%. Run during business hours with low traffic.

### Example 2: Database Failover Validation
**Prompt:** "Test that our application handles database failover without data loss or extended downtime"
Hypothesis: "When the primary PostgreSQL instance fails, the application switches to the replica within 30 seconds with zero data loss." Injection: Use AWS FIS to reboot the primary RDS instance. Observe: application error rate, database connection metrics, replication lag at time of failover. Expected: automatic failover via RDS Multi-AZ, application reconnects within 30 seconds, no data loss. Abort if downtime exceeds 60 seconds. Run off-peak.

## Advanced Techniques
- **Game days** -- Organize full-team game days that combine multiple chaos experiments into realistic failure scenarios (region failure + dependency outage), testing not just technical resilience but also incident response coordination
- **Automated chaos in CI/CD** -- Integrate lightweight chaos experiments into the CI/CD pipeline for staging deployments, ensuring every release passes resilience validation before reaching production
- **Steady-state hypothesis validation** -- Define steady-state metrics (error rate below 0.1%, latency below 200ms) and continuously inject small disturbances to verify the system maintains steady state, catching regressions automatically
- **Blast radius expansion protocol** -- Define a maturity model: Level 1 (kill pods), Level 2 (kill nodes), Level 3 (AZ failure), Level 4 (region failure). Advance to the next level only after consistently passing the current level's experiments

## Common Mistakes
- Running chaos experiments without monitoring in place, making it impossible to observe the impact and draw meaningful conclusions
- Running experiments without team awareness and a kill switch, creating real incidents that are indistinguishable from actual failures
- Treating chaos engineering as a one-time activity rather than a continuous practice, which catches current weaknesses but does not protect against regressions
- Starting with high-blast-radius experiments (kill an entire AZ) before validating basic resilience (single pod failure), creating unnecessary risk of user impact
- Not fixing findings, where chaos experiments reveal weaknesses but remediation is never prioritized, making the experiments an exercise in documenting known risks
` },
  { id: 'gitops-argocd', name: 'GitOps with ArgoCD', category: 'devops', description: 'Implement GitOps workflows with ArgoCD for declarative, version-controlled Kubernetes deployments.', tags: ['gitops', 'argocd', 'kubernetes', 'continuous-delivery'], downloads: 4050, badge: '', date: '2026-02-01', content: `---
name: GitOps with ArgoCD
trigger: When implementing GitOps workflows or configuring ArgoCD
version: 1.0.0
---

# GitOps with ArgoCD

## Purpose
Implement GitOps for Kubernetes deployments where Git is the single source of truth for cluster state. ArgoCD continuously reconciles the actual cluster state with the desired state declared in Git repositories, providing automatic drift detection, audit trails through git history, and declarative deployments that are reproducible and reversible. GitOps replaces ad-hoc kubectl commands and imperative deployment scripts with a pull-based model that is inherently more secure and auditable.

## When to Trigger
- Implementing continuous delivery for Kubernetes applications with declarative configuration management
- Replacing imperative deployment scripts (kubectl apply, helm install) with a pull-based GitOps model
- Establishing multi-cluster deployment management from a single control plane
- Implementing drift detection and self-healing for Kubernetes cluster configuration

## Context Gathering
Before starting, check:
- How many services and environments need to be managed (determines ApplicationSet vs. individual Application CRDs)
- Whether Helm charts, Kustomize, or plain manifests are used for Kubernetes configurations
- How secrets are currently managed and whether they can be encrypted for Git storage or need external fetching
- What approval workflows are needed for production deployments (auto-sync vs. manual sync with approval)

## Core Rules

1. **Separate application code and deployment config repos.** The app repo contains source code and CI pipeline. The config repo contains Kubernetes manifests or Helm values. CI builds and pushes images, then updates the image tag in the config repo. ArgoCD watches the config repo. This separation provides clear audit trails for what changed and when.
2. **Use Application CRDs for each service.** Create one ArgoCD Application per microservice per environment. Define source (git repo, path, target revision), destination (cluster, namespace), and sync policy. Use ApplicationSets with generators for multi-cluster or multi-environment management at scale.
3. **Configure sync policies carefully.** Automated sync: ArgoCD applies changes immediately when Git changes. Manual sync: requires explicit approval in the UI or CLI. Use automated sync for development and staging, manual sync for production with review gates. Enable self-heal to automatically revert manual kubectl changes.
4. **Implement progressive sync with waves.** Use sync-wave annotations to order resource creation: namespace and CRDs (wave 0), ConfigMaps and Secrets (wave 1), Deployments and StatefulSets (wave 2), Services and Ingress (wave 3). Wave ordering prevents dependency errors during sync.
5. **Handle secrets in GitOps.** Never store plain secrets in Git. Use Sealed Secrets (encrypt in Git, decrypt in cluster), External Secrets Operator (fetch from Vault or AWS Secrets Manager at runtime), or SOPS for encrypted values files. Choose based on whether you want secrets in Git (encrypted) or fetched at deploy time.
6. **Structure the config repository for scalability.** Organize by environment and service: base/ for shared manifests, overlays/staging/ and overlays/production/ for environment-specific patches. Use Kustomize overlays or Helm values files per environment. Avoid duplicating entire manifest sets per environment.
7. **Use ArgoCD Projects for multi-team access control.** Define Projects that restrict which repositories, clusters, and namespaces each team can deploy to. The platform team manages the ArgoCD installation and Projects; application teams manage their own Applications within their Project boundaries.
8. **Configure health checks and sync windows.** Define custom health checks for CRDs that ArgoCD does not natively understand. Configure sync windows to restrict when production syncs can occur (business hours only, or exclude deployment freezes during holidays).
9. **Implement notifications for sync events.** Configure ArgoCD Notifications to send alerts on sync failures, health degradation, and successful deployments. Route notifications to team Slack channels based on Application labels. This keeps teams informed without requiring constant dashboard monitoring.
10. **Use the App of Apps pattern for bootstrapping.** Create a root Application that manages all other Applications. This enables bootstrapping an entire cluster's workloads from a single git repository reference and ensures new applications are automatically managed by ArgoCD when added to the config repo.

## Output Format
ArgoCD installation configuration, Application CRD definitions for each service and environment, config repository structure with Kustomize/Helm organization, sync policy configuration (auto vs. manual per environment), secrets management integration, RBAC Project definitions, notification configuration, and the App of Apps bootstrapping Application.

## Examples

### Example 1: Multi-Environment Microservice Platform
**Prompt:** "Set up ArgoCD to manage our 8 microservices across staging and production clusters"
Create an ApplicationSet with a git generator that discovers services from the config repo directory structure (services/*/). Each directory contains a kustomization.yaml with base manifests and overlays for staging and production. Configure automated sync for staging with self-heal, manual sync for production with sync windows restricted to business hours. Use External Secrets Operator to fetch secrets from AWS Secrets Manager. Deploy the App of Apps pattern for bootstrapping.

### Example 2: GitOps for Platform Components
**Prompt:** "Manage our cluster add-ons (cert-manager, nginx-ingress, monitoring stack) through GitOps"
Create a platform-config repository with Helm chart references for each add-on. Define ArgoCD Applications that track the Helm chart version in values files. Use sync waves: CRDs first (wave -1), then the add-on itself (wave 0), then configuration resources (wave 1). Configure automated sync with self-heal since platform components should always match the declared state. Separate into an ArgoCD Project with cluster-admin permissions distinct from application Projects.

## Advanced Techniques
- **Image Updater** -- Use ArgoCD Image Updater to automatically update image tags in Git when new versions are pushed to the registry, closing the CI-to-CD loop without requiring CI to commit to the config repo
- **Progressive delivery integration** -- Combine ArgoCD with Argo Rollouts for canary and blue-green deployments managed through GitOps, where the Rollout strategy is declared in Git alongside the application manifests
- **Multi-cluster management** -- Register multiple clusters in ArgoCD and use ApplicationSets with cluster generators to deploy the same application across all clusters, with cluster-specific value overrides
- **Diff customization** -- Configure resource tracking and diff strategies to ignore specific fields (status, metadata.managedFields) that cause unnecessary out-of-sync detection

## Common Mistakes
- Storing unencrypted secrets in the GitOps repository, exposing credentials in git history that cannot be fully removed even after the commit is reverted
- Auto-syncing to production without approval gates, where a mistaken commit to the config repo immediately deploys to production before anyone reviews it
- Modifying cluster resources directly with kubectl, which ArgoCD detects as drift and either reverts (with self-heal) or shows as out-of-sync, creating confusion about the actual state
- Monolithic config repositories where all services and environments live in a single repo, causing ArgoCD to reconcile everything on every commit regardless of what changed
- Not configuring resource health checks for custom resources, causing ArgoCD to report applications as Healthy when CRD-managed resources are actually in a failed state
` },
  { id: 'environment-provisioning', name: 'Environment Provisioning', category: 'devops', description: 'Automate environment provisioning for consistent development, staging, and production setups.', tags: ['provisioning', 'environments', 'automation', 'iac'], downloads: 2910, badge: '', date: '2026-03-15', content: `---
name: Environment Provisioning
trigger: When automating environment creation or managing multiple environments
version: 1.0.0
---

# Environment Provisioning

## Purpose
Automate environment provisioning so that development, staging, and production environments are consistent, reproducible, and available on demand. Manual environment setup creates snowflake environments that drift from each other, making staging unreliable and production deployments unpredictable. Automated provisioning with infrastructure-as-code ensures every environment is created from the same template, enabling on-demand preview environments per pull request and confident staging-to-production promotion.

## When to Trigger
- Setting up a new project that needs consistent development, staging, and production environments
- Implementing preview environments that spin up automatically per pull request
- Reducing environment drift between staging and production that causes deployment surprises
- Optimizing costs by automating the lifecycle of ephemeral and development environments

## Context Gathering
Before starting, check:
- What infrastructure components each environment requires (compute, databases, caches, message queues, storage)
- What the differences between environments should be (only scale, domains, and secrets, not architecture)
- Whether the team needs preview environments per PR or only shared long-lived environments
- What the lead time is for provisioning each component and whether it fits within acceptable wait times

## Core Rules

1. **Define environments as code.** Use the same Terraform/Pulumi modules for all environments with different variable values. Environment differences should be limited to scale (instance sizes, replica counts), configuration (secrets, domains), and feature flags. Architecture should be identical so staging truly validates production behavior.
2. **Provision preview environments per PR.** Spin up a temporary, fully functional environment for each pull request automatically. Run integration tests against it and provide a preview URL for manual review. Auto-destroy when the PR is merged or closed. Preview environments catch integration issues that unit tests cannot.
3. **Seed environments with representative data.** Anonymize production data for staging, or generate realistic synthetic data. Tests against empty databases miss real-world issues like slow queries on large tables and edge cases in production data. Automate the data seeding process so it is repeatable and current.
4. **Manage environment configuration centrally.** Use a configuration service or parameter store (AWS SSM Parameter Store, Consul KV, Kubernetes ConfigMaps) for environment-specific values. Applications fetch config at startup. This enables configuration changes without redeployment.
5. **Track environment inventory.** Maintain a registry of all environments with their purpose, owner, creation date, and cost. Auto-tag ephemeral environments with creation time and PR number. Alert on environments older than their expected lifetime to prevent abandoned environment cost accumulation.
6. **Implement environment templates.** Create parameterized templates for common environment types: "full-stack" (all services, database, cache), "frontend-only" (frontend + API mock), "backend-only" (API + database). Developers choose the template that matches their needs, reducing provisioning time and cost.
7. **Automate environment cleanup.** Set TTLs on ephemeral environments. Run a nightly cleanup job that destroys environments past their TTL or whose associated PR/branch has been deleted. Without automated cleanup, ephemeral environments accumulate and quickly become the largest cost category.
8. **Make provisioning self-service.** Developers should be able to create environments via a CLI command, ChatOps bot, or PR label without submitting tickets. Self-service reduces bottlenecks and wait times. Gate production environment access behind approval workflows.
9. **Minimize environment provisioning time.** Target under 15 minutes for a full environment. Use pre-built AMIs or container images, database snapshots instead of migrations from scratch, and parallel resource creation. Long provisioning times discourage developers from using preview environments.
10. **Monitor environment parity.** Regularly compare staging and production configurations (instance types, software versions, feature flags). Document and justify every intentional difference. Drift detection should alert when staging diverges from production in ways that could mask deployment issues.

## Output Format
Environment provisioning pipeline with IaC modules, variable files per environment, environment templates for different use cases, data seeding automation, self-service provisioning interface, TTL-based cleanup automation, and parity monitoring between staging and production.

## Examples

### Example 1: PR Preview Environments
**Prompt:** "Set up automatic preview environments that spin up for every PR in our monorepo"
Configure a CI/CD pipeline that triggers on PR creation: provision a Kubernetes namespace per PR using Helm with PR-specific values (namespace: pr-${PR_NUMBER}, domain: pr-${PR_NUMBER}.preview.example.com). Deploy all services with reduced replicas. Seed the database from a template snapshot. Post the preview URL as a PR comment. On PR merge or close, delete the namespace and all associated resources. Set a 7-day TTL for stale PRs.

### Example 2: Production-Like Staging
**Prompt:** "Our staging environment keeps drifting from production, help us maintain parity"
Use the same Terraform modules for both staging and production with variable overrides only for instance sizes, domain names, and secret references. Implement a weekly parity check that compares: Kubernetes resource configurations, Helm chart versions, environment variables, and database schema versions. Alert on any drift that is not explicitly documented as intentional. Seed staging with anonymized production data monthly.

## Advanced Techniques
- **Namespace-per-environment in shared clusters** -- Use Kubernetes namespaces with resource quotas and network policies to run multiple environments in a shared cluster, reducing cost while maintaining isolation
- **Environment snapshots** -- Create snapshots of known-good environment state (database snapshot, infrastructure state) that can be restored in minutes rather than reprovisioned from scratch
- **Terraform workspaces for environment isolation** -- Use Terraform workspaces or directory structure to maintain separate state per environment while sharing module definitions
- **Ephemeral databases with snapshots** -- Use RDS snapshot restore or database container images with pre-seeded data to provision databases in minutes instead of running migrations from scratch

## Common Mistakes
- Manual environment setup steps not captured in code, creating snowflake environments that only the original creator can reproduce or troubleshoot
- Staging environments that drift significantly from production, providing false confidence that deployments are safe when staging cannot reproduce production-specific issues
- Ephemeral environments without automatic cleanup, accumulating costs from abandoned preview environments that nobody remembers to delete
- Provisioning full production-scale environments for development, wasting resources when a minimal environment would suffice for the developer's task
- Not seeding environments with realistic data, causing integration tests to pass against empty databases while production queries fail on real data volumes
` },
  { id: 'release-management', name: 'Release Management Process', category: 'devops', description: 'Implement structured release management with versioning, changelogs, and deployment coordination.', tags: ['release', 'versioning', 'changelog', 'deployment'], downloads: 3040, badge: '', date: '2026-02-28', content: `---
name: Release Management Process
trigger: When implementing release management or deployment coordination processes
version: 1.0.0
---

# Release Management Process

## Purpose
Implement structured release management that ensures quality, traceability, and coordination for software deployments while balancing release velocity with stability. Release management answers the questions: what is being deployed, what changed since the last release, who approved it, and how do we roll it back. Without a structured process, deployments become tribal knowledge events where only certain team members know how to release, what is in the release, and what to do if something goes wrong.

## When to Trigger
- Establishing a release process for a new project moving to production
- Improving an ad-hoc deployment process that lacks versioning, changelogs, or coordination
- Implementing release automation for continuous delivery or scheduled release trains
- Coordinating multi-service releases where deployment order and compatibility matter

## Context Gathering
Before starting, check:
- What the team's preferred release cadence is (continuous delivery on every merge, weekly releases, scheduled release trains)
- Whether the project uses conventional commits or another commit message convention for changelog generation
- How many services need coordinated releases and what their dependency relationships are
- What artifact types the release produces (Docker images, npm packages, binaries, mobile app builds)

## Core Rules

1. **Use semantic versioning.** MAJOR.MINOR.PATCH where Major indicates breaking changes, Minor indicates new backward-compatible features, and Patch indicates bug fixes. Automate version bumping based on conventional commits (fix: triggers patch, feat: triggers minor, BREAKING CHANGE: triggers major).
2. **Generate changelogs automatically.** Use conventional commits with changelog generators (standard-version, release-please, semantic-release). Group changes by type: Features, Bug Fixes, Breaking Changes, Performance Improvements. Include links to PRs and issues for traceability.
3. **Create release branches for coordination.** Branch release/1.2.0 from main. Only bug fixes are cherry-picked or merged to the release branch. QA signs off on the release branch. Tag the release commit. Merge back to main after release to ensure fixes are not lost.
4. **Coordinate multi-service releases.** When services must deploy together, document the deployment order and compatibility constraints. Use feature flags to deploy code without activating features. Activate features after all services are deployed and verified.
5. **Automate release artifacts.** CI creates tagged Docker images, npm packages, or binary builds when a git tag is pushed. Store artifacts in the registry with release metadata (version, commit SHA, build time). Make artifacts immutable -- never overwrite a released version.
6. **Implement release approval gates.** Require sign-off from QA and product for production releases. Use GitHub Environments, GitLab protected environments, or CI/CD approval steps to enforce gates. Approval provides accountability and prevents premature releases.
7. **Automate release notes for stakeholders.** Generate release notes that are understandable by non-engineers: group by user-visible impact (new features, improvements, fixes) rather than by technical commit category. Distribute automatically to stakeholders via email or Slack.
8. **Track what is deployed where.** Maintain a deployment tracker that shows which version of each service is running in each environment. This enables instant answers to "what version is in production?" and "when was this feature deployed?" during incident investigations.
9. **Implement release rollback criteria.** Define what constitutes a failed release (error rate threshold, latency degradation, customer reports) and the time window for automatic vs. manual rollback decisions. Clear criteria prevent the "should we roll back?" debate during incidents.
10. **Use release freezes for high-risk periods.** Implement deployment freezes during holidays, high-traffic events, or after business hours (if the team is not staffed for incident response). Document the freeze schedule and exception approval process.

## Output Format
Release workflow with versioning strategy, changelog generation configuration, branch strategy (trunk-based or release branches), CI/CD release pipeline with approval gates, artifact publishing, deployment coordination checklist for multi-service releases, and release rollback criteria.

## Examples

### Example 1: Continuous Delivery with semantic-release
**Prompt:** "Set up automated releases using semantic-release for our Node.js API"
Configure semantic-release to run on main branch merges. Analyze conventional commits to determine version bump. Automatically: bump version in package.json, generate CHANGELOG.md, create a GitHub release with release notes, build and push a Docker image tagged with the version, and publish to npm. No manual release steps required. Feature branches use PR-based review as the quality gate.

### Example 2: Coordinated Multi-Service Release
**Prompt:** "We need to release a feature that requires changes to the API, worker, and frontend simultaneously"
Deploy API changes first behind a feature flag (API is backward-compatible). Deploy worker changes (also feature-flag-gated). Deploy frontend changes (feature-flag-gated). After all three services are deployed and healthy, enable the feature flag. If any service deployment fails, the feature flag remains off and existing functionality is unaffected. Document the deployment order and rollback plan in a release ticket.

## Advanced Techniques
- **Release trains** -- Schedule releases on a fixed cadence (every 2 weeks) where all changes that are ready are included, and changes that are not ready wait for the next train, providing predictability without blocking continuous delivery
- **Release candidate environments** -- Deploy release candidates to a dedicated RC environment for final validation before production, using production-like traffic patterns and data
- **Automated rollback on release** -- Configure the release pipeline to automatically roll back if health checks fail within a defined window after deployment, without requiring human intervention
- **Release metrics** -- Track release frequency, lead time (commit to production), change failure rate, and time to restore, following the DORA metrics to measure delivery performance

## Common Mistakes
- Manual changelog maintenance that is always out of date because developers forget to update it and reviewers do not enforce it
- Releasing from feature branches rather than from release or main branches, bypassing integration testing and creating untraceable production deployments
- Version numbers without git tags, making it impossible to determine what code is running in production or to check out the exact code for debugging
- No deployment coordination for multi-service changes, causing incompatible versions to run simultaneously during the deployment window
- Releasing on Friday afternoons without on-call coverage for the weekend, creating risk of undetected issues affecting users for days
` },
  { id: 'artifact-management', name: 'Artifact Management', category: 'devops', description: 'Manage build artifacts with proper versioning, storage, retention, and dependency proxying.', tags: ['artifacts', 'nexus', 'artifactory', 'packages'], downloads: 2280, badge: '', date: '2026-04-12', content: `---
name: Artifact Management
trigger: When managing build artifacts, package registries, or dependency proxying
version: 1.0.0
---

# Artifact Management

## Purpose
Manage build artifacts and dependencies with proper versioning, storage, and access control to ensure reproducible builds and secure dependency management. An artifact repository manager is the central hub between build and deploy, providing caching for faster builds, availability during upstream outages, security scanning of all dependencies, and immutable versioning that guarantees every deployment uses exactly the same artifacts. Without centralized management, builds depend on external services, versions can be overwritten silently, and vulnerable dependencies go undetected.

## When to Trigger
- Setting up a centralized artifact repository for an organization's build pipeline
- Implementing dependency proxying to protect CI/CD from upstream registry outages
- Establishing immutable versioning policies to ensure reproducible builds
- Integrating vulnerability scanning and SBOM generation into the artifact lifecycle

## Context Gathering
Before starting, check:
- What package types the organization produces and consumes (Docker images, npm, Maven, PyPI, Go modules, Helm charts)
- Whether a repository manager already exists (Artifactory, Nexus, GitHub Packages) or needs to be established
- What the current build frequency is and how much storage artifact retention will require
- What compliance requirements exist for dependency auditing and SBOM generation

## Core Rules

1. **Use an artifact repository manager.** Deploy JFrog Artifactory or Sonatype Nexus for managing Docker images, npm packages, Maven artifacts, PyPI packages, and Helm charts. A repository manager proxies upstream registries for caching and availability, providing a single control point for all artifacts.
2. **Enforce immutable versions.** Once an artifact version is published, it cannot be overwritten. Attempting to publish version 1.2.3 twice must fail. This ensures reproducible builds where the same version always produces the same result. Use snapshot or pre-release versions only for development.
3. **Proxy public registries.** Route npm install, pip install, and docker pull through your artifact manager. This provides three benefits: caching (faster builds, reduced bandwidth), availability (builds survive upstream outages), and security scanning of all dependencies before they reach developers.
4. **Implement retention policies.** Keep release artifacts (tagged versions) indefinitely. Delete snapshot and development artifacts after 30 days. Delete unused cached upstream artifacts after 90 days. Monitor storage usage and cost monthly to verify policies are effective.
5. **Scan dependencies for vulnerabilities.** Integrate Snyk, Dependabot, or repository-native scanning (Artifactory Xray, Nexus IQ). Block deployment of artifacts with critical vulnerabilities. Generate SBOM (Software Bill of Materials) for each release to enable downstream vulnerability tracking.
6. **Implement promotion pipelines.** Artifacts should move through stages: dev -> staging -> production. Promote artifacts by copying (not rebuilding) between repositories or adding quality labels. Promotion ensures the exact artifact tested in staging is deployed to production.
7. **Configure virtual repositories for consumer simplicity.** Create virtual repositories that aggregate local, remote (cached upstream), and promoted repositories into a single URL. Developers configure one repository URL and get local artifacts, cached upstream dependencies, and promoted releases transparently.
8. **Secure artifact access with RBAC.** CI/CD pipelines have push access to development repositories. Only the promotion pipeline can push to release repositories. Developers have pull access only. This prevents bypassing the build pipeline and ensures all production artifacts have traceable provenance.
9. **Generate and store build metadata.** Store build information alongside artifacts: git commit SHA, build timestamp, CI job URL, test results, and SBOM. This metadata enables tracing any deployed artifact back to its exact source code and build conditions.
10. **Monitor repository health.** Track storage usage, download rates, cache hit ratios, and cleanup policy effectiveness. Alert on storage approaching capacity, failed replications, and unused repositories that accumulate cost without value.

## Output Format
Artifact repository configuration with repository structure (local, remote, virtual), retention policies, proxy configuration for upstream registries, RBAC access policies, promotion pipeline definitions, vulnerability scanning integration, SBOM generation, and monitoring setup.

## Examples

### Example 1: Artifactory for a Polyglot Organization
**Prompt:** "Set up JFrog Artifactory to manage Docker, npm, and Maven artifacts for our 20 services"
Create repository triplets (local, remote, virtual) for each package type: docker-local/docker-remote/docker, npm-local/npm-remote/npm, and maven-local/maven-remote/maven. Configure remote repositories to proxy Docker Hub, npmjs, and Maven Central. Enable Xray scanning on all local repositories. Create promotion pipelines: dev -> staging -> release. Configure retention: delete dev artifacts after 14 days, staging after 30 days, keep releases indefinitely.

### Example 2: GitHub Packages with Security Scanning
**Prompt:** "Configure GitHub Packages as our npm and Docker registry with vulnerability gating"
Publish npm packages and Docker images to GitHub Packages from CI workflows. Enable Dependabot for automated vulnerability scanning of upstream dependencies. Configure branch protection to block merges when Dependabot finds critical vulnerabilities. Generate SBOMs using syft during the build and attach to GitHub releases. Set up package version cleanup via GitHub Actions to delete untagged Docker images after 7 days.

## Advanced Techniques
- **Artifact replication** -- Replicate artifacts across multiple geographic locations for faster pulls in distributed CI/CD environments and disaster recovery of the artifact repository
- **Build info integration** -- Capture and store complete build information (dependencies resolved, environment variables, toolchain versions) alongside artifacts for full reproducibility
- **License compliance scanning** -- Scan dependencies for license compatibility (GPL, MIT, Apache) to ensure open source usage complies with organizational policies before artifacts reach production
- **Dependency firewall** -- Configure the repository manager to block known malicious packages (typosquatting, supply chain attacks) from being downloaded, acting as a security gateway for all dependencies

## Common Mistakes
- Direct dependency downloads from public registries in CI, which is unreliable (rate limits, outages), slow (no caching), and insecure (no scanning)
- Mutable versions that silently change artifact contents without a version bump, breaking reproducibility and making it impossible to diagnose "it worked yesterday" failures
- Missing cleanup policies that allow artifact storage to grow unbounded, with storage costs increasing linearly with every build until someone manually intervenes
- No promotion pipeline, where the same version string is rebuilt for each environment rather than promoting the exact tested artifact, introducing the risk that builds are not identical
- Not scanning cached upstream dependencies, allowing vulnerable versions of open source libraries to be consumed by builds without detection
` },
  { id: 'linux-administration', name: 'Linux Server Administration', category: 'devops', description: 'Administer Linux servers with proper user management, security hardening, and performance tuning.', tags: ['linux', 'sysadmin', 'security', 'performance'], downloads: 4510, badge: '', date: '2026-01-15', content: `---
name: Linux Server Administration
trigger: When administering Linux servers or hardening server security
version: 1.0.0
---

# Linux Server Administration

## Purpose
Administer Linux servers securely and efficiently with hardening practices, user management, and performance tuning for production workloads. Linux server administration is the foundation layer of infrastructure operations -- even in containerized environments, understanding host-level security, kernel tuning, and system management is essential. A poorly configured server exposes the entire stack above it to compromise, resource exhaustion, and unexplained failures.

## When to Trigger
- Provisioning new Linux servers for production workloads
- Hardening existing servers to meet security compliance requirements (CIS benchmarks, PCI DSS)
- Troubleshooting performance issues at the OS level (high load, I/O wait, network bottlenecks)
- Creating Ansible roles or Packer templates for standardized server configurations

## Context Gathering
Before starting, check:
- What Linux distribution and version the servers run (Ubuntu, RHEL, Amazon Linux) since configuration paths and package managers differ
- What workloads the servers host (web servers, databases, application runtime) since each has different tuning requirements
- What compliance standards apply (CIS benchmarks specify hundreds of configuration settings per distribution)
- Whether the servers are managed manually, through configuration management (Ansible), or are immutable (rebuilt from images)

## Core Rules

1. **Harden SSH access.** Disable root login (PermitRootLogin no). Disable password authentication and require key-based only (PasswordAuthentication no). Use fail2ban to block brute force attempts after 5 failures. Limit SSH to specific users with AllowUsers or AllowGroups. Consider changing the default port to reduce noise, though this is security through obscurity.
2. **Manage users with least privilege.** Create named user accounts per person -- no shared accounts. Use sudo for elevated privileges with specific command allowlists in /etc/sudoers.d/ rather than blanket ALL permissions. Audit sudoers configuration regularly. Lock accounts of departed team members immediately.
3. **Keep systems updated.** Enable automatic security updates (unattended-upgrades on Debian/Ubuntu, dnf-automatic on RHEL). Schedule full updates monthly after testing in staging. Subscribe to security mailing lists for your distribution. Patch critical CVEs within 48 hours.
4. **Configure host firewall rules.** Use ufw (Ubuntu) or firewalld (RHEL). Set default policy to deny incoming and allow outgoing. Open only required ports (22, 80, 443, application-specific). Log dropped packets for security analysis. Use iptables directly only for complex NAT or forwarding rules.
5. **Tune kernel parameters.** Increase file descriptor limits (fs.file-max=100000). Tune TCP settings for high-traffic servers (net.core.somaxconn=65535, net.ipv4.tcp_max_syn_backlog=65535). Set vm.swappiness=10 for database servers. Document every sysctl change with a comment explaining why.
6. **Enable and configure SELinux/AppArmor.** Never disable mandatory access control systems because they interfere with a service. Instead, create custom policies or adjust contexts. SELinux in enforcing mode and AppArmor in enforce mode provide defense-in-depth against application exploits.
7. **Implement centralized authentication.** Use LDAP, SSSD, or cloud identity (AWS SSO, Google Workspace) for server access. This eliminates the need to manage SSH keys and user accounts on individual servers. When an employee leaves, disabling their central account revokes all server access.
8. **Configure audit logging.** Enable auditd to log security-relevant events: file access changes, privilege escalation, user logins, and command execution. Ship audit logs to centralized storage. Audit logs are essential for incident investigation and compliance evidence.
9. **Set up time synchronization.** Configure chronyd or systemd-timesyncd with reliable NTP sources. Accurate time is essential for log correlation, TLS certificate validation, and Kerberos authentication. Time drift of even a few seconds can cause cryptic authentication failures.
10. **Implement disk monitoring and management.** Monitor disk usage with alerts at 80% and 90% capacity. Configure LVM for flexible volume management. Use separate partitions for /var/log and /tmp to prevent log growth or temp files from filling the root filesystem.

## Output Format
Server hardening checklist with SSH configuration, user management with sudo policies, firewall rule definitions, kernel tuning parameters with documented rationale, SELinux/AppArmor configuration, audit logging setup, and an Ansible role or Packer template that implements all configurations.

## Examples

### Example 1: CIS-Hardened Ubuntu Server
**Prompt:** "Harden an Ubuntu 22.04 server according to CIS benchmark Level 1"
Create an Ansible role that implements CIS Level 1 controls: disable unused filesystems (cramfs, freevxfs), set permissions on /etc/passwd and /etc/shadow, configure SSH (no root, key-only, Protocol 2), enable UFW with default deny, configure auditd for login and privilege events, set password policies (minlen 14, maxdays 90), disable USB storage, and enable automatic security updates.

### Example 2: High-Performance Web Server Tuning
**Prompt:** "Tune a Linux server to handle 10,000 concurrent connections for our Nginx deployment"
Set sysctl parameters: net.core.somaxconn=65535, net.ipv4.tcp_tw_reuse=1, net.ipv4.ip_local_port_range="1024 65535", fs.file-max=200000, net.core.netdev_max_backlog=65535. Set ulimits in /etc/security/limits.conf: nofile 65535 for the nginx user. Configure Nginx worker_connections to 4096 with worker_processes auto. Enable TCP BBR congestion control for improved throughput.

## Advanced Techniques
- **Immutable infrastructure** -- Build server images with Packer that include all hardening, eliminating configuration drift by replacing servers rather than patching them in place
- **eBPF-based security monitoring** -- Use Falco or Tracee with eBPF probes for runtime security monitoring that detects anomalous system calls, file access, and network activity without agent overhead
- **Kernel live patching** -- Use kpatch (RHEL) or Livepatch (Ubuntu) to apply critical kernel security patches without rebooting, maintaining uptime for servers that cannot tolerate maintenance windows
- **Cgroups v2 for resource isolation** -- Use cgroups v2 to enforce CPU, memory, and I/O limits per service, preventing a single runaway process from affecting other services on the same host

## Common Mistakes
- Running services as root when dedicated service users should be used, giving a compromised service full system access
- Disabling SELinux or AppArmor instead of configuring custom policies, removing an entire layer of security because one service had a permission issue
- Manual configuration without documentation or automation, creating snowflake servers that cannot be reproduced and where no one knows what was changed or why
- Not monitoring disk usage, leading to midnight outages when /var/log fills the root partition and services crash
- Leaving default SSH configuration that allows root login with password authentication, making the server vulnerable to brute force attacks from the moment it is online
` },
  { id: 'systemd-services', name: 'Systemd Service Management', category: 'devops', description: 'Create and manage systemd service units with proper dependencies, restart policies, and resource limits.', tags: ['systemd', 'linux', 'services', 'init-system'], downloads: 3180, badge: '', date: '2026-03-08', content: `---
name: Systemd Service Management
trigger: When creating or managing systemd service units
version: 1.0.0
---

# Systemd Service Management

## Purpose
Create reliable systemd service units for applications with proper startup ordering, restart policies, and resource limits. Systemd is the standard init system on modern Linux, responsible for managing the lifecycle of every long-running process. Properly configured service units ensure automatic startup on boot, automatic restart on crash, resource isolation from other services, and security hardening through filesystem and capability restrictions. Poorly configured units cause mysterious startup failures, resource exhaustion, and security vulnerabilities.

## When to Trigger
- Deploying a new application as a long-running service on Linux servers
- Converting manually started processes (screen, nohup, tmux) into properly managed services
- Debugging service startup failures, restart loops, or resource exhaustion issues
- Hardening services with systemd's built-in security features (sandboxing, capability restrictions)

## Context Gathering
Before starting, check:
- How the application process behaves at startup (stays in foreground, forks to background, sends sd_notify)
- What the application's dependencies are (network, database, other services) for startup ordering
- What resource limits are appropriate (file descriptors, memory ceiling, CPU quota)
- Whether the application needs write access to specific directories or can run with a read-only filesystem

## Core Rules

1. **Define service type correctly.** Type=simple for services that stay in the foreground (most modern apps including Node.js, Go, Python). Type=forking for traditional daemons that fork a child and exit the parent. Type=notify for services that use sd_notify to signal readiness. Type=oneshot for scripts that run to completion. Wrong type selection causes systemd to think the service has failed.
2. **Configure restart policies.** Set Restart=on-failure for most services, which restarts only on non-zero exit codes. Set RestartSec=5 to avoid rapid restart loops that waste resources. Configure StartLimitBurst=5 and StartLimitIntervalSec=300 to stop restarting after 5 failures in 5 minutes, indicating a persistent problem.
3. **Set resource limits.** LimitNOFILE=65535 for servers handling many connections. MemoryMax= to cap memory usage (prevents OOM killing other services). CPUQuota= for CPU limits. These protect the system and other services from a single runaway process consuming all resources.
4. **Define dependencies and ordering.** Use After=network-online.target postgresql.service to ensure network and database are ready before startup. Wants= for soft dependencies (start if available but continue without). Requires= for hard dependencies (fail if the dependency is not running).
5. **Run as dedicated users.** Set User=myapp and Group=myapp. Use DynamicUser=yes for fully sandboxed services that do not need persistent state. Set ProtectSystem=strict, ProtectHome=yes, and ReadWritePaths=/var/lib/myapp to restrict filesystem access to only what the service needs.
6. **Configure environment properly.** Use EnvironmentFile=/etc/myapp/env for configuration that should not be in the unit file. Use Environment= for simple non-secret values. Never put secrets in the unit file since it is world-readable. Load secrets from files referenced at runtime.
7. **Set working directory and state paths.** Configure WorkingDirectory=/opt/myapp for the application root. Use StateDirectory=myapp, LogsDirectory=myapp, and CacheDirectory=myapp for systemd-managed directories that are automatically created with correct ownership.
8. **Implement readiness notification.** For Type=notify services, configure the application to send sd_notify(READY=1) when initialization is complete. This ensures systemd does not report the service as started until it is actually ready to serve requests, which is critical for dependency ordering.
9. **Enable security hardening directives.** Use NoNewPrivileges=yes, PrivateTmp=yes, ProtectKernelTunables=yes, ProtectControlGroups=yes, RestrictSUIDSGID=yes, and CapabilityBoundingSet= to restrict the service's capabilities. Each directive reduces the attack surface if the service is compromised.
10. **Add useful ExecStartPre and ExecStartPost commands.** Use ExecStartPre for pre-flight checks (config validation, dependency verification). Use ExecStartPost for post-startup actions (register with service discovery, notify monitoring). These ensure the service starts in a known-good state.

## Output Format
Systemd unit file (.service) with correct Type, User/Group, dependency ordering (After/Wants/Requires), restart policy with rate limiting, resource limits, environment configuration, security hardening directives, and pre/post start commands. Include an install section for boot enablement.

## Examples

### Example 1: Node.js API Service
**Prompt:** "Create a systemd unit for our Node.js Express API that runs on port 3000"
Define a unit with Type=simple, User=nodeapp, WorkingDirectory=/opt/api, ExecStart=/usr/bin/node server.js, EnvironmentFile=/etc/api/env. Restart=on-failure with RestartSec=5. LimitNOFILE=65535, MemoryMax=512M. After=network-online.target postgresql.service. Security: ProtectSystem=strict, ReadWritePaths=/var/lib/api/uploads, PrivateTmp=yes, NoNewPrivileges=yes. Enable with WantedBy=multi-user.target.

### Example 2: Background Worker with Queue Processing
**Prompt:** "Set up a systemd service for our Python Celery worker that processes background jobs"
Define a unit with Type=simple, User=celery, ExecStart=/opt/venv/bin/celery -A tasks worker --loglevel=info, After=rabbitmq-server.service. Restart=always (workers should always be running) with RestartSec=10. MemoryMax=1G, CPUQuota=200% (allow 2 cores). Use ExecStartPre=/opt/venv/bin/celery -A tasks inspect ping to verify broker connectivity. Set KillSignal=SIGTERM and TimeoutStopSec=60 to allow graceful task completion on shutdown.

## Advanced Techniques
- **Socket activation** -- Use Type=socket to start the service only when a connection arrives on the socket, enabling zero-resource consumption when the service is idle and instant startup on first request
- **Systemd timers as cron replacement** -- Use .timer units instead of cron for scheduled tasks, providing better logging, dependency management, and monitoring through systemctl list-timers
- **Template units** -- Use unit templates (myapp@.service) with %i instance substitution to manage multiple instances of the same service (one per port, per queue, per tenant) from a single unit definition
- **Journald structured logging** -- Configure the application to emit structured log fields via sd_journal_send, enabling advanced filtering with journalctl FIELD=value instead of grep

## Common Mistakes
- Running services as root without ProtectSystem restrictions, giving a compromised service unrestricted access to the entire filesystem
- Using Type=simple for processes that fork to background, causing systemd to consider the fork as the main process exiting and incorrectly marking the service as failed
- Missing restart policies, which means a service that crashes at 3 AM stays down until someone manually restarts it during business hours
- Putting secrets in the unit file (Environment=DB_PASSWORD=secret) which is readable by all users via systemctl show
- Not setting TimeoutStopSec appropriately, causing systemd to SIGKILL the service before it finishes draining in-flight requests during shutdown
` },
  { id: 'log-rotation', name: 'Log Rotation Configuration', category: 'devops', description: 'Configure log rotation to manage disk space with proper compression, retention, and archival strategies.', tags: ['log-rotation', 'logrotate', 'disk-management', 'linux'], downloads: 2130, badge: '', date: '2026-04-15', content: `---
name: Log Rotation Configuration
trigger: When configuring log rotation or managing log file disk usage
version: 1.0.0
---

# Log Rotation Configuration

## Purpose
Configure log rotation to prevent disk exhaustion from log file growth while maintaining enough local log history for debugging and compliance. Log files grow continuously and will fill any disk given enough time. A single misconfigured service logging at debug level can fill a 50GB partition in hours. Proper rotation schedules, compression, and retention prevent disk-full incidents that crash services at 3 AM, while ensuring recent logs are available for incident investigation without waiting for centralized log aggregation queries.

## When to Trigger
- Setting up log management for a new application or server
- Troubleshooting disk space issues caused by growing log files
- Establishing log retention policies for compliance requirements
- Optimizing local log storage after implementing centralized log aggregation

## Context Gathering
Before starting, check:
- What applications are writing logs and to which file paths (custom apps, Nginx, PostgreSQL, systemd journal)
- How the applications handle log files (keep them open, reopen on signal, write through syslog)
- Whether logs are shipped to centralized aggregation (ELK, Loki) and how quickly they are indexed
- What compliance requirements exist for local log retention (some regulations require logs to be available on the originating server)

## Core Rules

1. **Rotate by size and time.** Use maxsize 100M to ensure no single log file grows too large between rotations. Use daily or weekly rotation by time for predictable management. Apply both criteria: rotate daily OR when the file exceeds 100MB, whichever comes first. This handles both normal and spike logging patterns.
2. **Compress rotated logs.** Enable compress and delaycompress (compress on the second rotation, keeping the most recent rotated file uncompressed for easy reading). Use gzip by default or zstd for better compression ratios. Compression saves 80-90% of storage space for text logs.
3. **Set retention based on compliance needs.** Use rotate 14 to keep 14 rotated files. Match retention to your log aggregation pipeline: if logs are shipped to ELK within hours, local retention can be short (7 days). Compliance requirements (PCI DSS, HIPAA) may mandate 90 days or longer.
4. **Handle log signals correctly.** Use copytruncate for applications that hold log files open (most applications, including Java and Node.js). Use postrotate with kill -USR1 for services that support graceful log reopening (Nginx, Apache, HAProxy). The postrotate directive ensures the service writes to the new file after rotation.
5. **Monitor log disk usage.** Alert when /var/log exceeds 80% capacity. Investigate applications that log excessively -- misconfigured debug logging in production is a common culprit. Automated monitoring catches disk growth trends before they become emergencies.
6. **Separate log partitions.** Mount /var/log on a dedicated partition or volume. This prevents log growth from filling the root filesystem, which would crash all services. A full /var/log partition only affects logging, not service availability.
7. **Configure logrotate for custom application logs.** Create per-application logrotate configurations in /etc/logrotate.d/ with application-specific rotation schedules, owners, and permissions. Use create directive to specify mode, owner, and group for new log files.
8. **Handle multi-line log entries.** For applications that write multi-line log entries (stack traces, JSON blobs), verify that rotation does not split entries across files. Use copytruncate or ensure the application handles SIGHUP gracefully to avoid corrupted log entries at rotation boundaries.
9. **Test logrotate configuration.** Run logrotate -d /etc/logrotate.d/myapp for dry-run testing before deploying new configurations. Verify that rotation works correctly with logrotate -f /etc/logrotate.d/myapp to force immediate rotation. Test in staging before production.
10. **Document and version logrotate configurations.** Manage logrotate configurations through Ansible or configuration management. Version changes and review them like code. Undocumented logrotate changes can silently break log aggregation pipelines or violate retention requirements.

## Output Format
Logrotate configuration files in /etc/logrotate.d/ with rotation schedule (daily/weekly + maxsize), compression settings (compress, delaycompress, compresscmd), retention policy (rotate count), post-rotation commands (postrotate/endscript), file creation permissions, and monitoring alerts for disk usage thresholds.

## Examples

### Example 1: Application Log Rotation
**Prompt:** "Configure log rotation for our Node.js API that writes to /var/log/api/app.log"
Create /etc/logrotate.d/api-app with: path /var/log/api/app.log, daily rotation, maxsize 100M, rotate 14 (2 weeks retention), compress with delaycompress, copytruncate (Node.js holds files open), create 0644 nodeapp nodeapp for new file permissions, notifempty to skip rotation of empty files. Add a monitoring alert for /var/log/api exceeding 5GB.

### Example 2: Nginx Access and Error Logs
**Prompt:** "Set up log rotation for Nginx with separate handling for access and error logs"
Create /etc/logrotate.d/nginx with: /var/log/nginx/access.log (daily, rotate 30, compress) and /var/log/nginx/error.log (daily, rotate 90, compress -- longer retention for error investigation). Use postrotate to send kill -USR1 to the Nginx master process for graceful log file reopening. Set maxsize 200M for access logs which can grow rapidly under high traffic. Add sharedscripts so the USR1 signal is sent only once regardless of how many log files are rotated.

## Advanced Techniques
- **Systemd journal with rotation** -- Configure journald storage limits (SystemMaxUse=500M, MaxRetentionSec=2weeks) for services that log to the journal instead of files, providing structured log rotation without logrotate
- **Log shipping before rotation** -- Configure logrotate prerotate scripts to verify that the log aggregation pipeline has consumed the file contents before rotating, preventing data loss when the pipeline is behind
- **Zstd compression** -- Use compresscmd /usr/bin/zstd and compressoptions -19 for 2-3x better compression than gzip, significantly reducing storage for high-volume log files
- **Remote archival** -- Add a lastaction script that copies compressed rotated logs to S3 or GCS for long-term archival before local retention expires

## Common Mistakes
- Missing log rotation entirely, which guarantees disk exhaustion and service crashes at the worst possible time (3 AM on a holiday)
- Rotating without compression, wasting 80-90% of storage space that compression would reclaim for free
- Using copytruncate on very high-write logs, where the small window between copy and truncate can lose log lines (use SIGHUP-based rotation for these services)
- Not monitoring disk usage after configuring rotation, so a new application or debug logging change fills the disk before the next scheduled rotation
- Setting retention too short without verifying that centralized logging has indexed the data, causing log loss when the aggregation pipeline falls behind
` },
];
