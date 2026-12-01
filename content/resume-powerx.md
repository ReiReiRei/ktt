---
lang: en
page: resume
robots: "noindex, nofollow"
title: "Dmitry Lakhvich — AI Platform & Inference Infrastructure Architect (PowerX)"
description: "Tailored CV of Dmitry Lakhvich for PowerX — Hands-on AI Platform, Inference Layer (NVIDIA A100/L40, Apple Silicon, bare-metal & cloud), and Data Infrastructure Architect."
name: "Dmitry Lakhvich"
handle: "@ktt"
role: "AI Platform & Inference Infrastructure Architect · Head of Data Platform"
headline: "Building self-hosted AI platforms, bare-metal & cloud GPU inference stacks, and accountable AI infrastructure — aligned with PowerX's Compute × Power vision."
location: "AI Infrastructure · Private AI · Data Platforms · English / Studying Japanese"
updated: "2026-12"
avatar: "assets/avatar.jpg"
links:
  - label: "LinkedIn"
    url: "https://www.linkedin.com/in/dmitry-lakhvich/"
    primary: true
  - label: "YABANIN"
    url: "https://yabanin.ai/"
  - label: "yabanin-core (GitHub)"
    url: "https://github.com/yabaninai/yabanin-core"
  - label: "GitHub"
    url: "https://github.com/ReiReiRei"
  - label: "AI Tinkerers Tokyo Talk"
    url: "https://tokyo.aitinkerers.org/talks/rsvp_TENzzCFk_JU"
highlights:
  - value: "250 users"
    label: "Internal AI platform perimeter"
  - value: "A100 · L40 · Apple"
    label: "Bare-metal, cloud & Apple Silicon"
  - value: "15+ yrs"
    label: "Data & distributed platforms"
  - value: "~95% / −38%"
    label: "HelpDesk AI accuracy & wait cut"
---

# Dmitry Lakhvich

## Profile & Alignment with PowerX

Hands-on **AI Platform & Data Infrastructure Architect** with **15+ years** designing, building, and operating high-load distributed data platforms and production self-hosted AI systems across proptech, banking, telecom, and e-commerce.

Most recently I have focused directly on **building an internal AI platform end to end** — covering both the **AI service layer** (text processing, audio recognition, retrieval, and operational agents inside a private corporate perimeter) and the **inference infrastructure layer** across **bare-metal servers, cloud VMs, NVIDIA GPUs (`L40`, `A100`, and other cards), and Apple Silicon**. I both **personally deployed and operated the infrastructure** and **managed the engineering team** behind it.

Along the way I earned hard-won practical lessons — GPU availability vs. cost trade-offs, serving stability, resource contention under concurrent workloads, operational maintenance overhead, and proving real unit economics before scaling hardware. That hands-on experience is why **PowerX's Compute × Power direction (`Mega Power DC` modular private/edge AI compute)** strongly appeals to me: I am deeply interested in going further into production AI compute infrastructure, inference stacks, observability, and resilient on-prem AI deployments.

---

## Relevant Experience

