![Kassios Lionheart — Developer Portfolio Banner](assets/images/lionheart-banner.png)

# Project Portfolio — Kassios Lionheart (`@kassiis`)

Welcome to the central project portfolio of **Kassios Lionheart** ([`@kassiis`](https://github.com/kassiis)). This repository provides high-level architectural overviews, technical capabilities, and technology stacks for a collection of software systems spanning **cybersecurity**, **networking**, **systems telemetry**, **machine learning**, **web automation**, and **business applications**.

> **Note on Source Code Access**  
> Public repositories link directly to their source code on GitHub. Proprietary and private development work is maintained in private repositories; this portfolio provides sanitized, public-facing architectural documentation without exposing private codebases, internal configurations, or credentials.

---

## Project Index

The projects are organized below by domain. Click on any project name to explore its detailed documentation.

### 🛡️ Networking, Cybersecurity & Security Tools

| Project | Description | Documentation | Source Code |
|---|---|---|---|
| **DocInspecter** | Offline Windows utility that flags concealed PDF text and possible prompt injection with page numbers and excerpts. | [View Project Overview](projects/DocInspecter.md) | [Public](https://github.com/kassiis/docinspecter) |
| **NetScope** *(Featured)* | Lightweight, concurrent network discovery and TCP port scanning utility written in Go with bounded worker pools, host discovery, and JSON/CSV/TXT reporting. | [View Project Overview](projects/NetScope.md) | [Public](https://github.com/kassiis/netscope) |
| **PassGuard** | Modular password security microservice providing entropy analysis, CSPRNG generation, RFC 6238 TOTP 2FA, Argon2id hashing, and k-anonymity breach verification. | [View Project Overview](projects/Passguard.md) | [Public](https://github.com/kassiis/passguard-service) |
| **SEC_LAB Telemetry** | Lightweight, zero-dependency Go daemon and web dashboard for real-time Linux kernel metric collection and in-memory time-series buffering in lab environments. | [View Project Overview](projects/SEC-LAB.md) | `Private` |
| **Fq (Finite Fields)** | Practical exploration of finite field polynomials ($\mathbb{F}_q$) in Python and their applications in cryptography. | [View Project Overview](projects/Fq.md) | [Public](https://github.com/kassiis/Fq) |

---

### 🧠 Machine Learning & Data Science

| Project | Description | Documentation | Source Code |
|---|---|---|---|
| **Cybersecurity ML & Intrusion Detection** | Comparative empirical research evaluating supervised classification and unsupervised clustering models on the UNSW-NB15 network intrusion benchmark. | [View Project Overview](projects/Cybersecurity-ML.md) | `Private` |

---

### 🌐 Web Development & Automation

| Project | Description | Documentation | Source Code |
|---|---|---|---|
| **DZaireInfo** | Interactive web guidance platform and structured knowledge base indexing Algerian regional infrastructure, energy distribution, transit routes, and public services. | [View Project Overview](projects/DZaireInfo.md) | `Private` |
| **Algerian Web Scraper & Crawler** | High-performance Python data extraction engine with multi-page crawling, structured table extraction, and Algerian `.dz` DNS and business registry identification. | [View Project Overview](projects/DZ-Web-Scraper.md) | [Public](https://github.com/kassiis/dz-web-scraper) |
| **SkadBot** | Operational integration framework connecting developer agentic CLI workflows with secure Telegram bot messaging, featuring memory-level user allowlisting. | [View Project Overview](projects/SkadBot.md) | `Private` |

---

### 💼 Applications & Software Systems

| Project | Description | Documentation | Source Code |
|---|---|---|---|
| **Store Management & POS System** | Commercial Arabic-first POS, inventory management, and multi-partner accounting system built with a Python generation engine and Excel/VBA interface. | [View Project Overview](projects/Store-Management-System.md) | `Private` |
| **Web Novel Studio & Reader** | Responsive digital reading and chapter authoring web application featuring custom typography controls and a decoupled multi-adapter data architecture. | [View Project Overview](projects/WebNovel-Reader.md) | `Private` |

---

## Technical Summary Matrix

| Project | Primary Technologies | Core Focus Area |
|---|---|---|
| **DocInspecter** | Python, Tkinter, pypdf, Windows Job Objects | PDF inspection and prompt injection indicators |
| **NetScope** | Go (1.22+), TCP/IP, JSON/CSV/TXT | Network Discovery & Concurrent Port Scanning |
| **PassGuard** | Python 3, Flask, Argon2, PyOTP, Requests | Cryptography & Security Microservices |
| **Fq (Finite Fields)** | Python, HTML5 | Finite Field Polynomials & Cryptography |
| **SEC_LAB** | Go (Golang), Linux `/proc`, POSIX, HTML5, JavaScript | Systems Telemetry & Observability |
| **Cybersecurity ML** | Python 3, scikit-learn, pandas, NumPy, Seaborn | Network Intrusion Detection & Modeling |
| **DZaireInfo** | Node.js, Express.js, Python 3, JSON Schemas | Web Development & Infrastructure Data |
| **DZ Web Scraper** | Python 3, Scrapling, Requests, Sockets | Web Scraping & Domain Telephony Verification |
| **SkadBot** | Node.js, PowerShell, Telegram Bot API | CLI Automation & AI Agent Gateways |
| **Store Management** | Python 3, Openpyxl, Excel (VBA), COM Automation | Financial Accounting & POS Systems |
| **Web Novel Reader** | JavaScript (ES6+), HTML5, Modern CSS3, Python | Frontend Engineering & Media Platforms |

---

*Maintained by [@kassiis](https://github.com/kassiis). All documentation is curated for public reference.*
