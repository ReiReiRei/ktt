---
lang: en
page: resume
title: "Dmitry Lakhvich — Full Resume / CV"
description: "Full curriculum vitae of Dmitry Lakhvich — Head of Data Platform, AI Infrastructure Architect, Creator of Yabanin Core, Lecturer at BMSTU."
name: "Dmitry Lakhvich"
handle: "@ktt"
role: "Head of Data Platform · Product & Engineering at YABANIN"
headline: "Making AI useful, profitable, and under your control."
location: "Data & AI Platforms · Banking · Telecom · E-Commerce · Proptech"
updated: "2026-12"
avatar: "assets/avatar.jpg"
links:
  - label: "LinkedIn"
    url: "https://www.linkedin.com/in/dmitry-lakhvich/"
    primary: true
  - label: "YABANIN"
    url: "https://yabanin.ai/"
  - label: "GitHub"
    url: "https://github.com/ReiReiRei"
  - label: "Yabanin GitHub"
    url: "https://github.com/yabaninai"
  - label: "DEV.to"
    url: "https://dev.to/ktt"
  - label: "ORCID"
    url: "https://orcid.org/0000-0002-2267-4204"
highlights:
  - value: "15+ yrs"
    label: "Data & AI platforms"
  - value: "~95%"
    label: "HelpDesk AI accuracy (5k+ msgs)"
  - value: "−38%"
    label: "Median support queue wait"
  - value: "11+ yrs"
    label: "University Big Data teaching"
---

# Dmitry Lakhvich

## Profile

I build data and AI platforms that have to pay for themselves.

Over **15+ years** I have led data engineering, high-load backend/data systems, and platform development across **banking, telecom, e-commerce, and proptech** — spanning system architecture, team building, and cross-business negotiation. My current focus is practical enterprise AI: helping mid-size and growth companies achieve positive ROI from LLMs and coding agents while preserving data boundaries, auditability, and cost control.

---

## Experience

