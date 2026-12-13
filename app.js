(() => {
  "use strict";

  const DATA = {
    en: {
      pageTitle: "Jérémie Bidaux — Backend & Research Software Engineer | jbidaux.ch",
      metaDesc: "Jérémie Bidaux, Backend & Research Software Engineer (Python, FastAPI, Django, Java, Linux) in Renens VD, Switzerland.",
      role: "Backend & Research Software Engineer",
      sub: "Python · Java · Linux Infrastructure",
      origin: "Renens VD · Swiss National · Available immediately",
      statement:
        "Trained in quantitative biology (MSc UNIL) and Unix systems programming (42 Lausanne). I replace fragile manual workflows with reproducible REST APIs, debug production Java services, integrate LLM/NLP tooling with strict guardrails, and ship containerized backends on Linux.",
      secExperience: "PAID EXPERIENCE",
      sbb: {
        station: "RENENS VD  →  VAUD / GENEVA",
        colTime: "PERIOD",
        colLine: "TRACK",
        colDest: "ASSIGNMENT & INSTITUTION",
        colPlat: "RUNTIME / STACK",
        colStatus: "DOSSIER",
        openLabel: "CLOSE ▲",
        closedLabel: "INSPECT ▼",
        secUtilities: "02 // AUTOMATED BACKGROUND SERVICES (UBUNTU · SYSTEMD · CLOUDFLARE)",
        secFoundations: "03 // FOUNDATIONS & SCIENTIFIC TRAINING",
        stackHeading: "SYSTEM INVENTORY"
      },
      jobs: [
        {
          id: "sbridge",
          period: "2026.02–08",
          line: "PY-API",
          org: "University of Lausanne (UNIL)",
          title: "σ-Bridge — Manuscript Data API & NLP Pipeline",
          runtime: "FastAPI · Stanza · Podman/Quadlet · Rocky",
          summary:
            "Replaced a 7-year local-file research workflow with a centralized FastAPI & SQLModel REST service connecting DTS, CollateX, and Stemmarest. Deployed rootless on Rocky Linux with Podman, Quadlet, and systemd.",
          tradeoff:
            "Benchmarked local LLMs (Ollama) vs. classical NLP (Stanza/CLTK) and chose Stanza/CLTK for strict reproducibility and zero hallucination.",
          diagram: true
        },
        {
          id: "gm",
          period: "2025.06–12",
          line: "JAVA",
          org: "Groupe Mutuel",
          title: "Enterprise Java Billing Services",
          runtime: "Java · Maven · Jenkins · SonarQube",
          summary:
            "Maintained, refactored, and debugged production Java insurance applications inside a 300-person IT division and 10-developer Agile squad.",
          tradeoff:
            "Cut inherited technical debt and resolved billing defects by enforcing unit test coverage and SonarQube gates in Jenkins CI/CD.",
          diagram: false
        },
        {
          id: "freelance",
          period: "2025.03–*",
          line: "DJANGO",
          org: "Freelance (Vaud)",
          title: "Order-Management & Logistics Platform",
          runtime: "Django · SQLite · Docker · Synology",
          summary:
            "Owned full SDLC for a production Django/Python business platform: migrated 1,500+ Excel rows into normalized SQLite and automated courier-ready PDF output.",
          tradeoff:
            "Chose single-container Docker + SQLite on the client's existing Synology Linux host over heavy cloud infra to keep operating cost near zero.",
          diagram: false
        }
      ],
      utils: [
        {
          id: "cls",
          period: "2026.12",
          line: "FASTAPI",
          name: "cover-letter-studio",
          runtime: "Cloudflare Access · Claude CLI · LibreOffice",
          desc:
            "Turns a job URL or description into Swiss-tone FR/EN cover letters (.docx + .pdf). SSRF hop checks, Wikipedia/website enrichment, zero-tool locked Claude CLI, 15 pytest.",
          url: "https://github.com/Meltallian/cover-letter-studio"
        },
        {
          id: "jobradar",
          period: "2026.12",
          line: "SCRAPE",
          name: "job_radar",
          runtime: "14 Sources · SBB API · SQLite WAL",
          desc:
            "Aggregates 13 direct VD/GE portals + IMAP alerts, filters by SBB commute time from Renens, deduplicates across sources, and exports monthly ORP CSVs (20 pytest).",
          url: "https://github.com/Meltallian/job_radar"
        },
        {
          id: "rental",
          period: "2026.12",
          line: "BOT",
          name: "vaud-rental-radar",
          runtime: "httpx · IMAP SendGrid · Telegram",
          desc:
            "15-minute async rental scanner for Ouest lausannois with deterministic lease/charges parsing and fail-closed 1-click Telegram apply drafts (42 pytest).",
          url: "https://github.com/Meltallian/vaud-rental-radar"
        }
      ],
      edu: [
        {
          title: "42 Lausanne — Systems & Algorithms",
          period: "2023 – 2025",
          desc:
            "Minishell (Unix process & fd control in C), Webserv (RFC 7230 HTTP/1.1 server in C++), Transcendance (Django/JS)."
        },
        {
          title: "UNIL — MSc in Biology (BEE) & BSc",
          period: "2013 – 2019",
          desc:
            "Behaviour, Economics & Evolution. Quantitative data analysis & statistics in R, experimental rigor, and translating research needs into software."
        }
      ],
      stackCols: [
        ["LANGUAGES", "Python, Java, C, C++, SQL, Bash, R"],
        ["BACKEND", "FastAPI, Django, Spring Boot, Pydantic, SQLModel, Alembic"],
        ["AI & NLP", "LLM evaluation (Ollama, Claude), deterministic NLP (Stanza, CLTK), sandboxed prompt pipelines"],
        ["INFRA & OPS", "Rocky Linux, Podman/Quadlet, Docker, systemd, Cloudflare"],
        ["QUALITY", "pytest, respx, Jenkins, Maven, SonarQube, Git"]
      ]
    },
    fr: {
      pageTitle: "Jérémie Bidaux — Ingénieur Logiciel Backend & Recherche | jbidaux.ch",
      metaDesc: "Jérémie Bidaux, Ingénieur Logiciel Backend & Recherche (Python, FastAPI, Django, Java, Linux) à Renens VD, Suisse.",
      role: "Ingénieur Logiciel Backend & Recherche",
      sub: "Python · Java · Infrastructure Linux",
      origin: "Renens VD · Nationalité suisse · Disponible immédiatement",
      statement:
        "Biologiste de formation (MSc UNIL) et formé aux systèmes Unix à 42 Lausanne. Je remplace des flux manuels fragiles par des API REST reproductibles, je fiabilise des services Java en production, j'intègre des outils LLM/NLP sous contraintes strictes et je déploie sous Linux en conteneurs.",
      secExperience: "EXPÉRIENCES RÉMUNÉRÉES",
      sbb: {
        station: "RENENS VD  →  VAUD / GENÈVE",
        colTime: "PÉRIODE",
        colLine: "VOIE",
        colDest: "MANDAT & INSTITUTION",
        colPlat: "SYSTÈME / STACK",
        colStatus: "DOSSIER",
        openLabel: "FERMER ▲",
        closedLabel: "DÉTAILS ▼",
        secUtilities: "02 // SERVICES AUTOMATISÉS EN PRODUCTION (UBUNTU · SYSTEMD · CLOUDFLARE)",
        secFoundations: "03 // SOCLE SYSTÈME & FORMATION SCIENTIFIQUE",
        stackHeading: "INVENTAIRE TECHNIQUE"
      },
      jobs: [
        {
          id: "sbridge",
          period: "2026.02–08",
          line: "PY-API",
          org: "Université de Lausanne (UNIL)",
          title: "σ-Bridge — API Manuscrits & Pipeline NLP",
          runtime: "FastAPI · Stanza · Podman/Quadlet · Rocky",
          summary:
            "Remplacement d'un flux sur fichiers locaux en place depuis 7 ans par une API REST FastAPI & SQLModel reliant DTS, CollateX et Stemmarest. Déploiement rootless sur Rocky Linux (Podman, Quadlet, systemd).",
          tradeoff:
            "Benchmark entre LLM locaux (Ollama) et NLP classique (Stanza/CLTK) : choix du déterminisme et de la reproductibilité scientifique.",
          diagram: true
        },
        {
          id: "gm",
          period: "2025.06–12",
          line: "JAVA",
          org: "Groupe Mutuel",
          title: "Services Java d'Entreprise (Facturation)",
          runtime: "Java · Maven · Jenkins · SonarQube",
          summary:
            "Maintenance, refactorisation et débogage d'applications Java d'assurance en production (division IT de 300 pers., équipe Agile de 10 devs).",
          tradeoff:
            "Réduction de la dette technique et résolution de bugs critiques via tests unitaires et seuils qualité SonarQube sous Jenkins.",
          diagram: false
        },
        {
          id: "freelance",
          period: "2025.03–*",
          line: "DJANGO",
          org: "Indépendant (Vaud)",
          title: "Plateforme Web de Commandes & Logistique",
          runtime: "Django · SQLite · Docker · Synology",
          summary:
            "Cycle complet d'une plateforme Django/Python en production : migration de 1 500+ entrées Excel vers SQLite normalisé et PDF d'expédition automatisés.",
          tradeoff:
            "Architecture Docker + SQLite sur le serveur Linux Synology existant du client pour un coût d'exploitation quasi nul et une maintenance simple.",
          diagram: false
        }
      ],
      utils: [
        {
          id: "cls",
          period: "2026.12",
          line: "FASTAPI",
          name: "cover-letter-studio",
          runtime: "Cloudflare Access · Claude CLI · LibreOffice",
          desc:
            "Génère des lettres de motivation FR/EN sobres depuis une URL ou annonce (.docx + .pdf). Protection SSRF, enrichissement entreprise, Claude CLI sans outils (15 pytest).",
          url: "https://github.com/Meltallian/cover-letter-studio"
        },
        {
          id: "jobradar",
          period: "2026.12",
          line: "SCRAPE",
          name: "job_radar",
          runtime: "14 Sources · API CFF · SQLite WAL",
          desc:
            "Agrège 13 portails VD/GE directs + alertes IMAP, filtre par trajet CFF depuis Renens, déduplique entre sources et exporte le CSV ORP (20 pytest).",
          url: "https://github.com/Meltallian/job_radar"
        },
        {
          id: "rental",
          period: "2026.12",
          line: "BOT",
          name: "vaud-rental-radar",
          runtime: "httpx · IMAP SendGrid · Telegram",
          desc:
            "Scanner locatif toutes les 15 min pour l'Ouest lausannois avec filtrage déterministe des baux/charges et brouillons Telegram en 1 clic (42 pytest).",
          url: "https://github.com/Meltallian/vaud-rental-radar"
        }
      ],
      edu: [
        {
          title: "42 Lausanne — Systèmes & Algorithmes",
          period: "2023 – 2025",
          desc:
            "Minishell (gestion de processus Unix en C), Webserv (serveur HTTP/1.1 RFC 7230 en C++), Transcendance (Django/JS)."
        },
        {
          title: "UNIL — MSc Biologie (BEE) & BSc",
          period: "2013 – 2019",
          desc:
            "Behaviour, Economics & Evolution. Analyse quantitative et statistiques sous R, rigueur expérimentale et passerelle entre chercheurs et informatique."
        }
      ],
      stackCols: [
        ["LANGAGES", "Python, Java, C, C++, SQL, Bash, R"],
        ["BACKEND", "FastAPI, Django, Spring Boot, Pydantic, SQLModel, Alembic"],
        ["IA & NLP", "Évaluation LLM (Ollama, Claude), NLP déterministe (Stanza, CLTK), pipelines IA isolés"],
        ["INFRA & OPS", "Rocky Linux, Podman/Quadlet, Docker, systemd, Cloudflare"],
        ["QUALITÉ", "pytest, respx, Jenkins, Maven, SonarQube, Git"]
      ]
    }
  };

  function resolveInitialLang() {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "fr" || param === "en") return param;
      const saved = window.localStorage.getItem("jbidaux_lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch {
      // Ignore storage access errors
    }
    const nav = (navigator.language || "").toLowerCase();
    return nav.startsWith("fr") ? "fr" : "en";
  }

  let lang = resolveInitialLang();
  let openRowId = "sbridge";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function zurichTime() {
    try {
      return new Intl.DateTimeFormat("de-CH", {
        timeZone: "Europe/Zurich",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
    } catch {
      return new Date().toTimeString().slice(0, 8);
    }
  }

  function render() {
    const d = DATA[lang];
    document.documentElement.lang = lang;
    document.title = d.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", d.metaDesc);

    const app = document.getElementById("app");
    if (!app) return;

    app.innerHTML = `
      <header class="sbb-topbar">
        <div class="sbb-route mono">
          <span class="sbb-ch-badge">+CH</span>
          <span>${esc(d.sbb.station)}</span>
        </div>
        <div class="sbb-topbar-right">
          <div class="sbb-clock mono">
            CET/CEST <span id="zurichClock" class="sbb-clock-val">${esc(zurichTime())}</span>
          </div>
          <div class="lang-switch" role="group" aria-label="Language">
            <button type="button" data-lang="fr" class="lang-btn mono ${lang === "fr" ? "is-active" : ""}">FR</button>
            <button type="button" data-lang="en" class="lang-btn mono ${lang === "en" ? "is-active" : ""}">EN</button>
          </div>
        </div>
      </header>

      <section class="masthead">
        <div class="masthead-main">
          <div>
            <div class="origin-line mono">${esc(d.origin)}</div>
            <h1 class="hero-name">Jérémie<br />Bidaux</h1>
          </div>
          <div class="hero-split">
            <div class="hero-role-wrap">
              <div class="role-title">${esc(d.role)}</div>
              <div class="role-sub mono">${esc(d.sub)}</div>
            </div>
            <p class="statement">${esc(d.statement)}</p>
          </div>
        </div>
        <aside class="masthead-rail">
          <div class="portrait-wrap">
            <img id="portraitImg" src="/assets/profil.jpg" alt="Jérémie Bidaux" class="portrait-img" />
            <div id="portraitFallback" class="portrait-fallback mono" hidden>JB</div>
          </div>
          <div class="contact-box mono">
            <a href="mailto:jeremie.bidaux@gmail.com" class="contact-email">jeremie.bidaux@gmail.com</a>
            <div class="contact-links">
              <a href="https://github.com/Meltallian" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://linkedin.com/in/jérémie-bidaux" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </aside>
      </section>

      <h2 class="sec-band mono">01 // ${esc(d.secExperience)}</h2>
      <div class="tt-head mono" aria-hidden="true">
        <div class="col-2">${esc(d.sbb.colTime)}</div>
        <div class="col-1">${esc(d.sbb.colLine)}</div>
        <div class="col-5">${esc(d.sbb.colDest)}</div>
        <div class="col-3">${esc(d.sbb.colPlat)}</div>
        <div class="col-1 col-right">${esc(d.sbb.colStatus)}</div>
      </div>

      <div class="tt-list">
        ${d.jobs
          .map((j) => {
            const isOpen = openRowId === j.id;
            const detailId = `detail-${j.id}`;
            return `
              <article class="tt-row">
                <button
                  type="button"
                  data-row="${esc(j.id)}"
                  class="row-toggle"
                  aria-expanded="${isOpen ? "true" : "false"}"
                  aria-controls="${esc(detailId)}"
                >
                  <div class="col-2 tt-period mono">${esc(j.period)}</div>
                  <div class="col-1"><span class="track-badge mono">${esc(j.line)}</span></div>
                  <div class="col-5">
                    <span class="tt-org">${esc(j.org)}</span>
                    <span class="tt-sep"> — </span>
                    <span class="tt-title">${esc(j.title)}</span>
                  </div>
                  <div class="col-3 tt-runtime mono">${esc(j.runtime)}</div>
                  <div class="col-1 col-right tt-action mono">${isOpen ? esc(d.sbb.openLabel) : esc(d.sbb.closedLabel)}</div>
                </button>
                ${
                  isOpen
                    ? `
                      <div id="${esc(detailId)}" class="tt-detail">
                        <div class="tt-detail-spacer"></div>
                        <div class="tt-detail-body">
                          <p class="tt-summary">${esc(j.summary)}</p>
                          <p class="tt-tradeoff mono">${esc(j.tradeoff)}</p>
                          ${
                            j.diagram
                              ? `<div class="tt-diagram mono" aria-label="Architecture pipeline">
                                  <div class="tt-pipe">
                                    <span class="tt-node">[DTS TEI-XML]</span>
                                    <span class="tt-arrow" aria-hidden="true"></span>
                                    <span class="tt-node">[FastAPI + SQLModel]</span>
                                    <span class="tt-arrow" aria-hidden="true"></span>
                                    <span class="tt-node">[Stanza / CLTK NLP]</span>
                                    <span class="tt-arrow" aria-hidden="true"></span>
                                    <span class="tt-node">[CollateX]</span>
                                    <span class="tt-arrow" aria-hidden="true"></span>
                                    <span class="tt-node">[Stemmarest]</span>
                                  </div>
                                  <div class="tt-pipe-infra">└─ Rocky Linux · rootless Podman + Quadlet + systemd</div>
                                </div>`
                              : ""
                          }
                        </div>
                      </div>
                    `
                    : ""
                }
              </article>
            `;
          })
          .join("")}
      </div>

      <h2 class="sec-band sec-band--top mono">${esc(d.sbb.secUtilities)}</h2>
      <div class="utils-grid">
        ${d.utils
          .map(
            (u) => `
              <article class="util-card">
                <div>
                  <div class="util-meta mono">
                    <span class="util-badge">${esc(u.line)}</span>
                    <span class="util-period">${esc(u.period)}</span>
                  </div>
                  <h3 class="util-name mono">${esc(u.name)}</h3>
                  <div class="util-runtime mono">${esc(u.runtime)}</div>
                  <p class="util-desc">${esc(u.desc)}</p>
                </div>
                <div class="util-foot mono">
                  <a href="${esc(u.url)}" target="_blank" rel="noopener noreferrer" class="util-link">github.com/Meltallian/${esc(u.name)} ↗</a>
                </div>
              </article>
            `
          )
          .join("")}
      </div>

      <h2 class="sec-band sec-band--top mono">${esc(d.sbb.secFoundations)}</h2>
      <section class="bottom-split">
        <div class="edu-col">
          ${d.edu
            .map(
              (e) => `
                <div class="edu-item">
                  <div class="edu-top">
                    <span class="edu-title">${esc(e.title)}</span>
                    <span class="edu-period mono">${esc(e.period)}</span>
                  </div>
                  <p class="edu-desc">${esc(e.desc)}</p>
                </div>
              `
            )
            .join("")}
        </div>
        <div class="stack-col">
          <div class="stack-heading mono">${esc(d.sbb.stackHeading)}</div>
          <div class="stack-list">
            ${d.stackCols
              .map(
                ([k, v]) => `
                  <div class="stack-row">
                    <div class="stack-key mono">${esc(k)}</div>
                    <div class="stack-val">${esc(v)}</div>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      </section>

      <footer class="site-foot mono">
        <span>jbidaux.ch · Renens VD (CH)</span>
        <span>Zero-dependency static site</span>
      </footer>
    `;

    const img = document.getElementById("portraitImg");
    const fallback = document.getElementById("portraitFallback");
    if (img && fallback) {
      img.addEventListener("error", () => {
        img.hidden = true;
        fallback.hidden = false;
      });
    }
  }

  document.addEventListener("click", (event) => {
    const langBtn = event.target.closest("[data-lang]");
    if (langBtn) {
      const next = langBtn.dataset.lang;
      if (next === "fr" || next === "en") {
        lang = next;
        try {
          window.localStorage.setItem("jbidaux_lang", lang);
        } catch {
          // Ignore storage errors
        }
        render();
      }
      return;
    }

    const rowBtn = event.target.closest("[data-row]");
    if (rowBtn) {
      const id = rowBtn.dataset.row;
      openRowId = openRowId === id ? null : id;
      render();
    }
  });

  window.setInterval(() => {
    const clock = document.getElementById("zurichClock");
    if (clock) clock.textContent = zurichTime();
  }, 1000);

  render();
})();
