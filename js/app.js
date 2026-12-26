(function () {
  "use strict";

  const GITHUB_OWNER = "kassiis";
  const EXCLUDED_PUBLIC_REPOS = new Set([
    "kassiis",
    "project-portfolio",
    "ZIP-legacy-plain-text-attack-_simple-lab_"
  ]);

  const FALLBACK_DATA = {
    projects: [
      {
        name: "NetScope",
        repo: "netscope",
        category: "Networking",
        featured: true,
        language: "Go",
        description:
          "Lightweight, concurrent network discovery and TCP port scanning utility written in Go with bounded worker pools, context-aware cancellation, host discovery, safe banner collection, and JSON/CSV/TXT reporting.",
        highlights: [
          "Bounded worker-pool TCP scanner with quick, full (1-1024), and custom port profiles",
          "IPv4 single host, CIDR subnet, and IP range discovery with reverse DNS & ARP MAC lookup",
          "Structured JSON, CSV, and TXT export with graceful SIGINT/SIGTERM cancellation"
        ],
        tags: ["Go", "Networking", "TCP Scanner", "Host Discovery", "CLI", "CI"],
        url: "https://github.com/kassiis/netscope",
        docsUrl: "projects/NetScope.md",
        updatedAt: "2026-12-21"
      },
      {
        "name": "DocInspecter",
        "repo": "docinspecter",
        "category": "Cybersecurity",
        "featured": false,
        "language": "Python",
        "description": "Offline Windows utility that flags concealed PDF text and possible prompt injection with page numbers and excerpts.",
        "highlights": [
          "Checks text size, fill color, rendering mode and page bounds",
          "Flags instruction-like wording and selected PDF actions",
          "Beta for trusted samples only. The parser runs with user permissions."
        ],
        "tags": [
          "Python",
          "Windows",
          "PDF",
          "Tkinter"
        ],
        "url": "https://github.com/kassiis/docinspecter",
        "docsUrl": "projects/DocInspecter.md",
        "updatedAt": "2026-12-26"
      },
      {
        name: "PassGuard",
        repo: "passguard-service",
        category: "Cybersecurity",
        featured: true,
        language: "Python",
        description:
          "Modular password security microservice and REST API providing entropy analysis, CSPRNG password & EFF Diceware generation, RFC 6238 TOTP 2FA, Argon2id hashing, and HIBP k-anonymity breach screening.",
        highlights: [
          "Dual naive & dynamic-programming effective entropy evaluation against pattern/dictionary attacks",
          "RFC 6238 TOTP & RFC 4226 HOTP with replay protection and otpauth:// provisioning URIs",
          "HIBP k-anonymity 5-char SHA-1 prefix screening and OWASP-aligned Argon2id hashing"
        ],
        tags: ["Python", "Flask", "Argon2id", "TOTP", "Cybersecurity", "REST API"],
        url: "https://github.com/kassiis/passguard-service",
        docsUrl: "projects/Passguard.md",
        updatedAt: "2026-11-20"
      },
      {
        name: "Algerian Web Scraper & Crawler",
        repo: "dz-web-scraper",
        category: "Automation",
        featured: true,
        language: "Python",
        description:
          "High-performance Python data extraction engine and autonomous crawler powered by Scrapling, featuring cycle detection, structured table parsing, and .dz ccTLD, DNS, and telephony verification.",
        highlights: [
          "Domain-bounded multi-page crawling with depth limits, politeness delays, and cycle prevention",
          "CSS & XPath extraction with structured JSON, Markdown, and text serialization",
          "Algerian .dz DNS record verification (NS, MX, PTR) and registry/number validation"
        ],
        tags: ["Python", "Scrapling", "Web Crawling", "DNS", "Automation", "CLI"],
        url: "https://github.com/kassiis/dz-web-scraper",
        docsUrl: "projects/DZ-Web-Scraper.md",
        updatedAt: "2026-11-25"
      },
      {
        name: "Fq — Finite Field Polynomials",
        repo: "Fq",
        category: "Cryptography",
        featured: false,
        language: "Python",
        description:
          "Practical implementation of finite field polynomials (Fq) in Python exploring algebraic structures and their foundational role in modern cryptography.",
        highlights: [
          "Finite field polynomial construction and arithmetic operations",
          "Focused on cryptographic foundations and educational clarity"
        ],
        tags: ["Python", "HTML", "Cryptography", "Finite Fields"],
        url: "https://github.com/kassiis/Fq",
        docsUrl: "projects/Fq.md",
        updatedAt: "2025-11-16"
      }
    ]
  };

  let allProjects = [...FALLBACK_DATA.projects];
  let activeFilter = "All";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createCardMarkup(project, isHeroFeatured) {
    const heroClass = isHeroFeatured ? " project-card--hero" : "";
    const featuredBadge = project.featured
      ? '<span class="badge badge-featured">Featured</span>'
      : "";
    const langBadge = project.language
      ? `<span class="badge badge-lang">${escapeHtml(project.language)}</span>`
      : "";
    const catBadge = project.category
      ? `<span class="badge">${escapeHtml(project.category)}</span>`
      : "";

    const highlightsHtml =
      Array.isArray(project.highlights) && project.highlights.length > 0
        ? `<ul class="highlights-list">${project.highlights
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join("")}</ul>`
        : "";

    const tagsHtml =
      Array.isArray(project.tags) && project.tags.length > 0
        ? `<ul class="tag-list">${project.tags
            .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
            .join("")}</ul>`
        : "";

    const docsLink = project.docsUrl
      ? `<a class="card-link" href="${escapeHtml(project.docsUrl)}">Technical Overview</a>`
      : "";

    return `
      <article class="project-card${heroClass}">
        <div class="card-top">
          <div class="badge-group">
            ${featuredBadge}
            ${langBadge}
            ${catBadge}
          </div>
          ${project.updatedAt ? `<span class="badge">Updated ${escapeHtml(project.updatedAt)}</span>` : ""}
        </div>
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.description)}</p>
        ${highlightsHtml}
        ${tagsHtml}
        <div class="card-actions">
          <a class="card-link" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">
            GitHub Repository &rarr;
          </a>
          ${docsLink}
        </div>
      </article>
    `;
  }

  function renderFeatured() {
    const container = document.getElementById("featured-grid");
    if (!container) return;

    const featured = allProjects.filter((p) => p.featured);
    container.innerHTML = featured
      .map((project, index) => createCardMarkup(project, index === 0 && project.repo === "netscope"))
      .join("");
  }

  function renderProjects() {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    const filtered =
      activeFilter === "All"
        ? allProjects
        : allProjects.filter((p) => p.category === activeFilter);

    if (filtered.length === 0) {
      container.innerHTML =
        '<p class="section-subtitle">No public projects match this category yet.</p>';
      return;
    }

    container.innerHTML = filtered
      .map((project) => createCardMarkup(project, false))
      .join("");
  }

  async function loadLocalManifest() {
    try {
      const response = await fetch("data/projects.json", { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      if (data && Array.isArray(data.projects) && data.projects.length > 0) {
        allProjects = data.projects;
      }
    } catch (_) {
      // Keep FALLBACK_DATA when opened via file:// or offline
    }
  }

  async function refreshFromGitHub() {
    const syncEl = document.getElementById("sync-status");
    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_OWNER}/repos?per_page=100&sort=updated`,
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!response.ok) {
        if (syncEl) syncEl.textContent = "Using curated manifest (GitHub API unavailable)";
        return;
      }

      const repos = await response.json();
      if (!Array.isArray(repos)) return;

      const byRepo = new Map(allProjects.map((p) => [p.repo.toLowerCase(), p]));

      for (const repo of repos) {
        if (repo.private || repo.archived || repo.fork) continue;
        if (EXCLUDED_PUBLIC_REPOS.has(repo.name)) continue;

        const key = repo.name.toLowerCase();
        const pushedDate = repo.pushed_at ? repo.pushed_at.slice(0, 10) : "";

        if (byRepo.has(key)) {
          const existing = byRepo.get(key);
          if (pushedDate) existing.updatedAt = pushedDate;
          if (!existing.language && repo.language) existing.language = repo.language;
        } else if (repo.description) {
          allProjects.push({
            name: repo.name,
            repo: repo.name,
            category: "Software",
            featured: false,
            language: repo.language || "Code",
            description: repo.description,
            highlights: [],
            tags: repo.language ? [repo.language] : [],
            url: repo.html_url,
            docsUrl: "",
            updatedAt: pushedDate
          });
        }
      }

      renderFeatured();
      renderProjects();
      if (syncEl) syncEl.textContent = "Synced with public GitHub API";
    } catch (_) {
      if (syncEl) syncEl.textContent = "Loaded from local manifest";
    }
  }

  function setupFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "All";
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects();
      });
    });
  }

  function setupNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  async function init() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    setupNavigation();
    setupFilters();

    await loadLocalManifest();
    renderFeatured();
    renderProjects();

    refreshFromGitHub();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
