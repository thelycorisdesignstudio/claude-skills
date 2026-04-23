export const DEVOPS_SKILLS = [
  { id: 'docker-multistage', name: 'Docker Multi-Stage Builds', category: 'devops', description: 'Create optimized Docker images with multi-stage builds for smaller, more secure production containers.', tags: ['docker', 'containers', 'multi-stage', 'optimization'], downloads: 6420, badge: 'popular', date: '2026-01-10', content: `---
name: Docker Multi-Stage Builds
trigger: When creating Dockerfiles or optimizing container image sizes
version: 1.0.0
---

# Docker Multi-Stage Builds

## Purpose
Create optimized Docker images using multi-stage builds that separate build dependencies from runtime. Produce small, secure production images without build tools, source code, or dev dependencies.

## Core Rules

1. **Separate build and runtime stages.** Stage 1 (builder): install build tools, compile, run tests. Stage 2 (runtime): copy only artifacts from builder. Use FROM node:20-alpine AS builder, then FROM node:20-alpine with COPY --from=builder.
2. **Order layers for cache efficiency.** Copy dependency files first (package.json, go.mod), install dependencies, then copy source code. Source changes do not invalidate the dependency cache layer.
3. **Use distroless or Alpine for runtime.** gcr.io/distroless/nodejs20 has no shell (reduces attack surface). Alpine is 5MB vs 100MB+ for Debian. Choose distroless for security, Alpine for debuggability.
4. **Pin versions explicitly.** FROM node:20.11.1-alpine3.19, not FROM node:latest. Pin package manager versions. Use --platform=linux/amd64 for consistent builds. Lock file (package-lock.json) must be copied and used.
5. **Run as non-root user.** Add USER node or RUN adduser and USER in the runtime stage. Never run production containers as root. Set filesystem permissions appropriately.

## Output Format
Multi-stage Dockerfile with build and runtime stages, layer optimization, non-root user, and health check.

## Things to Avoid
- Copying node_modules or build tools into the runtime stage
- Using latest tags (non-reproducible builds)
- Running containers as root in production
` },
  { id: 'docker-compose-dev', name: 'Docker Compose Development', category: 'devops', description: 'Configure Docker Compose for local development with hot reload, service dependencies, and development databases.', tags: ['docker-compose', 'local-dev', 'containers', 'development'], downloads: 5870, badge: 'popular', date: '2026-01-18', content: `---
name: Docker Compose Development
trigger: When setting up Docker Compose for local development environments
version: 1.0.0
---

# Docker Compose Development

## Purpose
Configure Docker Compose for productive local development with hot reload, proper service dependencies, and development databases. Create environments that mirror production topology.

## Core Rules

1. **Use volumes for hot reload.** Mount source code as a volume: volumes: ['./src:/app/src']. Use nodemon, air (Go), or framework dev servers for auto-reload. Add a volume for node_modules to avoid overwriting container installs.
2. **Define service dependencies correctly.** Use depends_on with condition: service_healthy. Define healthcheck in dependent services (Postgres: pg_isready, Redis: redis-cli ping). This ensures services start in correct order.
3. **Use profiles for optional services.** profiles: ['debug'] for profiling tools, ['test'] for test databases. Run docker compose --profile debug up to include them. Keeps default startup fast.
4. **Override for environments.** Base compose.yml for shared config. compose.override.yml (auto-loaded) for dev settings. compose.prod.yml for production. Use docker compose -f compose.yml -f compose.prod.yml up.
5. **Manage data persistence.** Named volumes for databases to survive container restarts. Add volume for pgdata, mongodata. Provide seed scripts in /docker-entrypoint-initdb.d/. Document how to reset data.

## Output Format
Docker Compose configuration with services, volumes, healthchecks, networks, and environment-specific overrides.

## Things to Avoid
- Rebuilding images on every source change (use volume mounts for development)
- Missing healthchecks causing race conditions on startup
- Hardcoded credentials in compose files (use .env file with .env.example template)
` },
  { id: 'k8s-deployments', name: 'Kubernetes Deployment Patterns', category: 'devops', description: 'Design Kubernetes deployments with proper resource management, rolling updates, and pod configuration.', tags: ['kubernetes', 'k8s', 'deployments', 'pods'], downloads: 5340, badge: '', date: '2026-01-25', content: `---
name: Kubernetes Deployment Patterns
trigger: When creating Kubernetes deployments or managing pod lifecycles
version: 1.0.0
---

# Kubernetes Deployment Patterns

## Purpose
Design Kubernetes deployments that are reliable, efficient, and maintainable. Configure resource limits, health probes, and update strategies for production workloads.

## Core Rules

1. **Set resource requests and limits.** Requests guarantee minimum CPU/memory. Limits cap maximum usage. Set requests based on typical usage, limits at 2-3x requests. Missing limits allows one pod to starve others.
2. **Configure all three probes.** startupProbe: for slow-starting apps (checks during init, prevents premature restarts). livenessProbe: is the process healthy? (restart on failure). readinessProbe: can it serve traffic? (remove from service on failure).
3. **Use rolling update strategy.** maxUnavailable: 0 ensures no downtime. maxSurge: 1 adds one new pod before removing old. Set minReadySeconds to avoid fast rollouts of broken versions. Use progressDeadlineSeconds.
4. **Configure pod disruption budgets.** PDB ensures minimum available pods during voluntary disruptions (node drains, upgrades). minAvailable: 1 or maxUnavailable: 1 for a 3-replica deployment.
5. **Use labels and annotations consistently.** Standard labels: app.kubernetes.io/name, version, component, part-of, managed-by. Annotations for non-identifying metadata. Use label selectors for service routing and monitoring.

## Output Format
Kubernetes Deployment manifest with resource limits, probes, update strategy, PDB, and service definition.

## Things to Avoid
- Deploying without resource limits (noisy neighbor problems, OOM kills)
- Using liveness probes that check external dependencies (cascading restarts)
- Single-replica deployments for production services
` },
  { id: 'helm-charts', name: 'Helm Chart Development', category: 'devops', description: 'Create reusable Helm charts with proper templating, values management, and dependency handling.', tags: ['helm', 'kubernetes', 'charts', 'templating'], downloads: 4120, badge: '', date: '2026-02-05', content: `---
name: Helm Chart Development
trigger: When creating or managing Helm charts for Kubernetes deployments
version: 1.0.0
---

# Helm Chart Development

## Purpose
Create reusable, configurable Helm charts that package Kubernetes manifests with proper templating, default values, and documentation. Enable consistent deployments across environments.

## Core Rules

1. **Structure charts conventionally.** Chart.yaml for metadata, values.yaml for defaults, templates/ for manifests, charts/ for dependencies. Use _helpers.tpl for reusable template snippets (labels, names, selectors).
2. **Make everything configurable via values.yaml.** Image tag, replica count, resource limits, environment variables, feature flags. Use sensible defaults that work for development. Document every value with comments.
3. **Use template functions for DRY manifests.** Define common labels, selectors, and names in _helpers.tpl. Use include and template to reuse. Leverage Sprig functions for string manipulation, conditionals, and defaults.
4. **Test charts before deploying.** helm template to render locally. helm lint for validation. Use helm unittest plugin for automated testing of rendered output. Test with different value combinations.
5. **Manage chart dependencies.** Declare sub-charts (PostgreSQL, Redis) in Chart.yaml dependencies. Use condition: to make them optional. Override sub-chart values under their alias key in values.yaml.

## Output Format
Helm chart with Chart.yaml, values.yaml with documentation, template files with helpers, and test files.

## Things to Avoid
- Hardcoded values in templates (everything should come from values.yaml)
- Complex logic in templates (keep templates declarative, move logic to helpers)
- Publishing charts without version bumps (use semantic versioning)
` },
  { id: 'k8s-operators', name: 'Kubernetes Operator Development', category: 'devops', description: 'Build Kubernetes operators with custom resources for automated application lifecycle management.', tags: ['kubernetes', 'operators', 'crd', 'controller'], downloads: 2340, badge: '', date: '2026-03-20', content: `---
name: Kubernetes Operator Development
trigger: When building Kubernetes operators or custom controllers
version: 1.0.0
---

# Kubernetes Operator Development

## Purpose
Build Kubernetes operators that automate complex application lifecycle management. Extend Kubernetes with custom resources and controllers that encode operational knowledge.

## Core Rules

1. **Use a framework.** Operator SDK (Go, Ansible, Helm), Kubebuilder (Go), or kopf (Python). These provide scaffolding, code generation, and runtime utilities. Do not build controllers from scratch.
2. **Design CRDs carefully.** Custom Resource Definitions are your API. Use spec for desired state, status for observed state. Version CRDs (v1alpha1, v1beta1, v1). Add validation with OpenAPI schema.
3. **Implement the reconciliation loop.** Controller watches resources and reconciles actual state with desired state. Make reconciliation idempotent — running twice should have no extra effect. Return requeue with delay for in-progress operations.
4. **Handle finalizers for cleanup.** Add a finalizer when creating child resources. On deletion, clean up external resources (cloud services, DNS records), then remove the finalizer. Without finalizers, external resources leak.
5. **Use owner references for garbage collection.** Set ownerReferences on child resources so Kubernetes automatically deletes them when the parent CR is deleted. This prevents orphaned resources.

## Output Format
Operator with CRD definition, controller reconciliation loop, finalizer handling, RBAC configuration, and deployment manifests.

## Things to Avoid
- Reconciliation loops that make external calls without rate limiting
- Missing RBAC permissions (operator fails silently without access)
- Not handling concurrent reconciliation of the same resource
` },
  { id: 'github-actions-ci', name: 'GitHub Actions CI/CD', category: 'devops', description: 'Build efficient CI/CD pipelines with GitHub Actions using caching, matrix builds, and reusable workflows.', tags: ['github-actions', 'ci-cd', 'automation', 'workflows'], downloads: 7810, badge: 'popular', date: '2026-01-05', content: `---
name: GitHub Actions CI/CD
trigger: When creating or optimizing GitHub Actions workflows
version: 1.0.0
---

# GitHub Actions CI/CD

## Purpose
Build efficient, reliable CI/CD pipelines with GitHub Actions. Use caching, parallel jobs, and reusable workflows to minimize build times while maintaining thorough testing.

## Core Rules

1. **Cache dependencies aggressively.** Use actions/cache or setup-* actions with built-in caching. Cache node_modules (hash of package-lock.json), pip packages, Go modules. Saves 30-60 seconds per run.
2. **Use matrix strategies for cross-platform/version testing.** Matrix strategy with os: [ubuntu, macos], node-version: [18, 20]. Use fail-fast: false to see all failures. Limit matrix to what you actually support.
3. **Create reusable workflows.** Extract common CI steps into reusable workflows (workflow_call trigger). Share across repositories. Accept inputs for customization. Store in a .github repository for org-wide sharing.
4. **Separate CI and CD jobs.** CI (test, lint, build) on every PR. CD (deploy) only on main merge with environment protection rules. Use needs: for job dependencies. Use concurrency groups to prevent parallel deploys.
5. **Secure secrets and permissions.** Use environment secrets for deployment credentials. Set minimum permissions with permissions: key. Use OIDC for cloud provider auth (no long-lived secrets). Never echo secrets in logs.

## Output Format
GitHub Actions workflow YAML with jobs, caching, matrix strategy, environment protection, and deployment steps.

## Things to Avoid
- Running the entire pipeline on every commit (use path filters to skip irrelevant changes)
- Storing secrets in workflow files (use GitHub Secrets and environment protection)
- Long-running workflows without timeout-minutes set
` },
  { id: 'gitlab-ci', name: 'GitLab CI Pipeline Design', category: 'devops', description: 'Design GitLab CI/CD pipelines with proper stages, caching, and environment-specific deployment flows.', tags: ['gitlab-ci', 'ci-cd', 'pipelines', 'devops'], downloads: 3960, badge: '', date: '2026-02-12', content: `---
name: GitLab CI Pipeline Design
trigger: When creating or optimizing GitLab CI/CD pipelines
version: 1.0.0
---

# GitLab CI Pipeline Design

## Purpose
Design efficient GitLab CI/CD pipelines with proper stage organization, caching, artifacts, and environment management. Leverage GitLab-specific features for comprehensive DevOps workflows.

## Core Rules

1. **Structure stages logically.** stages: [build, test, security, deploy-staging, deploy-production]. Jobs in the same stage run in parallel. Use needs: for DAG-based pipelines that bypass stage ordering when dependencies allow.
2. **Cache and artifact properly.** Cache for dependencies (node_modules, .pip) — shared across pipeline runs. Artifacts for build outputs (dist/, binaries) — passed between jobs in the same pipeline. Set cache policy (pull-push, pull).
3. **Use rules: instead of only/except.** rules: provides if/when/changes conditions. Example: deploy only when branch is main AND changes are in src/. Use workflow:rules to control entire pipeline execution.
4. **Leverage GitLab environments.** Define environment: name and url for deployment jobs. Use environment stops for cleanup. Protected environments require approval. Track deployments in GitLab's environment dashboard.
5. **Include templates for reuse.** Use include: with template files for shared CI logic. GitLab provides built-in templates (SAST, dependency scanning, container scanning). Create project-level .gitlab-ci includes for consistency.

## Output Format
.gitlab-ci.yml with stage definitions, job configurations, caching, rules, and environment deployments.

## Things to Avoid
- Jobs without proper rules (running unnecessarily on every pipeline)
- Large artifacts without expiry (consumes storage quickly)
- Manual deployment jobs without environment protection
` },
  { id: 'jenkins-pipelines', name: 'Jenkins Pipeline Design', category: 'devops', description: 'Build Jenkins pipelines with declarative syntax, shared libraries, and proper agent management.', tags: ['jenkins', 'ci-cd', 'pipelines', 'groovy'], downloads: 3540, badge: '', date: '2026-02-20', content: `---
name: Jenkins Pipeline Design
trigger: When creating or maintaining Jenkins pipelines
version: 1.0.0
---

# Jenkins Pipeline Design

## Purpose
Build maintainable Jenkins pipelines using declarative syntax, shared libraries, and proper credential management. Leverage Jenkins ecosystem for complex CI/CD requirements.

## Core Rules

1. **Use declarative pipeline syntax.** pipeline { agent, stages, post } structure is more maintainable than scripted. Use script {} blocks only when declarative cannot express the logic. Keep Jenkinsfile in the repository root.
2. **Create shared libraries.** Extract common pipeline logic into a shared library (vars/ for pipeline steps, src/ for Groovy classes). Load with @Library('my-lib') _. Version the library and test it.
3. **Manage agents properly.** Use Docker agents for reproducible builds: agent { docker { image 'node:20' } }. Label agents for specific workloads (gpu, large-memory). Use Kubernetes plugin for dynamic agent provisioning.
4. **Handle credentials securely.** Use Jenkins Credentials store. Access with withCredentials() binding. Never print credentials in console output. Use credential IDs, not values, in pipeline code.
5. **Implement proper post-build actions.** post { always { cleanWs() }, success { notify() }, failure { alert() } }. Archive artifacts, publish test reports (junit), and clean workspace regardless of outcome.

## Output Format
Declarative Jenkinsfile with stages, parallel steps, credential handling, Docker agents, and post-build actions.

## Things to Avoid
- Scripted pipeline when declarative suffices (harder to maintain)
- Hardcoded credentials in Jenkinsfile (security violation)
- Long-running builds without timeout (blocks agents indefinitely)
` },
  { id: 'terraform-modules', name: 'Terraform Module Design', category: 'devops', description: 'Create reusable Terraform modules with proper input/output design, state management, and versioning.', tags: ['terraform', 'iac', 'modules', 'cloud'], downloads: 5680, badge: 'popular', date: '2026-01-12', content: `---
name: Terraform Module Design
trigger: When creating Terraform modules or infrastructure as code
version: 1.0.0
---

# Terraform Module Design

## Purpose
Create reusable, composable Terraform modules that encapsulate infrastructure patterns. Design clean interfaces with proper variable definitions, outputs, and documentation.

## Core Rules

1. **Follow standard module structure.** main.tf for resources, variables.tf for inputs, outputs.tf for outputs, versions.tf for provider constraints. Use locals.tf for computed values. README.md with usage examples.
2. **Design narrow, composable modules.** One module per infrastructure concern (VPC, ECS cluster, RDS instance). Compose modules in root configurations. Avoid mega-modules that create 50+ resources.
3. **Validate inputs thoroughly.** Use variable validation blocks: validation { condition = length(var.name) > 0, error_message = "Name cannot be empty" }. Set type constraints. Provide sensible defaults where appropriate.
4. **Output everything consumers need.** Output IDs, ARNs, endpoints, and connection strings. Consumers should never need to use data sources to look up resources your module created.
5. **Version modules with semantic versioning.** Use git tags (v1.0.0) for module versions. Source modules with version constraints: source = "git::https://..." version = "~> 1.0". Breaking changes increment major version.

## Output Format
Terraform module with variables, resources, outputs, validation, and usage examples.

## Things to Avoid
- Hardcoded values that should be variables (region, account ID, environment)
- Modules without outputs (consumers cannot reference created resources)
- Provider configuration inside modules (providers should be passed by callers)
` },
  { id: 'terraform-state', name: 'Terraform State Management', category: 'devops', description: 'Manage Terraform state safely with remote backends, state locking, and workspace strategies.', tags: ['terraform', 'state', 'backend', 's3'], downloads: 4280, badge: '', date: '2026-02-01', content: `---
name: Terraform State Management
trigger: When configuring Terraform state backends or managing state files
version: 1.0.0
---

# Terraform State Management

## Purpose
Manage Terraform state files safely to prevent corruption, conflicts, and security issues. Configure remote backends with locking for team collaboration.

## Core Rules

1. **Always use remote state backends.** S3 + DynamoDB (AWS), GCS (GCP), or Terraform Cloud. Never commit state files to git. Remote state enables collaboration, locking, and encryption.
2. **Enable state locking.** DynamoDB table for S3 backend. Prevents concurrent terraform apply from corrupting state. Lock is acquired automatically and released on completion or error.
3. **Encrypt state at rest and in transit.** State contains sensitive data (passwords, keys, IPs). Enable SSE on S3 bucket. Use HTTPS for state access. Consider Terraform Cloud for built-in encryption and access control.
4. **Split state by blast radius.** Separate state files for networking, compute, databases, and monitoring. A bad apply to compute should not affect networking. Use terraform_remote_state data source to reference across states.
5. **Use workspaces or directory structure for environments.** Directory structure (envs/prod, envs/staging) with separate state files is most explicit. Workspaces work but can be confusing. Terragrunt for DRY multi-environment configs.

## Output Format
Terraform backend configuration, state locking setup, environment separation strategy, and state import/migration procedures.

## Things to Avoid
- Local state files in team environments (conflicts, no locking)
- Single state file for all infrastructure (blast radius is entire infrastructure)
- Manually editing state files (use terraform state mv/rm commands instead)
` },
  { id: 'ansible-playbooks', name: 'Ansible Playbook Design', category: 'devops', description: 'Write idempotent Ansible playbooks with proper role structure, variable management, and testing.', tags: ['ansible', 'configuration-management', 'automation', 'playbooks'], downloads: 3670, badge: '', date: '2026-02-15', content: `---
name: Ansible Playbook Design
trigger: When writing Ansible playbooks or roles for configuration management
version: 1.0.0
---

# Ansible Playbook Design

## Purpose
Write idempotent Ansible playbooks that configure infrastructure reliably and repeatably. Structure roles properly and test automation before applying to production.

## Core Rules

1. **Use roles for reusability.** Structure: roles/webserver/{tasks,handlers,templates,defaults,vars,meta}/main.yml. Roles are reusable across playbooks. Use ansible-galaxy init for scaffolding. Publish shared roles to Galaxy or internal repository.
2. **Ensure idempotency in every task.** Running a playbook twice should produce no changes on the second run. Use modules (apt, copy, template) instead of shell/command. When shell is necessary, use creates: or changed_when: to report state correctly.
3. **Manage variables with proper precedence.** defaults/main.yml for overridable defaults. vars/main.yml for role internals. group_vars/ and host_vars/ for inventory-specific values. Understand the 22-level variable precedence.
4. **Use handlers for service restarts.** notify: restart nginx in tasks. Handler runs once at end of play, regardless of how many tasks trigger it. Use listen for grouping related handlers.
5. **Test with Molecule.** Use Molecule for role testing with Docker or Vagrant. Write verify.yml to assert desired state. Test multiple scenarios (default, with_ssl, clustered). Run in CI on every change.

## Output Format
Ansible playbook with role structure, variable files, templates, handlers, and Molecule test scenarios.

## Things to Avoid
- Using shell/command when a module exists (not idempotent, no change detection)
- Storing secrets in plain text (use ansible-vault encrypt)
- Playbooks without tags (cannot run subsets of tasks)
` },
  { id: 'pulumi-iac', name: 'Pulumi Infrastructure as Code', category: 'devops', description: 'Define cloud infrastructure with Pulumi using real programming languages for type-safe, testable IaC.', tags: ['pulumi', 'iac', 'typescript', 'cloud'], downloads: 2680, badge: 'new', date: '2026-04-05', content: `---
name: Pulumi Infrastructure as Code
trigger: When using Pulumi for infrastructure as code
version: 1.0.0
---

# Pulumi Infrastructure as Code

## Purpose
Define cloud infrastructure with Pulumi using real programming languages (TypeScript, Python, Go) for type-safe, testable, and composable infrastructure definitions. Leverage language features that HCL cannot provide.

## Core Rules

1. **Use ComponentResource for reusable abstractions.** Create classes extending ComponentResource that encapsulate related resources (VPC with subnets, security groups, NAT gateway). This is Pulumi's equivalent of Terraform modules but with full OOP.
2. **Leverage type safety.** TypeScript types catch misconfiguration at compile time. Use enums for instance sizes, regions. IDE autocomplete shows all valid properties. This eliminates many runtime errors that HCL misses.
3. **Use stack references for cross-stack dependencies.** Separate stacks by lifecycle (networking, compute, database). Use StackReference to read outputs from other stacks. This provides blast radius isolation.
4. **Write unit tests for infrastructure.** Mock cloud APIs with Pulumi's mocking framework. Test that resources are created with correct properties, tags are applied, and security groups have expected rules.
5. **Configure state backend securely.** Use Pulumi Cloud (managed), S3, or Azure Blob for state. Enable encryption with a passphrase or KMS key. State contains sensitive values just like Terraform.

## Output Format
Pulumi program with ComponentResource classes, stack configuration, outputs, and unit tests.

## Things to Avoid
- Imperative patterns in resource definitions (Pulumi is declarative despite using imperative languages)
- Large single stacks without component abstractions (hard to maintain)
- Forgetting that pulumi up changes real infrastructure (always preview first)
` },
  { id: 'cloudformation-stacks', name: 'CloudFormation Stack Design', category: 'devops', description: 'Design AWS CloudFormation stacks with proper nesting, parameters, and cross-stack references.', tags: ['cloudformation', 'aws', 'iac', 'stacks'], downloads: 3190, badge: '', date: '2026-02-28', content: `---
name: CloudFormation Stack Design
trigger: When creating AWS CloudFormation templates or managing stacks
version: 1.0.0
---

# CloudFormation Stack Design

## Purpose
Design AWS CloudFormation templates that are maintainable, reusable, and safe to deploy. Use nested stacks, proper parameterization, and change sets for reliable infrastructure management.

## Core Rules

1. **Use nested stacks for modularity.** Break large templates into nested stacks by concern (vpc.yaml, database.yaml, compute.yaml). Parent stack passes parameters to children. Keep individual templates under 200 resources.
2. **Parameterize with constraints.** Use AllowedValues, AllowedPattern, MinLength, MaxLength, and Default on parameters. Use AWS::SSM::Parameter::Value for dynamic lookups. Document every parameter with Description.
3. **Always use change sets.** Never apply directly. Create a change set, review changes, then execute. Prevents accidental resource deletion. Use aws cloudformation deploy which creates change sets automatically.
4. **Handle updates safely.** Understand UpdatePolicy, DeletionPolicy, and UpdateReplacePolicy. Set DeletionPolicy: Retain on databases and S3 buckets. Use UpdateReplacePolicy: Retain for resources that cannot tolerate replacement.
5. **Export outputs for cross-stack references.** Use Fn::ImportValue to reference resources from other stacks. Export VPC ID, subnet IDs, security group IDs. Imported values create dependencies — cannot delete exporting stack while imported.

## Output Format
CloudFormation YAML template with parameters, resources, outputs, and nested stack references.

## Things to Avoid
- Monolithic templates with 100+ resources (split into nested stacks)
- Updating stacks without change set review (risk of resource replacement/deletion)
- Circular cross-stack references (stack A exports to B, B exports to A)
` },
  { id: 'nginx-config', name: 'Nginx Configuration', category: 'devops', description: 'Configure Nginx as a reverse proxy, load balancer, and static file server with proper security and performance tuning.', tags: ['nginx', 'reverse-proxy', 'web-server', 'load-balancer'], downloads: 5210, badge: '', date: '2026-01-22', content: `---
name: Nginx Configuration
trigger: When configuring Nginx for reverse proxy, load balancing, or static serving
version: 1.0.0
---

# Nginx Configuration

## Purpose
Configure Nginx as a high-performance reverse proxy, load balancer, and static file server. Optimize for security, caching, and throughput with proper SSL termination.

## Core Rules

1. **Structure configuration modularly.** nginx.conf for global settings. conf.d/ for server blocks. Use include directives. Separate concerns: ssl.conf for TLS settings, security-headers.conf for headers, upstream.conf for backends.
2. **Configure as reverse proxy properly.** proxy_pass to upstream block. Set proxy_set_header Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto. Enable proxy_http_version 1.1 and proxy_set_header Connection "" for keepalive to upstream.
3. **Tune performance settings.** worker_processes auto (match CPU cores). worker_connections 1024-4096. Enable sendfile, tcp_nopush, tcp_nodelay. Set keepalive_timeout 65. Enable gzip with appropriate types. Use open_file_cache for static files.
4. **Configure SSL/TLS correctly.** ssl_protocols TLSv1.2 TLSv1.3. ssl_ciphers with modern cipher suite. Enable ssl_session_cache and ssl_session_tickets. HSTS header with max-age=31536000. OCSP stapling for performance.
5. **Set security headers.** X-Content-Type-Options: nosniff. X-Frame-Options: DENY. Content-Security-Policy. Referrer-Policy: strict-origin-when-cross-origin. Permissions-Policy for feature control.

## Output Format
Nginx configuration files with server blocks, upstream definitions, SSL setup, and performance tuning.

## Things to Avoid
- Using if statements in location blocks (Nginx if is evil — use try_files or map instead)
- Missing rate limiting on login/API endpoints (use limit_req_zone)
- Exposing Nginx version (server_tokens off)
` },
  { id: 'load-balancer-config', name: 'Load Balancer Configuration', category: 'devops', description: 'Configure load balancers with proper health checks, algorithms, and session persistence strategies.', tags: ['load-balancer', 'ha', 'scaling', 'traffic-management'], downloads: 3420, badge: '', date: '2026-03-01', content: `---
name: Load Balancer Configuration
trigger: When configuring load balancers or traffic distribution
version: 1.0.0
---

# Load Balancer Configuration

## Purpose
Configure load balancers for high availability and optimal traffic distribution. Choose the right algorithm, health check strategy, and session persistence for your application.

## Core Rules

1. **Choose the right algorithm.** Round-robin: simple, equal distribution. Least connections: best for varying request durations. IP hash: session affinity without cookies. Weighted: for heterogeneous backends. Start with least connections.
2. **Configure health checks thoroughly.** HTTP health checks (not just TCP) to /health endpoint. Check interval: 10s. Unhealthy threshold: 3 consecutive failures. Healthy threshold: 2 successes. Check timeout: 5s. Match expected response code and body.
3. **Handle session persistence correctly.** Prefer stateless architecture (no sticky sessions needed). If required, use application-level cookies (not IP-based — breaks with NAT). Cookie-based with configurable TTL. Store session in Redis for true statelessness.
4. **Configure connection draining.** When removing a backend, allow in-flight requests to complete (30-60s drain timeout). New requests route to healthy backends. This prevents request failures during deployments.
5. **Use L7 load balancing for HTTP.** Layer 7 can route based on path, host, headers. Route /api/* to API servers, /static/* to CDN origin. SSL termination at the LB reduces backend CPU. Enable HTTP/2 at the LB edge.

## Output Format
Load balancer configuration with backend pools, health checks, routing rules, SSL termination, and connection draining.

## Things to Avoid
- TCP-only health checks (hides application-level failures)
- Sticky sessions as default (limits scaling, causes uneven load)
- Missing connection draining (dropped requests during deployments)
` },
  { id: 'ssl-tls-certs', name: 'SSL/TLS Certificate Management', category: 'devops', description: 'Manage SSL/TLS certificates with automated renewal, proper chain configuration, and security best practices.', tags: ['ssl', 'tls', 'certificates', 'letsencrypt'], downloads: 4580, badge: '', date: '2026-01-30', content: `---
name: SSL/TLS Certificate Management
trigger: When managing SSL/TLS certificates or HTTPS configuration
version: 1.0.0
---

# SSL/TLS Certificate Management

## Purpose
Manage SSL/TLS certificates for secure HTTPS communication. Automate certificate issuance and renewal to prevent expiry incidents. Configure TLS correctly for security and performance.

## Core Rules

1. **Use Let's Encrypt with auto-renewal.** Certbot or ACME clients for free, automated certificates. Renew at 60 days (certificates last 90). Use DNS-01 challenge for wildcard certificates. HTTP-01 challenge is simpler for single-domain.
2. **Configure the full certificate chain.** Serve the leaf certificate + intermediate certificates. Root certificate is not needed (clients have it). Missing intermediates causes trust failures on some devices. Test with SSL Labs.
3. **Use strong TLS configuration.** TLS 1.2 minimum (1.3 preferred). Disable SSLv3, TLS 1.0, TLS 1.1. Use AEAD cipher suites (AES-GCM, ChaCha20). Enable Forward Secrecy with ECDHE key exchange.
4. **Monitor certificate expiry.** Set up alerting for certificates expiring within 14 days. Use monitoring tools (Prometheus blackbox exporter, UptimeRobot). Check all endpoints, not just the primary domain.
5. **Implement certificate pinning carefully.** HPKP is deprecated and risky. For mobile apps, pin the intermediate CA, not the leaf. Always include a backup pin. Certificate pinning prevents MITM but can lock out users if done wrong.

## Output Format
Certificate management setup with ACME client configuration, renewal automation, monitoring alerts, and TLS configuration.

## Things to Avoid
- Manual certificate renewal (will be forgotten, causing outages)
- Self-signed certificates in production (client trust issues)
- TLS 1.0/1.1 in new deployments (deprecated, insecure)
` },
  { id: 'dns-configuration', name: 'DNS Configuration Management', category: 'devops', description: 'Configure DNS records, failover, and management for reliable domain resolution and traffic routing.', tags: ['dns', 'domains', 'route53', 'cloudflare'], downloads: 3080, badge: '', date: '2026-03-08', content: `---
name: DNS Configuration Management
trigger: When configuring DNS records or managing domain resolution
version: 1.0.0
---

# DNS Configuration Management

## Purpose
Configure DNS for reliable resolution, traffic routing, and failover. Manage records as code and understand TTLs, propagation, and DNS-based load balancing.

## Core Rules

1. **Manage DNS as code.** Use Terraform, Pulumi, or OctoDNS to define DNS records in version-controlled files. Review changes in PRs. This prevents accidental deletions and provides audit history.
2. **Set TTLs based on change frequency.** Static records (MX, TXT): 3600-86400s. Frequently changed records: 300s. During migration: lower TTL to 60s days before, change record, raise TTL after verification.
3. **Use CNAME vs A records correctly.** CNAME for aliases (www -> apex, cdn -> CDN provider). A/AAAA for apex domain (cannot CNAME apex). Use ALIAS/ANAME (provider-specific) for apex pointing to another hostname.
4. **Configure DNS-based failover.** Health-checked DNS records (Route53 health checks, Cloudflare load balancing). Primary/secondary with automatic failover. Set low TTL for failover records to switch quickly.
5. **Secure with DNSSEC and CAA.** DNSSEC prevents DNS spoofing (sign zone, publish DS records). CAA records restrict which CAs can issue certificates for your domain. SPF, DKIM, DMARC for email authentication.

## Output Format
DNS record configuration with A/CNAME/MX/TXT records, TTL strategy, failover setup, and security records.

## Things to Avoid
- Editing DNS records manually in web consoles (not auditable, error-prone)
- CNAME on apex domain (violates DNS specification, breaks other records)
- Very low TTLs on stable records (increases DNS query load unnecessarily)
` },
  { id: 'cdn-setup', name: 'CDN Setup & Configuration', category: 'devops', description: 'Configure CDN services for global content delivery with proper caching, purging, and origin protection.', tags: ['cdn', 'cloudflare', 'cloudfront', 'performance'], downloads: 3350, badge: '', date: '2026-03-15', content: `---
name: CDN Setup & Configuration
trigger: When configuring CDN for content delivery or caching
version: 1.0.0
---

# CDN Setup & Configuration

## Purpose
Configure CDN services for fast global content delivery with proper caching policies, cache invalidation, and origin protection. Reduce latency and origin server load.

## Core Rules

1. **Configure cache behaviors by content type.** Static assets (JS, CSS, images): cache indefinitely with content hash URLs. HTML: short TTL or no-cache with s-maxage. API responses: vary by auth header, short TTL or bypass cache.
2. **Use cache keys carefully.** Default cache key is URL path. Include query params only when they affect content. Include relevant headers (Accept-Language for localized content). Exclude tracking params (utm_source) from cache key.
3. **Implement cache invalidation.** Use versioned URLs (preferred) over manual purging. When purging: purge by URL path, cache tag, or prefix. Avoid full cache purges (defeats caching purpose). CloudFront invalidation has a 5-10 minute delay.
4. **Protect the origin.** Enable origin shield to reduce origin requests. Whitelist CDN IP ranges at origin firewall. Use custom headers (X-Origin-Verify) as a shared secret between CDN and origin.
5. **Enable modern web features at edge.** HTTP/2 and HTTP/3 (QUIC) at the CDN edge. Automatic HTTPS with edge certificates. Brotli compression at edge. Image optimization (WebP conversion, resizing) at edge if supported.

## Output Format
CDN configuration with cache behaviors, origin settings, security rules, and invalidation strategy.

## Things to Avoid
- Caching authenticated/personalized content without proper Vary headers
- Full cache purges during deployments (deploy with content-hashed URLs instead)
- CDN without origin shield (cache misses from multiple edge locations hit origin simultaneously)
` },
  { id: 'prometheus-monitoring', name: 'Prometheus Monitoring Setup', category: 'devops', description: 'Configure Prometheus for metrics collection with proper targets, recording rules, and alerting.', tags: ['prometheus', 'monitoring', 'metrics', 'observability'], downloads: 4870, badge: '', date: '2026-01-15', content: `---
name: Prometheus Monitoring Setup
trigger: When setting up Prometheus monitoring or metrics collection
version: 1.0.0
---

# Prometheus Monitoring Setup

## Purpose
Configure Prometheus for reliable metrics collection across your infrastructure. Set up scraping targets, recording rules, and alerting for comprehensive observability.

## Core Rules

1. **Instrument the four golden signals.** Latency (request duration histogram), traffic (request rate), errors (error rate by type), and saturation (resource utilization). These four metrics cover most monitoring needs.
2. **Use the right metric types.** Counter for cumulative values (total requests). Gauge for current values (active connections, temperature). Histogram for distributions (request duration, response size). Summary is rarely needed — prefer histograms.
3. **Follow naming conventions.** namespace_subsystem_name_unit_total. Examples: http_requests_total, http_request_duration_seconds, node_memory_usage_bytes. Use _total suffix for counters, _seconds/_bytes for units.
4. **Create recording rules for dashboards.** Pre-compute expensive queries as recording rules. Example: rate(http_requests_total[5m]) as job:http_requests:rate5m. Dashboards query recording rules instead of raw metrics.
5. **Configure service discovery.** Use kubernetes_sd_configs for K8s, ec2_sd_configs for AWS, or file_sd_configs for static targets. Relabel to filter targets, set labels, and control scraping.

## Output Format
Prometheus configuration with scrape configs, recording rules, service discovery, and metric instrumentation examples.

## Things to Avoid
- High cardinality labels (user_id, request_id as label values — use logs instead)
- Scrape intervals under 15 seconds (increases storage and load without much benefit)
- Missing rate() on counters in alerts (counter values always increase)
` },
  { id: 'grafana-dashboards', name: 'Grafana Dashboard Design', category: 'devops', description: 'Design effective Grafana dashboards with proper visualization, variable templates, and alert integration.', tags: ['grafana', 'dashboards', 'visualization', 'monitoring'], downloads: 4350, badge: '', date: '2026-02-08', content: `---
name: Grafana Dashboard Design
trigger: When creating Grafana dashboards or monitoring visualizations
version: 1.0.0
---

# Grafana Dashboard Design

## Purpose
Design Grafana dashboards that provide actionable insights at a glance. Use proper visualization types, variable templates, and layouts that support both overview and drill-down workflows.

## Core Rules

1. **Structure dashboards by audience.** Executive overview: 4-6 panels, business KPIs, SLO status. Service dashboard: request rate, error rate, latency percentiles, resource usage. Debug dashboard: detailed metrics with high cardinality.
2. **Use variables for reusability.** Template variables for service, environment, instance. Chained variables (region -> cluster -> service). Use $__interval for automatic time grouping. This makes one dashboard serve all environments.
3. **Choose the right visualization.** Time series for trends. Stat panel for current values with thresholds. Heatmap for latency distributions. Table for top-N lists. Bar gauge for resource utilization. Avoid pie charts for time-series data.
4. **Set meaningful thresholds and colors.** Green: normal. Yellow: warning (approaching SLO). Red: critical (SLO breached). Use absolute thresholds, not relative. Color should convey status without reading numbers.
5. **Provision dashboards as code.** Store dashboard JSON in version control. Use Terraform grafana_dashboard resource or Grafana provisioning. Review dashboard changes in PRs. Tag dashboards with ownership.

## Output Format
Grafana dashboard JSON with panels, variables, thresholds, and data source queries.

## Things to Avoid
- Dashboards with 30+ panels (information overload — split into focused dashboards)
- Missing time range selector or auto-refresh setting
- Panels without descriptions explaining what they show and when to worry
` },
  { id: 'alerting-rules', name: 'Alerting Rule Design', category: 'devops', description: 'Design effective alerting rules that reduce noise, prevent alert fatigue, and trigger on actionable conditions.', tags: ['alerting', 'monitoring', 'pagerduty', 'oncall'], downloads: 3740, badge: '', date: '2026-02-22', content: `---
name: Alerting Rule Design
trigger: When designing alerting rules or configuring alert notifications
version: 1.0.0
---

# Alerting Rule Design

## Purpose
Design alerting rules that notify the right people about actionable issues without causing alert fatigue. Every alert should require human action and indicate real user impact.

## Core Rules

1. **Alert on symptoms, not causes.** Alert when users are affected: high error rate, increased latency, failed transactions. Not on causes: high CPU (may be normal), single pod restart (self-healing). Symptom-based alerts are more actionable.
2. **Use multi-window burn rate for SLO alerts.** Instead of static thresholds, alert based on error budget consumption rate. Fast burn (5% budget in 1 hour) -> page. Slow burn (10% budget in 6 hours) -> ticket. This reduces false positives.
3. **Set appropriate severity levels.** Critical/P1: user-facing impact, needs immediate response. Warning/P2: degraded but functional, respond within hours. Info: awareness only, no action needed. Route to different channels accordingly.
4. **Include runbook links in every alert.** Every alert must link to a runbook explaining: what this alert means, how to investigate, common fixes, and escalation path. Alert without a runbook is just noise.
5. **Tune alerts continuously.** Review alerts monthly. Track: alerts that were not actionable (false positives), issues that were missed (false negatives), time to acknowledge, time to resolve. Delete alerts nobody acts on.

## Output Format
Alerting rules with PromQL expressions, severity levels, routing configuration, and runbook templates.

## Things to Avoid
- Alerting on every metric crossing a threshold (alert fatigue)
- Alerts without clear severity or routing (everything goes to the same channel)
- Static thresholds that do not account for time-of-day patterns
` },
  { id: 'elk-logging', name: 'ELK Log Aggregation', category: 'devops', description: 'Set up the ELK stack (Elasticsearch, Logstash, Kibana) for centralized log aggregation and analysis.', tags: ['elk', 'elasticsearch', 'logstash', 'kibana'], downloads: 3580, badge: '', date: '2026-03-05', content: `---
name: ELK Log Aggregation
trigger: When setting up centralized logging with ELK or log aggregation
version: 1.0.0
---

# ELK Log Aggregation

## Purpose
Set up centralized log aggregation with the ELK stack for searchable, analyzable logs across all services. Enable fast debugging, pattern detection, and operational visibility.

## Core Rules

1. **Use Filebeat or Fluentd as log shippers.** Lightweight agents on each host collect logs and forward to Logstash/Elasticsearch. Filebeat for simplicity, Fluentd for complex routing. Use Kubernetes DaemonSet for container logs.
2. **Parse and structure logs in the pipeline.** Use Logstash grok patterns or Fluentd parsers to extract fields from log lines. Better: emit structured JSON logs from applications so no parsing is needed. Add metadata (host, service, environment).
3. **Design index patterns for retention.** Daily indexes (logs-2026.01.15) for easy lifecycle management. Use ILM (Index Lifecycle Management) to move old logs to warm/cold storage and delete after retention period (30-90 days).
4. **Create useful Kibana dashboards.** Error rate by service, top error messages, request latency distribution, log volume trends. Save searches as dashboards. Use Kibana Lens for quick explorations.
5. **Manage index templates and mappings.** Define field types explicitly (keyword vs text, date format). Use index templates for consistent mappings. Avoid dynamic mapping in production (field explosion, type conflicts).

## Output Format
ELK stack configuration with Filebeat/Fluentd config, Logstash pipeline, index template, ILM policy, and Kibana dashboard.

## Things to Avoid
- Dynamic field mapping without limits (mapping explosion crashes Elasticsearch)
- Storing debug-level logs in production (storage cost, noise)
- Single-node Elasticsearch for production (no redundancy)
` },
  { id: 'apm-setup', name: 'Application Performance Monitoring', category: 'devops', description: 'Set up APM tooling to monitor application performance, detect bottlenecks, and track user experience.', tags: ['apm', 'performance', 'monitoring', 'new-relic'], downloads: 3020, badge: '', date: '2026-03-22', content: `---
name: Application Performance Monitoring
trigger: When setting up APM or application performance monitoring tools
version: 1.0.0
---

# Application Performance Monitoring

## Purpose
Set up application performance monitoring to detect bottlenecks, track response times, and understand user experience in production. Correlate metrics, traces, and logs for fast debugging.

## Core Rules

1. **Instrument key transactions.** Track response time, throughput, and error rate for every HTTP endpoint and background job. Auto-instrumentation covers HTTP, database, and cache calls. Add custom spans for business-critical operations.
2. **Set performance baselines and budgets.** Establish p50, p95, and p99 latency baselines per endpoint. Set budgets: API responses < 200ms p95, page loads < 2s. Alert when baselines degrade by 20%+.
3. **Track database query performance.** APM agents automatically capture SQL queries and execution time. Identify slow queries (>100ms), N+1 patterns, and missing indexes. Most performance issues originate in the database.
4. **Correlate metrics, traces, and logs.** Link APM traces with log entries via trace_id. Click from slow trace to related logs. This three-pillar observability (metrics, traces, logs) dramatically speeds debugging.
5. **Monitor real user experience.** Real User Monitoring (RUM) captures actual browser/mobile performance. Track Core Web Vitals (LCP, FID, CLS). Segment by geography, device, and connection speed.

## Output Format
APM agent configuration, custom instrumentation, performance baselines, and alert rules for degradation.

## Things to Avoid
- APM agents in production without sampling (overhead on every request)
- Ignoring background job performance (slow jobs affect user experience indirectly)
- Alert thresholds based on averages instead of percentiles (averages hide tail latency)
` },
  { id: 'uptime-monitoring', name: 'Uptime & Synthetic Monitoring', category: 'devops', description: 'Set up external uptime monitoring with synthetic checks, SSL monitoring, and incident detection.', tags: ['uptime', 'synthetic', 'monitoring', 'availability'], downloads: 2540, badge: '', date: '2026-04-01', content: `---
name: Uptime & Synthetic Monitoring
trigger: When setting up uptime monitoring or synthetic checks
version: 1.0.0
---

# Uptime & Synthetic Monitoring

## Purpose
Monitor service availability from the outside to detect outages that internal monitoring might miss. Use synthetic checks to verify critical user journeys and API endpoints continuously.

## Core Rules

1. **Monitor from multiple geographic locations.** Check from at least 3 regions (US, EU, Asia). Compare response times across regions. Detect regional outages that single-location monitoring misses.
2. **Check what matters to users.** Monitor critical endpoints: login page, API health, checkout flow, homepage. Use multi-step synthetic checks for user journeys (login -> search -> purchase). Verify response content, not just status code.
3. **Set check intervals by criticality.** Critical paths: every 1 minute. Standard pages: every 5 minutes. Non-critical: every 15 minutes. More frequent checks detect outages faster but cost more.
4. **Configure escalating alerts.** 1 failure: recheck immediately. 2 consecutive failures: alert on-call via Slack. 3 consecutive failures: page via PagerDuty/phone. Downtime > 5 min: escalate to management.
5. **Monitor SSL certificate expiry.** Alert at 30, 14, and 7 days before expiry. Check certificate chain validity. Monitor for certificate transparency log entries (detect unauthorized certificates for your domain).

## Output Format
Uptime monitoring configuration with check definitions, alert escalation rules, and status page integration.

## Things to Avoid
- Single-location monitoring (misses regional outages)
- Checking only the homepage (API could be down while homepage is cached)
- Alert fatigue from flapping checks (require consecutive failures before alerting)
` },
  { id: 'incident-runbooks', name: 'Incident Runbook Creation', category: 'devops', description: 'Create actionable incident runbooks with diagnostic steps, remediation procedures, and escalation paths.', tags: ['incidents', 'runbooks', 'sre', 'operations'], downloads: 2870, badge: '', date: '2026-03-12', content: `---
name: Incident Runbook Creation
trigger: When creating incident runbooks or emergency response procedures
version: 1.0.0
---

# Incident Runbook Creation

## Purpose
Create clear, actionable runbooks that enable any on-call engineer to diagnose and resolve incidents quickly. Reduce mean time to recovery by providing structured response procedures.

## Core Rules

1. **Structure every runbook consistently.** Alert name, what it means, user impact, diagnostic steps (commands to run), remediation steps (specific actions), escalation path, and related dashboards/logs links.
2. **Write for the 3 AM engineer.** Assume the reader is tired, stressed, and unfamiliar with the service. Use numbered steps, not paragraphs. Copy-pasteable commands with variable placeholders. No assumed knowledge.
3. **Include diagnostic decision trees.** If metric X is high, check Y. If Y is normal, check Z. Guide the engineer through elimination without requiring deep system knowledge. Each branch should lead to a specific action.
4. **Document common resolutions.** "Restart the service: kubectl rollout restart deployment/api". "Scale up: kubectl scale deployment/api --replicas=5". "Rollback: helm rollback api 1". Include rollback procedures for recent deployments.
5. **Review and update after every incident.** During post-mortems, update the runbook with new diagnostic steps or missed scenarios. Date-stamp updates. If a runbook is consistently insufficient, improve it.

## Output Format
Incident runbook with alert context, diagnostic commands, remediation steps, escalation contacts, and dashboard links.

## Things to Avoid
- Vague instructions ("check the logs" — specify which logs, where, and what to look for)
- Runbooks that require tribal knowledge not written down
- Missing escalation path (engineer stuck without knowing who to call)
` },
  { id: 'oncall-rotation', name: 'On-Call Rotation Management', category: 'devops', description: 'Design sustainable on-call rotations with proper scheduling, escalation policies, and workload balance.', tags: ['oncall', 'pagerduty', 'incident-response', 'sre'], downloads: 2180, badge: '', date: '2026-04-08', content: `---
name: On-Call Rotation Management
trigger: When setting up on-call rotations or incident response processes
version: 1.0.0
---

# On-Call Rotation Management

## Purpose
Design sustainable on-call rotations that provide reliable incident coverage without burning out team members. Balance responsiveness with quality of life.

## Core Rules

1. **Rotate weekly with handoff rituals.** One week per engineer in the rotation. Handoff meeting to discuss active issues, recent changes, and areas of concern. Document handoff notes. Minimum 4 people in rotation for sustainability.
2. **Define clear escalation policies.** Primary on-call: ack within 5 minutes, resolve or escalate within 30. Secondary on-call: backup if primary does not ack. Manager escalation: if unresolved after 1 hour or if severity is critical.
3. **Compensate on-call fairly.** On-call stipend for being available. Additional compensation for incidents outside business hours. Time off after high-incident rotations. Track toil hours per engineer.
4. **Set quiet hours policies.** Not all alerts need immediate response at 3 AM. P3/P4 alerts queue until business hours. Only P1/P2 page at night. Regularly review what pages at night and fix or reclassify.
5. **Track on-call health metrics.** Pages per shift, time to acknowledge, time to resolve, pages outside business hours. Uneven distribution means some shifts are worse — investigate and fix the noisiest alerts.

## Output Format
On-call schedule configuration, escalation policy, compensation guidelines, and on-call health dashboard.

## Things to Avoid
- Rotations with fewer than 4 people (unsustainable frequency)
- All alerts paging at the same severity (alert fatigue, burnout)
- No handoff process (context lost between rotations)
` },
  { id: 'postmortem-templates', name: 'Post-Mortem Documentation', category: 'devops', description: 'Write blameless post-mortems that capture root causes, timeline, and actionable follow-ups for incident learning.', tags: ['postmortem', 'incidents', 'sre', 'documentation'], downloads: 2650, badge: '', date: '2026-03-28', content: `---
name: Post-Mortem Documentation
trigger: When writing post-mortem documents or incident reviews
version: 1.0.0
---

# Post-Mortem Documentation

## Purpose
Write blameless post-mortems that capture incident details, root causes, and actionable follow-ups. The goal is organizational learning, not blame assignment.

## Core Rules

1. **Use a consistent template.** Summary (1 paragraph), impact (users affected, duration, revenue), timeline (minute-by-minute from detection to resolution), root cause analysis (5 whys), contributing factors, and action items.
2. **Be blameless but accountable.** Never name individuals as causes. Focus on systems and processes that failed. "The deploy pipeline lacked rollback automation" not "Bob deployed broken code." People make mistakes; systems should catch them.
3. **Write a detailed timeline.** 14:23 - Alert fired for 5xx spike. 14:25 - On-call acknowledged. 14:32 - Identified recent deploy as likely cause. 14:35 - Initiated rollback. 14:42 - Service recovered. Include timestamps, who did what, and decisions made.
4. **Action items must be specific and assigned.** Bad: "Improve monitoring." Good: "Add alert for error rate > 1% on /checkout endpoint (owner: Alice, due: Jan 30)." Every action item has an owner, due date, and tracking ticket.
5. **Conduct a post-mortem meeting.** Review the document with all involved teams within 5 business days. Attendees add context and corrections. Focus on what can be improved, not what went wrong. Publish the final document.

## Output Format
Post-mortem document with summary, impact metrics, timeline, root cause analysis, contributing factors, and tracked action items.

## Things to Avoid
- Blaming individuals (creates a culture where people hide mistakes)
- Action items without owners or due dates (never get done)
- Skipping post-mortems for "small" incidents (patterns emerge from aggregating small issues)
` },
  { id: 'sla-slo-definition', name: 'SLA/SLO/SLI Definition', category: 'devops', description: 'Define meaningful SLAs, SLOs, and SLIs that align reliability targets with business needs and user expectations.', tags: ['sla', 'slo', 'sli', 'reliability'], downloads: 3290, badge: '', date: '2026-02-18', content: `---
name: SLA/SLO/SLI Definition
trigger: When defining SLAs, SLOs, or service level indicators
version: 1.0.0
---

# SLA/SLO/SLI Definition

## Purpose
Define meaningful service level objectives that align engineering reliability targets with business needs. Use SLIs to measure, SLOs to target, and SLAs to commit.

## Core Rules

1. **Start with SLIs (Service Level Indicators).** Measure what users experience: request latency (p99 < 200ms), availability (successful requests / total requests), error rate, and throughput. SLIs are objective metrics from monitoring.
2. **Set SLOs (Service Level Objectives) based on user needs.** 99.9% availability (8.7h downtime/year) is appropriate for most services. 99.99% for payment processing. SLOs should be achievable with current architecture without heroic effort.
3. **Use error budgets for velocity decisions.** Error budget = 1 - SLO. For 99.9%, you have 0.1% budget. If budget is consumed: freeze features, focus on reliability. If budget is healthy: ship faster. This balances reliability with feature velocity.
4. **SLAs are business commitments, not SLOs.** SLA should be less strict than SLO (SLO: 99.95%, SLA: 99.9%). SLA breach has financial/contractual consequences. SLO breach triggers engineering response. Buffer between them prevents SLA violations.
5. **Measure SLOs with sliding windows.** Use 30-day rolling windows, not calendar months. This avoids the "budget resets Monday" problem. Track remaining error budget percentage. Alert when burn rate suggests budget will be exhausted.

## Output Format
SLI definitions with measurement queries, SLO targets with rationale, error budget calculations, and alerting rules for budget burn rate.

## Things to Avoid
- Setting SLOs at 100% (impossible and prevents any changes)
- SLOs that do not reflect real user experience (internal metrics nobody cares about)
- SLAs stricter than SLOs (guaranteed contractual violations)
` },
  { id: 'capacity-planning', name: 'Capacity Planning', category: 'devops', description: 'Plan infrastructure capacity based on growth projections, load testing, and resource utilization trends.', tags: ['capacity', 'scaling', 'planning', 'forecasting'], downloads: 2430, badge: '', date: '2026-04-12', content: `---
name: Capacity Planning
trigger: When planning infrastructure capacity or forecasting resource needs
version: 1.0.0
---

# Capacity Planning

## Purpose
Plan infrastructure capacity to handle expected growth without over-provisioning. Use data-driven forecasting to ensure headroom for traffic spikes while managing costs.

## Core Rules

1. **Baseline current resource utilization.** Measure CPU, memory, disk I/O, network, and connection counts at peak and average. Track daily, weekly, and seasonal patterns. You cannot plan capacity without knowing your current usage.
2. **Project growth with multiple scenarios.** Linear growth: current + (monthly_growth * months). Exponential: current * (1 + growth_rate)^months. Plan for best case, expected case, and worst case (viral spike). Add 30% headroom above expected.
3. **Load test to find breaking points.** Use k6, Locust, or Artillery to simulate peak + 2x traffic. Identify the first bottleneck (DB connections, CPU, memory, bandwidth). Scale that resource and retest. Document capacity limits per service.
4. **Plan for known events.** Marketing campaigns, product launches, Black Friday, seasonal peaks. Use historical data from previous events. Pre-scale 24 hours before. Have runbooks for emergency scaling.
5. **Review quarterly and right-size.** Over-provisioned resources waste money. Under-provisioned resources risk outages. Review utilization quarterly. Right-size instances (downsize over-provisioned, upsize constrained).

## Output Format
Capacity plan with current utilization, growth projections, load test results, scaling thresholds, and quarterly review schedule.

## Things to Avoid
- Planning based on averages without understanding peaks (outages happen at peak, not average)
- Setting auto-scaling without testing scaling speed (new instances may take minutes to become ready)
- Ignoring database and network capacity (they often bottleneck before compute)
` },
  { id: 'auto-scaling', name: 'Auto-Scaling Configuration', category: 'devops', description: 'Configure auto-scaling policies for compute resources with proper metrics, cooldowns, and scaling strategies.', tags: ['auto-scaling', 'hpa', 'aws-asg', 'elasticity'], downloads: 3860, badge: '', date: '2026-02-25', content: `---
name: Auto-Scaling Configuration
trigger: When configuring auto-scaling for compute resources
version: 1.0.0
---

# Auto-Scaling Configuration

## Purpose
Configure auto-scaling to automatically adjust compute capacity based on demand. Scale out for traffic spikes and scale in during quiet periods to optimize cost and performance.

## Core Rules

1. **Scale on the right metric.** CPU utilization for compute-bound workloads. Request count per target for web servers. Queue depth for workers. Custom metrics (connection count, active users) when standard metrics do not correlate with load.
2. **Set thresholds with headroom.** Scale out at 70% CPU (not 90% — too late, instances take time to start). Scale in at 30% CPU. Use step scaling for proportional response: +1 at 70%, +3 at 85%, +5 at 95%.
3. **Configure cooldown periods.** Scale-out cooldown: 60 seconds (react quickly to load). Scale-in cooldown: 300 seconds (avoid flapping). Prevent scale-in during known peak hours.
4. **Set minimum and maximum limits.** Min: enough for redundancy (at least 2 for HA). Max: budget ceiling plus safety margin. Prevent runaway scaling from bugs or attacks consuming unlimited resources.
5. **Pre-warm before predictable events.** Schedule scale-out before known traffic events (product launch, marketing campaign, daily peak). Scheduled actions alongside reactive scaling provide the fastest response.

## Output Format
Auto-scaling configuration with metric policies, step scaling, cooldown periods, and scheduled actions.

## Things to Avoid
- Scaling on CPU alone for I/O-bound workloads (CPU stays low while requests queue)
- Scale-in cooldown too short (instances oscillate up and down)
- Auto-scaling without max limits (unexpected costs from traffic spike or bug)
` },
  { id: 'blue-green-deploy', name: 'Blue-Green Deployment', category: 'devops', description: 'Implement blue-green deployments for zero-downtime releases with instant rollback capability.', tags: ['blue-green', 'deployment', 'zero-downtime', 'release'], downloads: 4090, badge: '', date: '2026-01-28', content: `---
name: Blue-Green Deployment
trigger: When implementing blue-green or zero-downtime deployment strategies
version: 1.0.0
---

# Blue-Green Deployment

## Purpose
Implement blue-green deployments for zero-downtime releases with instant rollback. Maintain two identical environments and switch traffic atomically after verification.

## Core Rules

1. **Maintain two identical environments.** Blue (current production) and Green (new version). Deploy to Green while Blue serves traffic. After verification, switch the load balancer/DNS to Green. Blue becomes the rollback target.
2. **Verify before switching.** Run smoke tests against Green while it is not receiving production traffic. Check health endpoints, key user flows, and integration points. Only switch traffic after all checks pass.
3. **Switch traffic atomically.** Use load balancer target group swap or DNS weight change (100% to Green). For databases, both Blue and Green must be compatible with the current schema — migrate schema first, deploy code second.
4. **Keep Blue running for rollback.** After switching to Green, keep Blue running for at least 1 hour (longer for critical services). If issues are detected in Green, switch back to Blue instantly. Blue is your safety net.
5. **Handle database compatibility.** Both versions must work with the same database schema during the transition. Use expand-contract migrations. Never deploy a code change that requires a schema change in the same step.

## Output Format
Blue-green deployment pipeline with environment provisioning, health verification, traffic switching, and rollback procedure.

## Things to Avoid
- Database schema changes that break the old version (blocks rollback)
- Switching traffic without automated verification
- Deleting the old environment immediately after switch (no rollback option)
` },
  { id: 'canary-releases', name: 'Canary Release Strategy', category: 'devops', description: 'Implement canary releases that gradually shift traffic to new versions with automated rollback on error spikes.', tags: ['canary', 'progressive-delivery', 'deployment', 'feature-flags'], downloads: 3480, badge: '', date: '2026-02-10', content: `---
name: Canary Release Strategy
trigger: When implementing canary releases or progressive delivery
version: 1.0.0
---

# Canary Release Strategy

## Purpose
Implement canary releases that gradually roll out new versions to a small percentage of traffic first. Detect issues early with real traffic before full rollout, with automated rollback.

## Core Rules

1. **Start with minimal traffic.** Route 1-5% of traffic to the canary. Monitor error rate, latency, and business metrics. If healthy after 10-15 minutes, increase to 25%, then 50%, then 100%. Automate the progression.
2. **Compare canary metrics against baseline.** Use statistical comparison: is the canary error rate significantly higher than the baseline? Simple threshold: canary error rate > baseline + 0.5%. Advanced: Mann-Whitney U test for latency distributions.
3. **Automate rollback on anomaly detection.** If canary metrics degrade beyond threshold, automatically route all traffic back to the stable version. Alert the team. Do not require human intervention for rollback — speed matters.
4. **Use consistent routing for stateful flows.** If a user starts a checkout on the canary, keep them on the canary for the entire flow. Use cookie-based or header-based routing affinity for session consistency.
5. **Leverage Flagger or Argo Rollouts.** Flagger (Istio, Linkerd, Nginx) and Argo Rollouts (K8s) automate canary analysis and promotion. Define canary analysis templates with metrics queries and pass/fail criteria.

## Output Format
Canary deployment configuration with traffic splitting, metric analysis, promotion criteria, and automated rollback rules.

## Things to Avoid
- Canary percentage too high initially (defeats the purpose of gradual rollout)
- Manual promotion without metric validation
- Missing canary analysis for background jobs (only checking HTTP traffic)
` },
  { id: 'rollback-procedures', name: 'Deployment Rollback Procedures', category: 'devops', description: 'Design reliable rollback procedures for quick recovery from failed deployments across all infrastructure layers.', tags: ['rollback', 'deployment', 'disaster-recovery', 'release'], downloads: 2960, badge: '', date: '2026-03-18', content: `---
name: Deployment Rollback Procedures
trigger: When planning rollback procedures or recovering from failed deployments
version: 1.0.0
---

# Deployment Rollback Procedures

## Purpose
Design reliable rollback procedures that enable quick recovery from failed deployments. Minimize the time from "this is broken" to "we are back to the last working version."

## Core Rules

1. **Keep previous versions deployable.** Retain previous container images, Helm release history, and deployment artifacts. Tag releases with immutable version identifiers. Never overwrite previous versions.
2. **One-command rollback.** helm rollback release-name 1. kubectl rollout undo deployment/api. Terraform: checkout previous commit, apply. The rollback command should be in the deployment runbook, copy-pasteable.
3. **Test rollback regularly.** Include rollback in deployment pipeline testing. Verify that rolling back does not corrupt data. Practice rollbacks in staging before needing them in production emergencies.
4. **Handle database rollback separately.** Code rollback is fast. Database rollback is complex. Ensure every migration has a working down() method. If data was written during the bad deploy, plan for data cleanup.
5. **Communicate during rollback.** Update status page. Notify stakeholders. Log the timeline. After rollback is complete, investigate root cause before attempting to redeploy.

## Output Format
Rollback procedure document with commands per deployment method, database considerations, communication templates, and verification steps.

## Things to Avoid
- Rollback procedures that have never been tested (will fail when needed most)
- Deleting old deployment artifacts (prevents rollback)
- Rolling back database migrations without checking for data written during the failed deploy
` },
  { id: 'backup-strategies', name: 'Backup & Recovery Strategies', category: 'devops', description: 'Design comprehensive backup strategies with proper scheduling, verification, and recovery testing.', tags: ['backup', 'recovery', 'disaster-recovery', 'data-protection'], downloads: 3710, badge: '', date: '2026-01-20', content: `---
name: Backup & Recovery Strategies
trigger: When designing backup strategies or disaster recovery plans
version: 1.0.0
---

# Backup & Recovery Strategies

## Purpose
Design comprehensive backup strategies that protect against data loss from hardware failure, human error, and security incidents. Regularly verify that backups can actually be restored.

## Core Rules

1. **Follow the 3-2-1 rule.** 3 copies of data, on 2 different media types, with 1 copy offsite. Example: primary database, daily snapshot to cloud storage, cross-region replication to another cloud account.
2. **Define RPO and RTO.** Recovery Point Objective: maximum acceptable data loss (last 1 hour? 5 minutes?). Recovery Time Objective: maximum acceptable downtime. These drive backup frequency and recovery architecture.
3. **Automate backup verification.** Restore backups to a test environment weekly. Run automated checks: row counts match, critical data exists, application can start against restored data. An unverified backup is not a backup.
4. **Use point-in-time recovery for databases.** Continuous WAL archiving (PostgreSQL) or binlog (MySQL) enables restoring to any point in time. Full daily backup + continuous logs = RPO of seconds instead of hours.
5. **Secure backups against ransomware.** Use immutable storage (S3 Object Lock, WORM). Separate backup credentials from production credentials. Backup to a different cloud account. Test that backups cannot be deleted with production credentials.

## Output Format
Backup strategy with schedule, retention policy, RPO/RTO targets, verification procedure, and recovery runbook.

## Things to Avoid
- Backups that have never been test-restored (may be corrupt or incomplete)
- Same credentials for production and backup storage (ransomware deletes backups too)
- Backup retention shorter than compliance requirements
` },
  { id: 'disaster-recovery', name: 'Disaster Recovery Planning', category: 'devops', description: 'Design disaster recovery plans for infrastructure failures with proper failover, communication, and testing.', tags: ['disaster-recovery', 'failover', 'business-continuity', 'drp'], downloads: 2790, badge: '', date: '2026-04-15', content: `---
name: Disaster Recovery Planning
trigger: When creating disaster recovery plans or business continuity strategies
version: 1.0.0
---

# Disaster Recovery Planning

## Purpose
Design disaster recovery plans that enable business continuity during major infrastructure failures. Define failover procedures, communication plans, and regular testing schedules.

## Core Rules

1. **Classify systems by criticality.** Tier 1: Revenue-generating, must recover in minutes (payment processing, core API). Tier 2: Important, recover in hours (admin tools, reporting). Tier 3: Convenience, recover in days (internal tools, dev environments).
2. **Design for the likely disasters.** Cloud region outage, database corruption, security breach, DNS provider failure, third-party service outage. Each has different recovery procedures. Document each scenario specifically.
3. **Implement active-passive or active-active failover.** Active-passive: standby region, promoted during disaster (RPO minutes, RTO 30-60 min). Active-active: both regions serve traffic (RPO 0, RTO seconds but highest cost and complexity).
4. **Test DR plans quarterly.** Run game days: simulate a region failure and execute the failover procedure. Time the recovery. Document gaps. Fix issues discovered during tests. Untested DR plans provide false confidence.
5. **Establish communication channels.** Dedicated incident channel, status page updates, customer notification templates, executive briefing template. Communication channels must not depend on the failed infrastructure.

## Output Format
DR plan with system classification, failure scenarios, failover procedures, communication plan, and quarterly test schedule.

## Things to Avoid
- DR plans that depend on the infrastructure being recovered (Slack channel on the same cloud)
- Untested failover procedures (will have unexpected issues)
- Missing data replication lag monitoring (failover to stale replica)
` },
  { id: 'db-replication', name: 'Database Replication Setup', category: 'devops', description: 'Configure database replication for high availability with proper failover, lag monitoring, and consistency guarantees.', tags: ['replication', 'database', 'high-availability', 'postgres'], downloads: 3130, badge: '', date: '2026-03-25', content: `---
name: Database Replication Setup
trigger: When setting up database replication or read replicas
version: 1.0.0
---

# Database Replication Setup

## Purpose
Configure database replication for high availability and read scaling. Understand the trade-offs between synchronous and asynchronous replication.

## Core Rules

1. **Choose sync vs async replication.** Synchronous: zero data loss, higher write latency (commits wait for replica ACK). Asynchronous: minimal write impact, potential data loss on failover (replica may be behind). Use sync for critical data, async for read scaling.
2. **Monitor replication lag continuously.** Alert when lag exceeds acceptable threshold (1 second for user-facing reads, 30 seconds for analytics). High lag means reads from replicas return stale data. Lag spikes indicate capacity issues.
3. **Configure automatic failover with caution.** Use Patroni (PostgreSQL) or Orchestrator (MySQL) for automated failover. Require quorum (not just one node deciding). Test failover regularly. Manual failover is safer for small teams.
4. **Route reads to replicas intentionally.** Send read-heavy queries (reports, search, dashboards) to replicas. Keep writes and read-after-write queries on primary. Use connection string parameters or application-level routing.
5. **Handle split-brain scenarios.** If the network partitions and both nodes think they are primary, use fencing (STONITH) to shut down the old primary. Quorum-based systems (3+ nodes) can elect a new primary safely.

## Output Format
Replication configuration with primary/replica setup, failover procedure, lag monitoring, and read routing logic.

## Things to Avoid
- Async replication without monitoring lag (silent data staleness)
- Automatic failover without fencing (split-brain, data corruption)
- Reading from replicas for operations that require consistency (use primary for those)
` },
  { id: 'container-registry', name: 'Container Registry Management', category: 'devops', description: 'Manage container registries with proper image tagging, vulnerability scanning, and lifecycle policies.', tags: ['container-registry', 'docker', 'ecr', 'gcr'], downloads: 2840, badge: '', date: '2026-02-05', content: `---
name: Container Registry Management
trigger: When managing container registries or image lifecycle
version: 1.0.0
---

# Container Registry Management

## Purpose
Manage container image registries with proper tagging, vulnerability scanning, and lifecycle policies. Ensure reproducible deployments and secure images.

## Core Rules

1. **Use immutable tags for production.** Tag images with git SHA or semantic version (v1.2.3-abc123). Never overwrite a tag. latest is for development only. Production deployments reference specific immutable tags.
2. **Scan images for vulnerabilities.** Enable automatic scanning in ECR, GCR, or use Trivy/Snyk. Block deployment of images with critical/high CVEs. Scan both on push and periodically (new CVEs found in existing images).
3. **Implement lifecycle policies.** Auto-delete untagged images after 7 days. Keep last 10 tagged versions. Delete images older than 90 days except tagged releases. This prevents storage cost growth.
4. **Use multi-architecture images.** Build for linux/amd64 and linux/arm64 with docker buildx. Push manifests that point to architecture-specific images. This supports both x86 servers and ARM instances (Graviton, M1).
5. **Restrict push access.** CI/CD pipelines push images. Developers pull only. Use IAM policies or registry RBAC. Require images to be signed (cosign, Notary) for production deployment.

## Output Format
Registry configuration with tagging strategy, scanning policies, lifecycle rules, and CI push workflow.

## Things to Avoid
- Using latest tag in production manifests (non-reproducible deployments)
- No vulnerability scanning (deploying known vulnerabilities)
- Unbounded image retention (storage costs grow indefinitely)
` },
  { id: 'secrets-management', name: 'Secrets Management with Vault', category: 'devops', description: 'Manage secrets securely with HashiCorp Vault or cloud-native solutions for dynamic credentials and encryption.', tags: ['vault', 'secrets', 'security', 'hashicorp'], downloads: 4640, badge: 'official', date: '2026-01-08', content: `---
name: Secrets Management with Vault
trigger: When managing secrets, credentials, or implementing secrets management
version: 1.0.0
---

# Secrets Management with Vault

## Purpose
Manage secrets securely using HashiCorp Vault or cloud-native secret managers. Eliminate hardcoded credentials, enable secret rotation, and audit all secret access.

## Core Rules

1. **Centralize all secrets.** API keys, database passwords, TLS certificates, and encryption keys go in Vault (or AWS Secrets Manager, GCP Secret Manager). Never in code, environment variables on disk, or config files.
2. **Use dynamic secrets when possible.** Vault generates short-lived database credentials per application. On lease expiry, credentials are revoked. This eliminates shared passwords and enables per-service audit trails.
3. **Authenticate applications with platform identity.** Use Kubernetes service account tokens, AWS IAM roles, or GCP service accounts to authenticate to Vault. No need to bootstrap a secret to get secrets.
4. **Implement secret rotation.** Rotate all secrets regularly (90 days for static secrets, hours for dynamic). Automate rotation with Vault's rotate API or AWS rotation Lambda. Applications must handle credential refresh gracefully.
5. **Audit all secret access.** Enable Vault's audit backend. Log who accessed which secret, when, from where. Alert on unusual access patterns (new IP, unusual time, bulk reads).

## Output Format
Vault setup with secret engines, auth methods, policies, dynamic credential configuration, and audit logging.

## Things to Avoid
- Secrets in environment variables visible via /proc or ps (use file-based injection or API fetch)
- Root tokens in use (create limited policies for each application)
- Vault unsealed by one person (use auto-unseal with cloud KMS or Shamir with 3/5 threshold)
` },
  { id: 'network-security-groups', name: 'Network Security Configuration', category: 'devops', description: 'Configure network security groups, firewalls, and segmentation for defense-in-depth infrastructure security.', tags: ['network-security', 'firewall', 'security-groups', 'vpc'], downloads: 3350, badge: '', date: '2026-03-01', content: `---
name: Network Security Configuration
trigger: When configuring network security groups, firewalls, or network segmentation
version: 1.0.0
---

# Network Security Configuration

## Purpose
Configure network security for defense-in-depth. Use security groups, NACLs, and network segmentation to restrict traffic to only what is necessary.

## Core Rules

1. **Default deny, explicit allow.** Security groups should allow only required ports and sources. Start with deny all, add specific rules. Document why each rule exists. Review rules quarterly.
2. **Segment by function.** Separate subnets for public (load balancers), application (compute), and data (databases) tiers. Databases only accessible from application tier. Application only accessible from public tier.
3. **Use private subnets for everything possible.** Databases, application servers, and internal services in private subnets (no public IP). Use NAT gateway for outbound internet access. Only load balancers and bastion hosts in public subnets.
4. **Restrict CIDR ranges narrowly.** 0.0.0.0/0 only for public-facing load balancers on ports 80/443. Internal services: allow only from specific security groups or CIDR ranges. SSH/RDP: from VPN or bastion only, never 0.0.0.0/0.
5. **Use VPC peering or PrivateLink for cross-service communication.** Avoid routing traffic over the public internet between your services. VPC peering for same-account. PrivateLink for cross-account or SaaS provider access.

## Output Format
Network architecture with VPC design, subnet layout, security group rules, NACL configuration, and traffic flow diagram.

## Things to Avoid
- Security groups with 0.0.0.0/0 on non-public ports (SSH, database ports open to internet)
- Flat network without segmentation (one compromised host accesses everything)
- Rules without descriptions (no one knows why they exist, afraid to remove)
` },
  { id: 'service-mesh', name: 'Service Mesh Architecture', category: 'devops', description: 'Implement service mesh with Istio or Linkerd for observability, security, and traffic management between microservices.', tags: ['service-mesh', 'istio', 'linkerd', 'microservices'], downloads: 2720, badge: '', date: '2026-04-02', content: `---
name: Service Mesh Architecture
trigger: When implementing a service mesh or configuring Istio/Linkerd
version: 1.0.0
---

# Service Mesh Architecture

## Purpose
Implement a service mesh to handle cross-cutting concerns for microservice communication: mTLS encryption, observability, traffic management, and resilience — without application code changes.

## Core Rules

1. **Choose the right mesh.** Istio: full-featured, complex, resource-intensive. Linkerd: lightweight, simpler, lower overhead. Consul Connect: if already using Consul. Evaluate: do you need all features, or would simpler alternatives (library-based) suffice?
2. **Enable mTLS for all service-to-service communication.** The mesh sidecar handles certificate issuance, rotation, and mutual authentication automatically. Zero-trust networking without application-level TLS configuration.
3. **Use traffic management for safe releases.** Canary routing: send 5% of traffic to new version. Header-based routing: internal testers see new version. Fault injection: test resilience by injecting delays and errors in staging.
4. **Leverage automatic observability.** The mesh sidecar captures L7 metrics (request rate, error rate, latency) for every service without instrumentation. Use with Prometheus/Grafana for a full service dependency map.
5. **Start with permissive mode.** Enable the mesh in permissive mode (allow non-mesh traffic). Gradually enforce strict mTLS. This allows incremental adoption without breaking existing communication.

## Output Format
Service mesh installation, mTLS configuration, traffic routing rules, and observability integration.

## Things to Avoid
- Deploying service mesh for fewer than 5 services (overhead exceeds benefit)
- Strict mTLS enforcement before all services are onboarded (breaks communication)
- Ignoring sidecar resource overhead in capacity planning
` },
  { id: 'observability-pipelines', name: 'Observability Pipeline Design', category: 'devops', description: 'Design observability data pipelines for collecting, processing, and routing telemetry data efficiently.', tags: ['observability', 'telemetry', 'vector', 'otel-collector'], downloads: 2460, badge: '', date: '2026-04-08', content: `---
name: Observability Pipeline Design
trigger: When designing observability data pipelines or telemetry processing
version: 1.0.0
---

# Observability Pipeline Design

## Purpose
Design observability data pipelines that collect, process, and route telemetry data (logs, metrics, traces) efficiently. Decouple data producers from consumers for flexibility and cost control.

## Core Rules

1. **Use a telemetry pipeline tool.** OpenTelemetry Collector, Vector, or Fluentd as an intermediate processing layer. Decouple applications from backends. Switch observability vendors without changing application code.
2. **Process data in the pipeline.** Filter noise (debug logs, health check traces), sample high-volume data, enrich with metadata (environment, team, cost center), and transform formats. Reduce volume before it reaches expensive storage.
3. **Route data by type and priority.** Critical errors to PagerDuty + long-term storage. Metrics to Prometheus. Traces to Jaeger with sampling. Debug logs to cheap storage with short retention. Different data has different value and cost.
4. **Buffer for reliability.** Use disk-based buffers in the pipeline to handle destination outages. If Elasticsearch is down for 30 minutes, telemetry data should not be lost. Set buffer limits to prevent disk exhaustion.
5. **Monitor the pipeline itself.** Track pipeline throughput, error rate, buffer depth, and processing latency. A broken observability pipeline means you are flying blind. Alert on pipeline health separately from application alerts.

## Output Format
Pipeline configuration with sources, transforms, sinks, buffering, and pipeline health monitoring.

## Things to Avoid
- Sending all telemetry directly from apps to backends (vendor lock-in, no processing)
- Unbounded buffers (disk exhaustion when destination is down for extended periods)
- Processing pipelines that add significant latency to real-time alerting
` },
  { id: 'cloud-cost-optimization', name: 'Cloud Cost Optimization', category: 'devops', description: 'Optimize cloud spending with right-sizing, reserved instances, and resource lifecycle management.', tags: ['cost-optimization', 'cloud', 'finops', 'aws'], downloads: 4230, badge: '', date: '2026-02-15', content: `---
name: Cloud Cost Optimization
trigger: When optimizing cloud infrastructure costs or implementing FinOps practices
version: 1.0.0
---

# Cloud Cost Optimization

## Purpose
Optimize cloud spending without sacrificing reliability. Identify waste, right-size resources, and use pricing models that match your usage patterns.

## Core Rules

1. **Right-size instances first.** Analyze CPU and memory utilization over 2-4 weeks. Downsize instances below 40% average utilization. Use cloud provider recommendations (AWS Compute Optimizer, GCP Recommender). This is the easiest win.
2. **Use Reserved Instances or Savings Plans.** Commit to 1-year or 3-year for stable workloads (databases, baseline compute). 30-60% savings over on-demand. Use Convertible RIs for flexibility. Cover steady-state, use on-demand for spikes.
3. **Use Spot/Preemptible for interruptible workloads.** 60-90% savings for batch processing, CI/CD, dev environments, and stateless workers. Handle interruption gracefully (2-minute warning). Mix with on-demand for availability.
4. **Tag everything for cost allocation.** Require tags: team, environment, project, cost-center on all resources. Untagged resources cannot be attributed. Set up tag policies and compliance checks. Generate per-team cost reports.
5. **Automate lifecycle management.** Schedule dev environments to stop at night/weekends (70% savings). Delete unattached EBS volumes, old snapshots, and unused Elastic IPs. Use Lambda functions to enforce cleanup.

## Output Format
Cost optimization report with right-sizing recommendations, RI coverage analysis, spot instance candidates, and automated cleanup policies.

## Things to Avoid
- Reserving capacity before right-sizing (committing to oversized instances)
- Spot instances for stateful or latency-sensitive workloads
- Cost cutting that reduces reliability below SLO targets
` },
  { id: 'finops-practices', name: 'FinOps Cloud Financial Management', category: 'devops', description: 'Implement FinOps practices for cloud financial management with accountability, forecasting, and optimization.', tags: ['finops', 'cloud-costs', 'budgeting', 'governance'], downloads: 2190, badge: 'new', date: '2026-04-10', content: `---
name: FinOps Cloud Financial Management
trigger: When implementing FinOps practices or cloud financial management
version: 1.0.0
---

# FinOps Cloud Financial Management

## Purpose
Implement FinOps practices that give engineering teams visibility and accountability for cloud costs. Enable data-driven decisions that balance cost, speed, and quality.

## Core Rules

1. **Make costs visible to engineering.** Share per-team cloud cost dashboards. Show cost per customer, cost per transaction, cost per feature. Engineers cannot optimize what they cannot see.
2. **Set budgets with alerts.** Monthly budget per team/project. Alert at 80% and 100% of budget. Forecast based on current run rate. Review overages in team retrospectives.
3. **Establish a unit economics model.** Define cost per unit: per API call, per active user, per GB processed. Track unit cost trends. If unit cost increases, investigate before total costs become problematic.
4. **Automate cost anomaly detection.** Alert on spending spikes (>20% above forecast). Detect unused resources automatically. Flag resources without proper tags. Use AWS Cost Anomaly Detection or custom monitoring.
5. **Create a cross-functional FinOps team.** Include engineering, finance, and product representatives. Meet monthly to review spending, forecasts, and optimization initiatives. Hold teams accountable for their committed savings.

## Output Format
FinOps implementation plan with cost visibility dashboards, budget configuration, unit economics metrics, and governance policies.

## Things to Avoid
- Top-down cost cutting without engineering input (cuts the wrong things)
- Optimizing costs without considering reliability impact
- Monthly bill review only (react to anomalies in real time, not 30 days later)
` },
  { id: 'infrastructure-testing', name: 'Infrastructure Testing', category: 'devops', description: 'Test infrastructure code with proper unit tests, integration tests, and compliance checks.', tags: ['testing', 'terratest', 'inspec', 'infrastructure'], downloads: 2580, badge: '', date: '2026-03-10', content: `---
name: Infrastructure Testing
trigger: When testing infrastructure code or compliance
version: 1.0.0
---

# Infrastructure Testing

## Purpose
Test infrastructure code to catch misconfigurations before they reach production. Validate that infrastructure meets security, compliance, and functional requirements.

## Core Rules

1. **Lint and validate statically.** terraform validate, tflint, checkov, and tfsec catch issues without provisioning. Run in CI on every PR. Block merges on policy violations (public S3 buckets, open security groups).
2. **Unit test infrastructure logic.** Test Terraform modules with Terratest (Go) or pytest-terraform. Verify resource counts, attribute values, and output correctness. Mock cloud APIs for fast tests.
3. **Integration test in ephemeral environments.** Provision real infrastructure in a test account, run assertions, then destroy. Use Terratest's defer terraform.Destroy(). Keep test accounts isolated with billing alerts.
4. **Compliance as code.** Use InSpec or Open Policy Agent to define compliance rules. Every server must have logging enabled. Every S3 bucket must have encryption. Run compliance checks continuously, not just at deploy.
5. **Test disaster recovery procedures.** Automate DR testing: destroy a component, verify failover works, rebuild and verify recovery. Include in quarterly DR exercises. Infrastructure tests should cover the recovery path.

## Output Format
Infrastructure test suite with static analysis, unit tests, integration tests, and compliance checks in CI pipeline.

## Things to Avoid
- Skipping infrastructure tests because "it works in staging" (staging drift is real)
- Integration tests without cleanup (orphaned resources in test accounts, cost)
- Testing only the happy path (test failure modes and recovery)
` },
  { id: 'chaos-engineering', name: 'Chaos Engineering Practice', category: 'devops', description: 'Implement chaos engineering experiments to verify system resilience under real failure conditions.', tags: ['chaos-engineering', 'resilience', 'litmus', 'gremlin'], downloads: 2370, badge: '', date: '2026-04-05', content: `---
name: Chaos Engineering Practice
trigger: When implementing chaos engineering or resilience testing
version: 1.0.0
---

# Chaos Engineering Practice

## Purpose
Implement chaos engineering to proactively discover system weaknesses before they cause outages. Inject controlled failures in production-like environments to validate resilience.

## Core Rules

1. **Start with a hypothesis.** "When one pod crashes, the service continues to serve traffic with <1 second latency increase." Define expected behavior, inject failure, measure actual behavior. Unexpected results reveal weaknesses.
2. **Start small, expand gradually.** Begin with: kill a single pod, add 100ms network latency, fill disk to 90%. Progress to: kill a node, simulate region failure, corrupt data. Never start with large-blast-radius experiments.
3. **Run in production (carefully).** Staging environments have different traffic patterns and data. Production chaos provides real confidence. Start with off-peak hours. Have a kill switch to stop experiments instantly.
4. **Use chaos engineering tools.** Litmus (Kubernetes-native), Gremlin (SaaS, broad platform support), Chaos Monkey (Netflix, instance-level). Tools provide controlled injection, abort mechanisms, and experiment tracking.
5. **Fix findings and retest.** When an experiment reveals a weakness, fix it, then rerun the experiment to verify the fix. Track chaos experiments and findings in a backlog. Prioritize fixes by user impact.

## Output Format
Chaos experiment plan with hypothesis, failure injection method, success criteria, rollback procedure, and findings template.

## Things to Avoid
- Chaos experiments without monitoring in place (cannot observe the impact)
- Running experiments without team awareness and kill switch
- Chaos engineering as a one-time activity (run continuously to catch regressions)
` },
  { id: 'gitops-argocd', name: 'GitOps with ArgoCD', category: 'devops', description: 'Implement GitOps workflows with ArgoCD for declarative, version-controlled Kubernetes deployments.', tags: ['gitops', 'argocd', 'kubernetes', 'continuous-delivery'], downloads: 4050, badge: '', date: '2026-02-01', content: `---
name: GitOps with ArgoCD
trigger: When implementing GitOps workflows or configuring ArgoCD
version: 1.0.0
---

# GitOps with ArgoCD

## Purpose
Implement GitOps for Kubernetes deployments where Git is the single source of truth. ArgoCD continuously reconciles cluster state with the desired state in Git repositories.

## Core Rules

1. **Separate application code and deployment config repos.** App repo contains source code and CI pipeline. Config repo contains Kubernetes manifests/Helm values. CI builds images, config repo defines what is deployed. ArgoCD watches the config repo.
2. **Use Application CRDs for each service.** One ArgoCD Application per microservice per environment. Define source (git repo, path, revision), destination (cluster, namespace), and sync policy. Organize with Application Sets for multi-cluster.
3. **Configure sync policies carefully.** Automated sync: ArgoCD applies changes when Git changes. Manual sync: requires explicit approval. Use automated for staging, manual for production. Enable self-heal to revert manual kubectl changes.
4. **Implement progressive sync with waves.** Use sync-wave annotations to order resource creation: namespace (wave 0), configmaps/secrets (wave 1), deployments (wave 2), services (wave 3). Prevents dependency errors.
5. **Handle secrets in GitOps.** Never store plain secrets in Git. Use Sealed Secrets (encrypt in Git, decrypt in cluster), External Secrets Operator (fetch from Vault/AWS SM), or SOPS for encrypted values files.

## Output Format
ArgoCD Application definitions, repository structure, sync policies, and secret management integration.

## Things to Avoid
- Storing unencrypted secrets in the GitOps repository
- Auto-sync to production without approval gates
- Modifying cluster resources directly with kubectl (ArgoCD will revert or drift)
` },
  { id: 'environment-provisioning', name: 'Environment Provisioning', category: 'devops', description: 'Automate environment provisioning for consistent development, staging, and production setups.', tags: ['provisioning', 'environments', 'automation', 'iac'], downloads: 2910, badge: '', date: '2026-03-15', content: `---
name: Environment Provisioning
trigger: When automating environment creation or managing multiple environments
version: 1.0.0
---

# Environment Provisioning

## Purpose
Automate environment provisioning so that development, staging, and production environments are consistent and reproducible. Enable on-demand environment creation for feature branches and testing.

## Core Rules

1. **Define environments as code.** Same Terraform/Pulumi modules for all environments with different variable values. Environment differences should only be in scale (instance sizes, replica counts) and configuration (secrets, domains).
2. **Provision preview environments per PR.** Spin up a temporary environment for each pull request. Run integration tests against it. Provide a preview URL for manual review. Auto-destroy when the PR is merged or closed.
3. **Seed environments with representative data.** Anonymize production data for staging, or generate realistic synthetic data. Tests against empty databases miss real-world issues. Automate the data seeding process.
4. **Manage environment configuration centrally.** Use a configuration service or parameter store (AWS SSM, Consul KV) for environment-specific values. Applications fetch config at startup. Change config without redeployment.
5. **Track environment inventory.** Maintain a registry of all environments, their purpose, owner, and cost. Auto-tag ephemeral environments with creation time and PR number. Alert on environments older than expected lifetime.

## Output Format
Environment provisioning pipeline with IaC modules, variable files per environment, data seeding scripts, and cleanup automation.

## Things to Avoid
- Manual environment setup steps not captured in code (snowflake environments)
- Staging environments that drift significantly from production (false confidence)
- Ephemeral environments without automatic cleanup (cost waste)
` },
  { id: 'release-management', name: 'Release Management Process', category: 'devops', description: 'Implement structured release management with versioning, changelogs, and deployment coordination.', tags: ['release', 'versioning', 'changelog', 'deployment'], downloads: 3040, badge: '', date: '2026-02-28', content: `---
name: Release Management Process
trigger: When implementing release management or deployment coordination processes
version: 1.0.0
---

# Release Management Process

## Purpose
Implement structured release management that ensures quality, traceability, and coordination for software deployments. Balance release velocity with stability.

## Core Rules

1. **Use semantic versioning.** MAJOR.MINOR.PATCH. Major: breaking changes. Minor: new features, backward-compatible. Patch: bug fixes. Automate version bumping based on conventional commits (fix: -> patch, feat: -> minor, BREAKING CHANGE: -> major).
2. **Generate changelogs automatically.** Use conventional commits + changelog generators (standard-version, release-please). Group changes by type (Features, Bug Fixes, Breaking Changes). Include links to PRs and issues.
3. **Create release branches for coordination.** Branch release/1.2.0 from main. Only bug fixes merged to release branch. QA signs off on the release branch. Merge back to main after release. Tag the release commit.
4. **Coordinate multi-service releases.** When services must deploy together, document the deployment order. Use feature flags to deploy code without activating features. Activate features after all services are deployed.
5. **Automate release artifacts.** CI creates tagged Docker images, npm packages, or binary builds on git tag. Store in artifact registry with release metadata. Make artifacts immutable — never overwrite a released version.

## Output Format
Release workflow with versioning strategy, changelog generation, branch strategy, and deployment coordination checklist.

## Things to Avoid
- Manual changelog maintenance (always out of date)
- Releasing from feature branches (only release from release or main branches)
- Version numbers without git tags (cannot trace what code is in production)
` },
  { id: 'artifact-management', name: 'Artifact Management', category: 'devops', description: 'Manage build artifacts with proper versioning, storage, retention, and dependency proxying.', tags: ['artifacts', 'nexus', 'artifactory', 'packages'], downloads: 2280, badge: '', date: '2026-04-12', content: `---
name: Artifact Management
trigger: When managing build artifacts, package registries, or dependency proxying
version: 1.0.0
---

# Artifact Management

## Purpose
Manage build artifacts and dependencies with proper versioning, storage, and access control. Centralize artifact storage for reproducible builds and dependency management.

## Core Rules

1. **Use an artifact repository manager.** JFrog Artifactory or Sonatype Nexus for managing Docker images, npm packages, Maven artifacts, and PyPI packages. Proxies upstream registries for caching and availability.
2. **Enforce immutable versions.** Once an artifact version is published, it cannot be overwritten. Attempting to publish 1.2.3 twice should fail. This ensures reproducible builds. Use snapshot versions only for development.
3. **Proxy public registries.** Route npm install, pip install, and docker pull through your artifact manager. This provides: caching (faster builds), availability (survive upstream outages), and security scanning of dependencies.
4. **Implement retention policies.** Keep release artifacts indefinitely. Delete snapshot/development artifacts after 30 days. Delete unused cached artifacts after 90 days. Monitor storage usage and cost.
5. **Scan dependencies for vulnerabilities.** Integrate Snyk, Dependabot, or repository-native scanning. Block deployment of artifacts with critical vulnerabilities. Generate SBOM (Software Bill of Materials) for each release.

## Output Format
Artifact repository configuration with registry setup, retention policies, proxy configuration, and vulnerability scanning integration.

## Things to Avoid
- Direct dependency downloads from public registries in CI (unreliable, no caching)
- Mutable versions that change contents without version bump
- Missing cleanup policies (artifact storage grows unbounded)
` },
  { id: 'linux-administration', name: 'Linux Server Administration', category: 'devops', description: 'Administer Linux servers with proper user management, security hardening, and performance tuning.', tags: ['linux', 'sysadmin', 'security', 'performance'], downloads: 4510, badge: '', date: '2026-01-15', content: `---
name: Linux Server Administration
trigger: When administering Linux servers or hardening server security
version: 1.0.0
---

# Linux Server Administration

## Purpose
Administer Linux servers securely and efficiently. Apply hardening practices, manage users and permissions, and tune performance for production workloads.

## Core Rules

1. **Harden SSH access.** Disable root login (PermitRootLogin no). Disable password authentication (use key-based only). Change default port (optional, security through obscurity). Use fail2ban to block brute force attempts. Limit SSH to specific users.
2. **Manage users with least privilege.** Create named user accounts per person (no shared accounts). Use sudo for elevated privileges with specific command allowlists. Audit /etc/sudoers regularly. Lock accounts of departed team members.
3. **Keep systems updated.** Enable automatic security updates (unattended-upgrades on Debian, dnf-automatic on RHEL). Schedule full updates monthly with testing. Subscribe to security mailing lists for your distribution.
4. **Configure firewall rules.** Use ufw or firewalld. Default deny incoming, allow outgoing. Open only required ports (22, 80, 443). Log dropped packets. Use iptables directly only for complex rules.
5. **Tune kernel parameters.** Increase file descriptor limits (fs.file-max). Tune TCP settings for high-traffic servers (net.core.somaxconn, tcp_max_syn_backlog). Set vm.swappiness=10 for database servers. Document every sysctl change.

## Output Format
Server hardening checklist with SSH configuration, user management, firewall rules, and kernel tuning parameters.

## Things to Avoid
- Running services as root (create dedicated service users)
- Disabling SELinux/AppArmor instead of configuring it properly
- Manual configuration without documentation or automation
` },
  { id: 'systemd-services', name: 'Systemd Service Management', category: 'devops', description: 'Create and manage systemd service units with proper dependencies, restart policies, and resource limits.', tags: ['systemd', 'linux', 'services', 'init-system'], downloads: 3180, badge: '', date: '2026-03-08', content: `---
name: Systemd Service Management
trigger: When creating or managing systemd service units
version: 1.0.0
---

# Systemd Service Management

## Purpose
Create reliable systemd service units for applications with proper startup ordering, restart policies, and resource limits. Systemd is the standard init system for managing long-running processes on Linux.

## Core Rules

1. **Define service type correctly.** Type=simple for services that stay in foreground (most apps). Type=forking for traditional daemons that fork. Type=notify for services using sd_notify. Type=oneshot for scripts that run and exit.
2. **Configure restart policies.** Restart=on-failure for most services (restarts on non-zero exit). RestartSec=5 to avoid restart loops. StartLimitBurst=5 and StartLimitIntervalSec=300 to stop restarting after repeated failures.
3. **Set resource limits.** LimitNOFILE=65535 for high-connection servers. MemoryMax= for memory limits. CPUQuota= for CPU limits. These protect the system from runaway processes.
4. **Define dependencies and ordering.** After=network-online.target postgresql.service for services that need network and database. Wants= for soft dependencies. Requires= for hard dependencies that must be running.
5. **Run as dedicated users.** User=myapp, Group=myapp. Use DynamicUser=yes for sandboxed services. Set ProtectSystem=strict, ProtectHome=yes, ReadWritePaths=/var/lib/myapp for filesystem protection.

## Output Format
Systemd unit file with service configuration, dependencies, restart policy, resource limits, and security hardening.

## Things to Avoid
- Running services as root without ProtectSystem restrictions
- Type=simple for processes that fork (systemd thinks the fork is the main process exiting)
- Missing restart policies (service stays down after crash until manual restart)
` },
  { id: 'log-rotation', name: 'Log Rotation Configuration', category: 'devops', description: 'Configure log rotation to manage disk space with proper compression, retention, and archival strategies.', tags: ['log-rotation', 'logrotate', 'disk-management', 'linux'], downloads: 2130, badge: '', date: '2026-04-15', content: `---
name: Log Rotation Configuration
trigger: When configuring log rotation or managing log file disk usage
version: 1.0.0
---

# Log Rotation Configuration

## Purpose
Configure log rotation to prevent disk exhaustion from log file growth. Set up proper rotation schedules, compression, and retention that balance debuggability with storage constraints.

## Core Rules

1. **Rotate by size and time.** maxsize 100M ensures no single log file grows too large. daily/weekly rotation by time for predictable management. Use both: rotate daily OR when file exceeds 100MB, whichever comes first.
2. **Compress rotated logs.** compress and delaycompress (compress on second rotation, allowing the most recent rotated file to remain uncompressed for easy reading). Use gzip or zstd. Saves 80-90% storage.
3. **Set retention based on compliance needs.** rotate 14 keeps 14 rotated files. Match retention to your log aggregation pipeline — if logs are shipped to ELK within hours, local retention can be short (7 days). Compliance may require 90+ days.
4. **Handle log signals correctly.** Use copytruncate for applications that hold log files open (most apps). Use postrotate with kill -USR1 for services that support it (Nginx, Apache). postrotate ensures the service writes to the new file.
5. **Monitor log disk usage.** Alert when /var/log exceeds 80% capacity. Check for applications that log excessively (misconfigured debug logging in production). Use du -sh /var/log/* to identify the largest consumers.

## Output Format
Logrotate configuration with rotation schedule, compression, retention policy, and post-rotation commands.

## Things to Avoid
- Missing log rotation entirely (disk fills up, service crashes at 3 AM)
- Rotating without compression (wastes significant disk space)
- copytruncate on high-write logs (small window where lines can be lost during copy)
` },
];
