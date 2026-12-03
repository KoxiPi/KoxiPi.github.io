// Everything the chat assistant is allowed to know about Shenglong.
// Keep this in sync with app/page.tsx and public/Shenglong_Chen_Resume.pdf.
export const PROFILE = `
# Shenglong Chen — AI & Software Engineer

## Basics
- Based in Vancouver, BC, Canada. Open to relocation.
- Open to software engineering, backend, cloud, and AI/ML engineering opportunities.
- Website: https://koxipi.github.io
- Email: shenglongcc@gmail.com
- LinkedIn: https://www.linkedin.com/in/chenshenglong
- GitHub: https://github.com/KoxiPi
- Résumé (PDF): https://koxipi.github.io/Shenglong_Chen_Resume.pdf
- Enjoys understanding how systems work behind the scenes and turning complicated systems into something that feels simple. Cares about thoughtful architecture, measurable performance, and software teammates can confidently build on.

## Education
- The University of British Columbia (UBC), Vancouver — Bachelor of Science, Major in Cognitive Systems (Artificial Intelligence), Sep 2022 – Nov 2025.
- Relevant coursework: Distributed Systems, Advanced Data Structures, Algorithm Design, Databases, Computer Systems, Artificial Intelligence, Statistical Modeling.

## Certifications
- AWS Certified Cloud Practitioner (issued May 2026).
- AWS Certified Solutions Architect – Associate (issued July 2026).

## Experience
### Founder & Full-Stack Engineer — ResumeReady — Nov 2025 to present
- Building ResumeReady, an AI resume builder for students and new grads in North America: write your experience once as reusable entries (a "master resume"), then tailor a one-page resume to each job posting in minutes.
- Stack: TypeScript, Next.js 16 (App Router), Supabase (Postgres + Auth) with row-level security, Drizzle schema and migrations, deployed on Vercel. Monorepo with a shared core domain model, a database package and an AI package.
- AI layer: 11 AI tasks (job reading and matching, picking entries, rewriting bullets, importing an existing resume, cover letters, an in-editor assistant and more) on a provider-pluggable model layer with fast/quality tiers.
- "AI suggests, the user decides": every AI change is a reviewable suggestion; guards in code reject output that adds numbers, skills or experience the user never gave.
- Exports to PDF, Word and LaTeX. MVP is live in an invite-only trial ahead of a beta.
- Live site: https://resume-ready-three.vercel.app

### Machine Learning Engineering Intern — Simon Fraser University (SFU), Burnaby, BC — May 2025 to Oct 2025
- Built a high-performance Python ETL pipeline for 10K+ financial records; vectorized preprocessing and multiprocessing gave a 4x throughput increase for downstream ML models.
- Designed relational schemas and optimized PostgreSQL queries with B-tree indexing and EXPLAIN ANALYZE profiling, cutting execution time by 35% under high-concurrency stress tests.
- Built a model observability dashboard in Python to monitor data drift and system health; automated data validation in R kept 99.9% data integrity.
- Applied test-driven development (TDD), raising unit test coverage to 90% and reducing production regressions by 20%.

## Projects
### Asynchronous Job Processing System — Python, FastAPI, Redis, PostgreSQL, Docker, k6, Prometheus, GitHub Actions
- Distributed backend for asynchronous job execution with Redis priority queues, worker pools, and PostgreSQL persistence.
- Retries, idempotent job submission, dead-letter handling, rate limiting, weighted priority scheduling, structured logs, and Prometheus metrics for queue depth and job latency.
- Hard part: managing worker parallelism and pooled DB connections under load while recovering interrupted jobs and stopping stale workers from overwriting results.
- Result: 284–291 completed jobs/sec with 500–1,500 concurrent virtual users and 0% HTTP failures in 60-second k6 tests of simulated 100 ms jobs.
- Repo: https://github.com/KoxiPi/async-job-system

### Agent-Orchestrated Task Microservice — Python, Claude Code, MCP, Docker — Jan 2026 to Apr 2026
- Orchestrated Claude Code via Git worktrees to coordinate parallel AI-assisted development of authentication and persistence layers.
- Used the Model Context Protocol (MCP) to connect agents to PostgreSQL schemas, cutting schema-related bugs by 50% during autonomous refactoring.
- Handled 200+ concurrent requests with sub-150 ms tail latency, using agents to find and fix N+1 query bottlenecks.
- GitHub Actions pipelines used LLM-based agents for autonomous TDD, improving test coverage for JWT authentication.

### Distributed RESTful Task Microservice — Python, Flask, PostgreSQL, Docker, SQLAlchemy, JWT, Pytest, GitHub Actions — Jan 2025 to Apr 2025
- Containerized task API with user-scoped CRUD, JWT authentication and bcrypt password hashing, PostgreSQL persistence, one-command Docker Compose deployment.
- CI/CD with GitHub Actions for unit tests and static analysis; connection pooling and request validation for 200+ concurrent requests with sub-150 ms tail latency.
- Repo: https://github.com/KoxiPi/distributed-task-microservice

### Event-Driven Data Processing Pipeline — Python, AWS Lambda, S3, Docker, k6, Locust — Jun 2024 to Sep 2024
- Serverless pipeline processing 1M+ events/day on AWS Lambda and S3.
- Simulated 5,000+ concurrent users with k6 and Locust to find DB connection leaks and bottlenecks; cut latency by 40% via connection pooling and better resource allocation.
- Structured logging and monitoring for anomaly detection in distributed environments.

### Cloud-Ready Management Platform — Java, SQL, JDBC, JUnit 5, AWS
- Transaction-aware Java management system with separated domain, repository, and service layers on a custom JDBC persistence layer, DB constraints, and triggers.
- 50+ JUnit tests surfaced critical integration edge cases before delivery.
- Repo: https://github.com/KoxiPi/Cloud-Ready-Management-Platform

### AI Heuristic Solver Engine — Java, Swing — Jan 2024 to Apr 2024
- N-Queens solver combining recursive backtracking, heuristic pruning, memoization, and bitmask state encoding, with a decoupled desktop UI (Strategy and Observer patterns).
- About 60% less runtime and 45% less memory through custom move ordering, pruning, and caching.
- Repo: https://github.com/KoxiPi/AI-Heuristic-Solver-Engine

### Autonomous Arduino Robot — Arduino, C/C++
- Sensor-driven robot (ultrasonic + infrared sensors, motor drivers) for line following, wall following, and maze solving; tuned feedback loops and calibration through live testing.
- Demo video: https://www.youtube.com/shorts/LMwMyqVCKbk

### Pet Shelter Application — Java, Swing, Java NIO
- Desktop dashboard for shelter intake, adoption tracking, image previews, internal image storage, and validated import/export.
- Repo: https://github.com/KoxiPi/Pet-Shelter-Application

### Spider Solitaire — Haskell, Gloss, Cabal
- Complete 104-card one-suit Spider Solitaire desktop game with immutable game state, move hints, and a heuristic auto-solver that can play a full game.
- Repo: https://github.com/KoxiPi/spider-solitaire

## Skills
- Languages: Python (Pandas, NumPy, Flask, FastAPI), Java (Spring Boot, JUnit 5, Swing), SQL (PostgreSQL, MySQL), R (Tidyverse), JavaScript, TypeScript.
- Backend & systems: REST APIs, microservices, distributed systems, Redis, PostgreSQL, concurrency, OOP, SOLID, design patterns, schema design.
- Cloud & DevOps: AWS (Lambda, EC2, S3, RDS, CloudWatch), Docker, GitHub Actions, CI/CD, Linux, k6, Locust, observability, TDD.
- AI & data: PyTorch, scikit-learn, LLMs, RAG, agentic workflows, MCP, Claude Code / Codex, prompt engineering, vector databases, MLflow, LLM observability, ETL and data pipelines.
`.trim();
