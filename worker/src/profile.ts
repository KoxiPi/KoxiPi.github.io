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
- Building ResumeReady, an AI resume platform for job seekers ("All your experience in one place. A resume for every job."). Users write their experience once in a master library, then make a one-page resume tailored to each job they apply for.
- Import: upload an existing resume (PDF, Word or text); AI splits it into entries the user confirms before they are saved.
- Match job: paste a job posting; AI reads its hard and soft skills and requirements, and every resume is scored against it the way an ATS keyword search would, showing the skills found, the missing ones, and skills the resume writes differently from the posting.
- Tailor: makes a tailored copy for the job with a live score, missing skills to add, which entries to keep, fixes, and AI rewrites in the job's wording, without touching the original resume or the library.
- Editor: what-you-see-is-what-you-get one-page US Letter resume with six ATS-readable templates; "Fix formatting" fits a resume on one page without changing a word; writing notes flag weak lines (rules plus an optional AI review); an in-editor assistant answers questions about the resume.
- Cover letters: written from the resume and the posting, then refined with quick changes and questions only the user can answer.
- Exports to PDF, Word, LaTeX (opens in Overleaf) and plain text.
- Principle: AI suggests, the user decides. Every AI change is shown first and only counts once accepted; guards in code drop any number, skill or personal fact the user never gave, in resumes and in cover letters.
- Engineering highlights: each posting is parsed once by AI and reused across matching, tailoring and cover letters, while resumes are scored in the browser with no further model calls; every resume keeps its own copy of library entries, with sync status and a side-by-side diff that pairs lines by similarity; the editor, PDF, Word and LaTeX share one style table and paginate identically.
- Tech: TypeScript, pnpm + Turborepo monorepo (shared core domain package, database package, AI package), Next.js 16, React 19, Supabase (Postgres, email-code sign-in) with row-level security, Drizzle schema and migrations, Vercel AI SDK. 11 AI workflows on a provider-pluggable model layer with fast/quality tiers. 450+ automated unit and integration tests. Deployed on Vercel from main.
- Status: live in an invite-only trial ahead of a public beta.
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