### AI Infrastructure & Product Architect — YABANIN
*Current · Self-Hosted AI Gateway, Governance & Agent Workflows · [yabanin.ai](https://yabanin.ai/)*

- Architected and implemented **[Yabanin Core](https://github.com/yabaninai/yabanin-core)** (`Go`, `PostgreSQL`, `Redis`, `Apache-2.0`) — a self-hosted AI inference gateway built to run on laptops, Kubernetes/Helm clusters, or **air-gapped / on-prem environments** (verifiable offline bundles with checksums, cosign signatures, and SBOMs).
- **Access control, budgets & multi-tenant governance:** per-agent scoped identities, fail-closed budget enforcement (`403` without budget, `503` if budget store is unreachable), pre-request reservation mode to prevent concurrent overspend, and delegated child keys with bounded TTL and MCP grant intersection.
- **Routing, resilience & observability:** OpenAI/Anthropic/Codex-compatible endpoints routing across local self-hosted inference (e.g., `llama.cpp`) and external providers; policy engine (`expr`, `Starlark`, `Lua`) with deterministic step budgets; retries, fallbacks, circuit breakers, shadow replay, Redis exact caching, `pgvector` semantic caching, and asynchronous audit logging via Redis Streams into PostgreSQL with dead-letter recovery.
- **Debugging real concurrency failures:** diagnosed and resolved a connection-pool self-deadlock under constrained 4-CPU CI load during crash recovery (presented live in code at **AI Tinkerers Tokyo**, Nov 2026).
- Built **[RAIDER](https://github.com/yabaninai/raider)** (`Scala 3`, `ZIO 2`, `MIT`), a composable workflow engine for automated repository inspection, testing, and CI agent orchestration.

### Head of Data Platform & Internal AI Platform Lead — M2 (Real Estate Ecosystem)
*Proptech Ecosystem (~600 employees) · Hands-On Infrastructure Deployment & Team Management*

- **End-to-end AI Platform ownership:** personally deployed core infrastructure components while managing the platform engineering team — spanning the **inference layer**, **API gateway & accounting**, and **internal AI services** within a controlled corporate user perimeter.
- **Platform scale & services (250 users):** grew adoption to **250 internal users** across an internal corporate perimeter supporting **text processing services** (drafting, parsing, summarization, document retrieval) and **audio recognition / transcription services** alongside operational AI agents.
- **Heterogeneous inference infrastructure:** deployed and operated model inference (`llama.cpp`, `Open WebUI`, `LiteLLM`, `Gemma 3 27B`) across **NVIDIA GPUs (`L40`, `A100`, and other cards)**, **Apple Silicon**, **bare-metal servers**, and **cloud VMs (Yandex Cloud)**.
- **Availability, hardware economics & operational trade-offs:** evaluated preemptible vs. dedicated A100 capacity (~5,000 RUB/day vs. ~11,800 RUB/day where GPU represented ~83% of a ~353,000 RUB/month VM bill); rejected preemptible nodes for 24/7 production availability and implemented team-level token accounting, budgets, and spending visibility.
- **Measured production impact:** delivered **Marsik** (HelpDesk AI routing pilot across 5,000+ messages) achieving **~95% classification accuracy** on Electronic Registration, **−33% first-line routine workload**, and **−38% median queue waiting time** across all support topics; validated commercial document parsing/summarization inside the shared interface before committing to costly CRM integration.
- **Hard-won infrastructure lessons:** gained direct practical experience with real-world trade-offs of self-hosted AI — availability vs. compute cost, serving stability, resource contention under concurrent workloads, ongoing operational overhead, and separating hype from measurable business value.

### Data Platform Architecture & Engineering Leadership (Prior 10+ Years)
*Banking · Telecom · E-Commerce · Proptech · Russia, Singapore, Uzbekistan*

- Led distributed data engineering, data warehouse / lakehouse architecture, high-load processing pipelines (**Apache Spark**, **Apache Hadoop**, **Scala**, **Trino**, **SQL**), and BI platforms from hands-on architecture through team leadership and cross-business negotiation.
- Operated production distributed clusters and data ingestion/preprocessing workflows at scale across international and enterprise environments.

---

## Core Infrastructure & Technical Stack

- **AI Inference & Serving:** `NVIDIA A100 / L40 / GPU Serving` `Apple Silicon Inference` `Bare-Metal & Cloud GPU Ops` `llama.cpp` `LiteLLM` `Yabanin Core` `Open WebUI` `Audio Recognition & Text AI Pipelines`
- **Orchestration, Storage & Ops:** `Linux` `Docker` `Kubernetes` `Helm` `CI/CD` `Air-Gapped Deployments` `PostgreSQL` `pgvector` `Redis / Redis Streams` `Yandex Cloud`
- **Data Processing & Distributed Systems:** `Apache Spark / Spark Streaming` `Apache Hadoop` `Trino` `Data Warehouses & Lakehouses` `High-Load Distributed Systems`
- **Programming & Policy Languages:** `Go` `Scala (Scala 3 / ZIO 2)` `SQL` `Java` `Python` `expr / Starlark / Lua`
- **Security, Observability & FinOps:** `Access Control & Scoped Keys` `Private / On-Prem Data Boundaries` `Tokenomics & GPU Unit Economics` `Audit Trails` `SLAs & Availability Design`

---

## Selected Talks, Writing & Research

- **AI Tinkerers Tokyo (Nov 2026, Nihonbashi / Cybozu)** — Live-code demo: *[Putting a gateway between coding agents and models: allow-lists, budgets and an audit trail](https://tokyo.aitinkerers.org/talks/rsvp_TENzzCFk_JU)*
- **LinkedIn Pulse (Oct 2026)** — *[What Does It Cost an AI Agent to Finish the Job?](https://www.linkedin.com/pulse/what-does-cost-ai-agent-finish-job-dmitry-lakhvich-iikqf)* (430+ reactions) — detailed breakdown of GPU cost, availability, team attribution, and application ROI at M2.
- **DEV Community (Nov 2026)** — *[Yabanin Core: an open-source gateway with own keys and budgets for AI agents](https://dev.to/ktt/yabanin-core-an-open-source-gateway-with-own-keys-and-budgets-for-ai-agents-4jdb)*
- **WB Tech (2026)** — *[AI for a Mid-Sized Company (in Russian)](https://www.youtube.com/watch?v=sQf-9p31NV0)* · **Northeast Scala Symposium (2019)** — *[Apache Spark Streaming: The Easy Path to Data Lake](https://www.youtube.com/watch?v=OJiJcs3a4-s)*
- **Academic Publications (5 peer-reviewed papers, 2014–2016):** distributed optimization on Apache Hadoop + IBM CPLEX, APS systems, and data-management engineering education ([ORCID 0000-0002-2267-4204](https://orcid.org/0000-0002-2267-4204) · [IEEE Xplore](https://ieeexplore.ieee.org/author/466715830149381)).

---

## Education, Teaching & Languages

- **Bauman Moscow State Technical University (BMSTU)** — Postgraduate Diploma (2015–2023); Rocket Science & Computer Science (2007–2015).
- **University Tutor (BMSTU, 2015 – Present)** — Teaching Big Data stacks (Apache Hadoop & distributed data systems) for 11+ years; founder/organizer of **[@hadoopusers](https://t.me/hadoopusers)** (5,100+ Data Engineers).
- **Languages:** **English** (Full professional proficiency) · **Russian** (Native) · **Japanese** (Elementary — actively studying).
