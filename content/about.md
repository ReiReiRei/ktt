---
lang: en
page: about
title: "Dmitry Lakhvich — Data & AI Platforms"
description: "I build data and AI platforms that have to pay for themselves. Making AI useful, profitable, and under your control."
name: "Dmitry Lakhvich"
handle: "@ktt"
role: "Head of Data Platform · Product & Engineering at YABANIN"
headline: "Making AI useful, profitable, and under your control."
location: "Data & AI Infrastructure · Banking · Telecom · E-Commerce · Proptech"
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
  - label: "DEV.to"
    url: "https://dev.to/ktt"
  - label: "ORCID"
    url: "https://orcid.org/0000-0002-2267-4204"
highlights:
  - value: "15+ yrs"
    label: "Data & AI platforms"
  - value: "~95%"
    label: "HelpDesk AI routing accuracy"
  - value: "−38%"
    label: "Median support queue wait"
  - value: "5,100+"
    label: "Data Engineers community"
---

# Dmitry Lakhvich

I build data and AI platforms that have to pay for themselves.

Over **15+ years** I have led data engineering, high-load distributed systems, and platform initiatives across **banking, telecom, e-commerce, and proptech** — from systems architecture to team leadership and cross-business negotiation. Today my focus is practical: how mid-size and growth companies turn AI from an open-ended experiment into a working operation with clear ownership, strict data boundaries, and positive ROI.

> **Own your AI** — even if you rely on hosted models today.

## What I Am Building Now

### YABANIN — Product & Engineering
*Self-hosted AI infrastructure & agentic engineering workflows · [yabanin.ai](https://yabanin.ai/)*

- **[Yabanin Core](https://github.com/yabaninai/yabanin-core)** *(Go · Apache-2.0)* — A self-hosted AI inference gateway sitting between coding agents, apps, and model providers. Treats each agent as a first-class identity with **deny-by-default fail-closed budgets**, delegated child keys (bounded TTL, budget headroom, and MCP grant intersection), model allow-lists, deterministic/ML routing (`X-Yabanin-Decision`), exact & semantic caching, and task/PR cost attribution via `X-Yabanin-Task` and Git commit trailers.
- **[RAIDER](https://github.com/yabaninai/raider)** *(Scala 3 · ZIO 2 · MIT)* — Composable coding-agent workflows that inspect repositories, modify code, run verification checks, and coordinate reviews locally or in CI.

### M2 — Head of Data Platform
*Proptech ecosystem (~600 employees)*

- Led Data Platform development and built M2's internal self-hosted AI platform (`Open WebUI`, `LiteLLM`, `llama.cpp`, `Gemma 3 27B`, dedicated A100 GPU on Yandex Cloud) with per-team token accounting and 24/7 production availability.
- Reached **195 organic users** (~1/3 of employees) without mandatory rollout and delivered **Marsik** (HelpDesk routing pilot across 5,000+ messages: **~95% classification accuracy**, **−33% L1 routine work** on Electronic Registration, **−38% median queue wait time** across all topics).

## Selected Talks & Writing

- **Nov 2026 · AI Tinkerers Tokyo** — *[Putting a gateway between coding agents and models: allow-lists, budgets and an audit trail](https://tokyo.aitinkerers.org/talks/rsvp_TENzzCFk_JU)* (live-code demo at Cybozu, Nihonbashi)
- **Nov 2026 · DEV Community** — *[Yabanin Core: an open-source gateway with own keys and budgets for AI agents](https://dev.to/ktt/yabanin-core-an-open-source-gateway-with-own-keys-and-budgets-for-ai-agents-4jdb)*
- **Oct 2026 · LinkedIn Pulse** — *[What Does It Cost an AI Agent to Finish the Job?](https://www.linkedin.com/pulse/what-does-cost-ai-agent-finish-job-dmitry-lakhvich-iikqf)* (430+ reactions)
- **2026 · WB Tech (YouTube)** — *[AI for a Mid-Sized Company — M2 Case Study (in Russian)](https://www.youtube.com/watch?v=sQf-9p31NV0)*
- **2019 · Northeast Scala Symposium** — *[Apache Spark Streaming: The Easy Path to Data Lake](https://www.youtube.com/watch?v=OJiJcs3a4-s)*

## Community & Teaching

- **Bauman Moscow State Technical University (BMSTU)** — Tutor since 2015, teaching students modern Big Data stacks and distributed processing (Apache Hadoop ecosystem). Background in rocket science and computer science (Postgraduate Diploma, 2023).
- **[@hadoopusers](https://t.me/hadoopusers)** — Founder & organizer of the Data Engineers community on Telegram (5,100+ members).

## Let's Talk About

- **AI-SDLC & multi-agent engineering** — running parallel coding agents safely with real engineering hygiene, budgets, and audit trails.
- **AI unit economics (tokenomics)** — connecting infrastructure bills, team consumption, and measurable business outcomes.
- **Self-hosted & on-prem LLM infrastructure** — keeping control of data boundaries without losing model flexibility.
- **Data platforms at scale** — warehouses, lakehouses, high-load pipelines, and turning platform teams into business leverage.

Currently studying **Japanese** and exploring how engineering teams run many coding agents in parallel in production.

<!--
Optional direct contact: add your email or Telegram handle to the frontmatter `links:` list above.
-->