### Product & Engineering (Creator & Architect) — YABANIN
*Current · Self-Hosted AI Infrastructure & Agent Workflows · [yabanin.ai](https://yabanin.ai/)*

- Lead product architecture and hands-on engineering for **YABANIN** and **RAIDER**, combining open-source foundations with enterprise deployment discipline.
- Designed and built **[Yabanin Core](https://github.com/yabaninai/yabanin-core)** (`Go`, `PostgreSQL`, `Redis`, `Apache-2.0`), a self-hosted AI inference gateway supporting OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/files`, `/v1/batches`), Anthropic (`/v1/messages`), and Codex (`/v1/responses`) protocols:
  - **Agent identity & fail-closed budgets:** agents without a configured budget cannot spend (`403`); budget store outages fail closed (`503`); opt-in pre-request reservation mode closes concurrent overspend races.
  - **Delegated child keys:** parent agents mint time-bounded child keys (up to 90-day TTL) with budget caps locked against remaining parent headroom and intersected MCP server grants.
  - **Deterministic policy & routing:** allow-lists and policy checks written in `expr`, `Starlark`, or `Lua` with deterministic step budgets; easy/medium/hard tier routing with explicit `X-Yabanin-Decision` response headers, retries, fallbacks, circuit breakers, and shadow replay.
  - **Task & PR cost attribution:** links `X-Yabanin-Task` request headers to `Yabanin-Task` Git commit trailers, streaming events asynchronously via Redis Streams into PostgreSQL with dead-letter recovery.
  - **Deployment flexibility:** local Docker Compose quickstart with mock provider, Kubernetes/Helm for cloud teams, and verifiable air-gapped bundles (checksums, cosign signatures, SBOM).
- Designed and built **[RAIDER](https://github.com/yabaninai/raider)** (`Scala 3`, `ZIO 2`, `MIT`), a composable agent-workflow engine and headless CLI/REPL for inspecting repositories, applying code changes, running verification gates, and coordinating reviews locally or in CI.

### Head of Data Platform — M2 (Real Estate Ecosystem)
*December 2023 – present · Proptech · Moscow, Russia*

- Established the Data & Analytics department with a data and systems analysis team and a data platform engineering team. Hire and mentor engineers and analysts, review performance, and plan promotions and career development.
- Own the platform roadmap and annual budget for people, infrastructure, and tooling. Work with business teams to set priorities, forecast capacity, and decide which AI pilots to take into production.
- Set architectural standards, service levels, monitoring, and operational procedures for the data platform. Select new tools and decide when to retire legacy systems. The stack includes Trino, dbt, Airflow, ClickHouse, Iceberg, Spark, DataHub, Kubernetes, and Superset.
- Architected and deployed M2's internal self-hosted AI platform (`Open WebUI`, `LiteLLM`, `llama.cpp`, `Gemma 3 27B` on dedicated NVIDIA A100 GPU in Yandex Cloud) around three economic layers: fixed availability cost, team-level token attribution, and application business metrics.
- Evaluated preemptible vs. dedicated GPU capacity (~5,000 RUB/day vs. ~11,800 RUB/day on a ~353,000 RUB/month VM bill where the A100 represented ~83% of compute spend); selected dedicated capacity to guarantee 24/7 production availability for internal users.
- Achieved **195 active users** (~33% of ~600 employees) organically via the internal "M2 Typewriter" interface (drafting, analysis, document retrieval) with zero mandatory rollout.
- Built and piloted **Marsik**, a HelpDesk AI routing agent focused on Electronic Registration (**5,000+ messages**): reached **~95% classification accuracy**, a **33% reduction in first-line routine work** on the target topic, and a **38% reduction in median queue waiting time** across all support topics.
- Delivered a commercial department document parsing and summarization pilot through the shared platform interface — intentionally deferring CRM write integration until output quality and workflow economics justified engineering and maintenance overhead.

### Uzum Technologies & KazanExpress

- **Head of Data Platform, Uzum Technologies** · February 2023 – December 2023.
- **Head of Data Engineering Department, KazanExpress** · September 2022 – December 2023.

Across these overlapping roles, designed data platforms for Uzum Market and the wider Uzum ecosystem. Led data engineering teams, allocated people and resources, and agreed on architecture and delivery processes with the ecosystem's businesses.

### Lead Data Engineer / Product Owner — T Bank
*January 2022 – February 2023*

Owned the bank's Trino-based data virtualization product.

### Entrepreneur — Antler
*June 2022 – August 2022*

### Head of Big Data Platform — Rosbank
*September 2021 – December 2021*

Reported to the Chief Data Officer. Investigated options for a new data platform and owned the product and its proposed architecture.

### Head of Development Team — Tele2
*November 2019 – December 2021*

Built a five-person data engineering team from scratch and owned its engineering service. Designed the lake and warehouse architecture, deployed the initial on-premises Airflow, Kubernetes, and GitLab infrastructure, and introduced code review and CI/CD. Worked with analysts and support teams to take data products from development into operation.

### Data Engineer — Lamoda
*November 2018 – November 2019*

Designed and built data lake and warehouse pipelines with Spark, Hive, and Airflow. Provided technical leadership to R&D and analytics teams on data quality, governance, and pipeline operations.

### Data Engineer / Senior Scala Software Engineer — MaximaTelecom
*April 2017 – December 2018*

Built distributed Scala applications with Akka Cluster, designed a Hadoop compute cluster, and processed IoT streams with Kafka, Flume, and Spark Streaming. Projects included Wi-Fi user positioning, detection of fraudulent hotspots, and hyperlocal targeting.

### Senior Software Engineer — Raiffeisenbank
*June 2018 – November 2018*

Implemented banking backend services in Scala.

### Senior Research Engineer — Tookitaki
*April 2018 – July 2018*

Built machine-learning pipelines, provided technical leadership to the data science team, and advised on distributed data processing.

### Senior Software Engineer — Luxoft, Russian Post project
*July 2016 – March 2017*

Developed Scala and Java services for event processing and scheduling. Wrote Spark batch jobs and streaming pipelines using Kafka, Cassandra, and PostgreSQL; built shared libraries and managed cluster workflows.

### Big Data Engineer — Optimal Management LLC / Bauman MSTU
*September 2013 – July 2016*

Built tools to optimize supply chains and transfer prices for multinational companies. Combined distributed computation on Hadoop and Spark with IBM ILOG CPLEX and developed Scala services for the optimization tools.

### Software Engineer — IBM
*April 2015 – June 2016*

Developed Linux device drivers and networking features for IBM System z. Improved network support for KVM and z/VM guests, maintained continuous test environments, and prepared backports for customers.

### Software Engineer — Central Institute of Automatics and Hydraulics
*February 2012 – April 2015*

Developed real-time software for embedded systems, Linux kernel modules and PCI drivers, and protocols for exchanging data between system components.

---

## Open-Source Projects & Community

- **[yabaninai/yabanin-core](https://github.com/yabaninai/yabanin-core)** *(Go · Apache-2.0)* — Self-hosted AI inference gateway with scoped agent keys, fail-closed budgets, child-key delegation, caching, routing, and audit logs.
- **[yabaninai/raider](https://github.com/yabaninai/raider)** *(Scala 3 · ZIO 2 · MIT)* — Composable coding-agent workflows for local engineering and CI pipelines.
- **[ReiReiRei/spark_easy_datalake](https://github.com/ReiReiRei/spark_easy_datalake)** *(Scala)* — Apache Spark utilities for building streamlined data lakes.
- **[@hadoopusers](https://t.me/hadoopusers)** *(Telegram · 5,100+ members)* — Founder and organizer of the Data Engineers technical community and ecosystem channels (`@dataengi`, `@datajobs`, `data-spletni`).

---

## Speaking & Technical Articles

| Date | Venue / Platform | Title | Link |
| --- | --- | --- | --- |
| Nov 2026 | AI Tinkerers Tokyo (Cybozu) | *Putting a gateway between coding agents and models: allow-lists, budgets and an audit trail* | [Talk Page](https://tokyo.aitinkerers.org/talks/rsvp_TENzzCFk_JU) |
| Nov 2026 | DEV Community | *Yabanin Core: an open-source gateway with own keys and budgets for AI agents* | [Article](https://dev.to/ktt/yabanin-core-an-open-source-gateway-with-own-keys-and-budgets-for-ai-agents-4jdb) |
| Oct 2026 | LinkedIn Pulse | *What Does It Cost an AI Agent to Finish the Job?* (430+ reactions) | [Article](https://www.linkedin.com/pulse/what-does-cost-ai-agent-finish-job-dmitry-lakhvich-iikqf) |
| 2026 | WB Tech (YouTube) | *AI for a Mid-Sized Company — M2 Case Study (in Russian)* | [Video](https://www.youtube.com/watch?v=sQf-9p31NV0) |
| May 2025 | Spark Meetup, Moscow | *Spark and Trino: when to use them together and when not to* | [Programme](https://networkly.app/event/spark-meetup-29-05-2025_5063) |
| 2019 | Northeast Scala Symposium | *Apache Spark Streaming: The Easy Path to Data Lake* | [Video](https://www.youtube.com/watch?v=OJiJcs3a4-s) |

---

## Teaching & Volunteer Experience

### Tutor / Lecturer — Bauman Moscow State Technical University (BMSTU)
*Oct 2015 – Present (11+ years) · Moscow, Russia*

- Teaching university students modern Big Data technology stacks (Apache Hadoop ecosystem and distributed data processing) and how to apply them to real-world engineering workloads.

---

## Academic Publications

*Profiles: [ORCID 0000-0002-2267-4204](https://orcid.org/0000-0002-2267-4204) · [IEEE Xplore](https://ieeexplore.ieee.org/author/466715830149381) · [DBLP](https://dblp.org/pid/196/0810)*

1. **Sukhobokov A.A., Gapanyuk Y.E., Vetoshkin A.A., Mironova A.R., Nikolskiy D.R., Morozevich M.A., Klyukin N.A., Afanasev R.A., Lakhvich D.S.** — *Universal Data Model as a Way to Build Multi-Paradigm Data Lakes*. *2024 9th International Conference on Big Data Analytics (ICBDA)*, IEEE, Tokyo, Japan, Mar 2024, pp. 203–211. DOI: `10.1109/ICBDA61153.2024.10607189` ([IEEE Xplore](https://ieeexplore.ieee.org/document/10607189/))
2. **Sukhobokov A.A., Sukhobokov A.V., Lakhvich D.S., Tikhonov I.V.** — *Problems and prospects of creating APS for multinational companies*. Software Products and Systems, 2016, Vol. 29, No. 4, pp. 5–14. [DOI](https://doi.org/10.15827/0236-235X.116.005-014)
3. **Sukhobokov A., Baklikov V., Lakhvich D., Sukhobokov A., Tikhonov I.** — [An Approach to Improvement of Master's and PhD Studies in Data Processing and Management Systems](https://doi.org/10.4018/978-1-5225-3395-5.ch013). In: *Handbook of Research on Engineering Education in a Global Context*, pp. 138–153.
4. **Lakhvich D.** — *Supply Chains and Transfer Prices Optimization Using Apache Hadoop Infrastructure and IBM ILOG CPLEX Solver*. Cloud of Science, 2015, Vol. 2, No. 3, pp. 430–436.
5. **Sukhobokov A., Lakhvich D.** — [The Big Data Tools Impact on Development of Simulation-Concerned Academic Disciplines](https://doi.org/10.7463/0315.0761354). *Science and Education of the Bauman MSTU*.
6. **Lakhvich D.** — [Using CAPTCHA in a Massive Free Association Experiment on the Internet](https://ceur-ws.org/Vol-1197/paper25.pdf). AIST (Supplement), 2014, pp. 167–171.

---

## Technical Skills

- **Programming Languages:** `Go` `Scala (Scala 3 / ZIO 2)` `SQL` `Java` `Python`
- **AI & LLM Infrastructure:** `Self-Hosted LLMs` `llama.cpp` `Yabanin Core` `LiteLLM` `Open WebUI` `AI Gateways` `Agentic SDLC` `Tokenomics & Budgets` `Policy Engines (expr / Starlark / Lua)` `Semantic Caching (pgvector)`
- **Data Platforms & Analytics:** `Data Warehouses` `Data Lakes / Lakehouse` `Apache Spark / Streaming` `Apache Hadoop` `Trino` `BI` `High-Load Distributed Systems`
- **Databases, Infra & DevOps:** `PostgreSQL` `Redis / Redis Streams` `Kubernetes` `Helm` `Docker` `CI/CD` `Air-Gapped Releases` `Yandex Cloud`
- **Leadership:** `Platform Strategy` `Engineering Management` `Unit Economics & ROI` `Cross-Business Negotiation` `Architecture Governance`

---

## Education

### Bauman Moscow State Technical University (BMSTU)
*2015 – 2023 · Postgraduate Diploma*

- Research and postgraduate training in Data Processing and Management Systems, distributed optimization, and Big Data platforms.

### Bauman Moscow State Technical University (BMSTU)
*2007 – 2015 · Rocket Science & Computer Science*

- Engineering & Master's-level education combining rocket science and computer science (2007–2013; 2013–2015).

---

## Languages

- **Russian** — Native or bilingual proficiency
- **English** — Full professional proficiency
- **Japanese** — Elementary proficiency *(actively studying)*
