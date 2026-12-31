/* DataNexa Official Site — theme / i18n / motion */

(function () {
  "use strict";

  var root = document.documentElement;

  /* Keep the reading order aligned with the product story. The sections are
     moved after parsing so anchors, reveal observers and keyboard navigation
     all see the same order. */
  var main = document.querySelector("main");
  var defenseSection = document.getElementById("defense");
  var previewSection = document.getElementById("preview");
  if (main && defenseSection && previewSection) {
    main.insertBefore(defenseSection, previewSection);
  }

  /* ---------- Theme ---------- */
  var mediaDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var themeSeg = document.getElementById("themeSeg");

  function resolveTheme(pref) {
    if (pref === "system") return mediaDark && mediaDark.matches ? "dark" : "light";
    return pref;
  }

  function applyTheme(pref) {
    if (resolveTheme(pref) === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try { localStorage.setItem("datanexa-theme", pref); } catch (e) { /* ignore */ }
    if (themeSeg) {
      var segBtns = themeSeg.querySelectorAll("[data-theme-opt]");
      segBtns.forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-theme-opt") === pref);
      });
    }
  }

  var savedTheme = null;
  try { savedTheme = localStorage.getItem("datanexa-theme"); } catch (e) { /* ignore */ }
  var themePref = savedTheme || "system";
  applyTheme(themePref);

  if (mediaDark && mediaDark.addEventListener) {
    mediaDark.addEventListener("change", function () {
      if (themePref === "system") applyTheme("system");
    });
  }

  document.getElementById("themeToggle").addEventListener("click", function () {
    themePref = root.classList.contains("dark") ? "light" : "dark";
    applyTheme(themePref);
  });

  if (themeSeg) {
    themeSeg.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-theme-opt]");
      if (!btn) return;
      themePref = btn.getAttribute("data-theme-opt");
      applyTheme(themePref);
    });
  }

  /* ---------- Mini status card demo ---------- */
  var miniCommandBtn = document.getElementById("miniCommandBtn");
  if (miniCommandBtn) {
    miniCommandBtn.addEventListener("click", function () {
      miniCommandBtn.closest(".mini-command").classList.toggle("running");
    });
  }

  /* ---------- Restricted write control demos ---------- */
  var writeDemoSwitch = document.getElementById("writeDemoSwitch");
  var writeTableDemo = document.querySelector(".write-picker-demo");
  var writeTokenDemo = document.querySelector(".write-token-demo");

  function syncWriteDemoControls() {
    if (writeTableDemo) {
      writeTableDemo.querySelectorAll(".write-picker-row").forEach(function (row) {
        var selected = row.getAttribute("aria-pressed") === "true";
        row.setAttribute("aria-label", row.getAttribute(selected ? "data-selected" : "data-unselected"));
      });
    }
    if (writeTokenDemo) {
      writeTokenDemo.querySelectorAll(".write-grant").forEach(function (grant) {
        var enabled = grant.getAttribute("aria-pressed") === "true";
        grant.setAttribute("aria-label", grant.getAttribute(enabled ? "data-on" : "data-off"));
      });
    }
  }

  if (writeDemoSwitch) {
    writeDemoSwitch.addEventListener("click", function () {
      var enabled = writeDemoSwitch.getAttribute("aria-checked") !== "true";
      writeDemoSwitch.setAttribute("aria-checked", String(enabled));
      writeDemoSwitch.classList.toggle("on", enabled);
      syncWriteDemoControls();
    });
  }
  if (writeTableDemo) {
    writeTableDemo.addEventListener("click", function (event) {
      var row = event.target.closest(".write-picker-row");
      if (!row) return;
      var selected = row.getAttribute("aria-pressed") !== "true";
      row.setAttribute("aria-pressed", String(selected));
      row.classList.toggle("selected", selected);
      row.querySelector(".write-picker-check").classList.toggle("checked", selected);
      if (selected) {
        var icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        icon.setAttribute("viewBox", "0 0 12 12");
        icon.setAttribute("aria-hidden", "true");
        path.setAttribute("d", "m2.3 6.1 2.2 2.2 5-5");
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "currentColor");
        path.setAttribute("stroke-width", "1.7");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        icon.appendChild(path);
        row.querySelector(".write-picker-check").replaceChildren(icon);
      } else {
        row.querySelector(".write-picker-check").replaceChildren();
      }
      syncWriteDemoControls();
    });
  }
  if (writeTokenDemo) {
    writeTokenDemo.addEventListener("click", function (event) {
      var grant = event.target.closest(".write-grant");
      if (!grant) return;
      var enabled = grant.getAttribute("aria-pressed") !== "true";
      grant.setAttribute("aria-pressed", String(enabled));
      grant.classList.toggle("on", enabled);
      syncWriteDemoControls();
    });
  }
  document.addEventListener("datanexa:langchange", syncWriteDemoControls);
  window.addEventListener("pageshow", syncWriteDemoControls);
  /* ---------- i18n ---------- */
  var i18n = {
    en: {
      "nav.features": "Features",
      "nav.databases": "DB Support",
      "nav.jdbc": "JDBC Support",
      "nav.tools": "MCP Tools",
      "nav.defense": "Defense",
      "nav.preview": "Preview",
      "nav.quickstart": "Quick Start",
      "nav.help": "Documentation",
      "nav.home": "Home",
      "hero.badge": "Local read-only MCP gateway",
      "hero.title1": "Connect AI Agents to",
      "hero.title2": "your databases, safely",
      "hero.sub": "DataNexa is a local database MCP service for unified, controlled, and auditable access. Read-only queries are validated and constrained by row, time, and connection limits.",
      "hero.download": "Download",
      "hero.changelog": "Changelog",
      "hero.support": "Supported Databases",
      "hero.jdbc": "JDBC Support",
      "write.section.tag": "Restricted writes",
      "write.section.title": "Need an agent to update data?<br><span class=\"grad-text\">You stay in control of writes</span>",
      "write.section.sub": "For tasks where an agent needs to help write data, while you keep control over database permissions.",
      "write.switch.titlebar": "Restricted writes",
      "write.switch.label": "Enable or disable restricted writes",
      "write.switch.title": "Off by default, a click to switch",
      "write.switch.desc": "Enable writes only on connections that need them. Switch them off any time without affecting read-only queries.",
      "write.table.group": "Writable table examples",
      "write.table.title": "Choose which tables can be written to",
      "write.table.desc": "Select the tables that can receive write requests. Unselected tables stay read-only.",
      "write.table.insert": "Insert",
      "write.table.update": "Update",
      "write.table.delete": "Delete",
      "write.table.inventory.selected": "inventory_demo · Selected",
      "write.table.inventory.unselected": "inventory_demo · Not selected",
      "write.table.orderNotes.selected": "order_notes · Selected",
      "write.table.orderNotes.unselected": "order_notes · Not selected",
      "write.table.archive.selected": "archive_demo · Selected",
      "write.table.archive.unselected": "archive_demo · Not selected",
      "write.token.group": "Write grants for this token",
      "write.token.group.inventory": "Write grants for Codex",
      "write.token.group.order": "Write grants for ZCode",
      "write.token.group.archive": "Write grants for DSH",
      "write.token.agent": "Codex",
      "write.token.agent.order": "ZCode",
      "write.token.agent.archive": "DSH",
      "write.token.insert": "Insert",
      "write.token.update": "Update",
      "write.token.delete": "Delete",
      "write.token.insert.on": "Insert · Allowed",
      "write.token.insert.off": "Insert · Not allowed",
      "write.token.update.on": "Update · Allowed",
      "write.token.update.off": "Update · Not allowed",
      "write.token.delete.on": "Delete · Allowed",
      "write.token.delete.off": "Delete · Not allowed",
      "write.token.title": "Grant access by token and operation",
      "write.token.desc": "Grant INSERT, UPDATE and DELETE separately for each token, or leave it with no write permissions.",
      "write.preview.alt": "DataNexa local approval window showing a single-row change and the approval choices.",
      "write.preview.light": "assets/write-approval-light-en.webp",
      "write.preview.dark": "assets/write-approval-dark-en.webp",
      "why.lead1": "Connecting AI to a database is easy. Making it ",
      "why.lead2": "controlled and trustworthy",
      "why.lead3": " is the hard part.",
      "why.r1.pain": "One MCP config per database",
      "why.r1.fix": "One config, every database",
      "why.r1.note": "All connections live in a single local MCP service — your Agent keeps just one config.",
      "why.r2.pain": "No read-only account available",
      "why.r2.fix": "A front-line defense",
      "why.r2.note": "AST validation blocks any non-read-only statement, with caps on rows, execution time and connections.",
      "why.r3.pain": "No idea what the AI actually ran",
      "why.r3.fix": "Fully audited, always",
      "why.r3.note": "A complete local audit trail: which SQL, when it ran, and how it turned out — every access is traceable.",
      "flow.agent": "AI Agent",
      "flow.db": "Your Database",
      "flow.caption": "Every SQL query passes syntax tree validation. The query endpoint only accepts read-only statements.",
      "features.tag": "Features",
      "features.title": "Designed for safe read-only access",
      "features.sub": "DataNexa combines connection management, query validation, resource limits, and auditing to help keep agent access to your data under control.",
      "f1.title": "Unified Connections",
      "f1.desc": "Manage SQLite, MySQL and PostgreSQL connections in one place. Reach more databases via JDBC, with connection diagnostics and import and export.",
      "f2.title": "AST-Level Read-Only Validation",
      "f2.desc": "Queries are validated against the SQL syntax tree. The read-only SQL endpoint rejects writes and DDL.",
      "f3.title": "Secure Credential Storage",
      "f3.desc": "Database passwords live in the OS credential store, never in plain config files. Tokens support manual rotation.",
      "f4.title": "Resource Guardrails",
      "f4.desc": "Triple limits on max returned rows, query timeout and connection pool size keep runaway queries in check.",
      "f5.title": "Local Audit Logs",
      "f5.desc": "Complete local audit records with automatic SQL literal masking — every access is traceable.",
      "f6.title": "Fine-Grained Controls",
      "f6.desc": "Per-tool toggles and an emergency kill switch expose only the MCP tools your task requires.",
      "tools.tag": "MCP Tools",
      "tools.title": "Seven read-only tools for database access",
      "tools.sub": "Discover connections and schemas, inspect and read data, run read-only queries, and analyze SQL.",
      "tools.g1.title": "Discovery",
      "tools.g1.count": "3 tools",
      "tools.g2.title": "Access",
      "tools.g2.count": "2 tools",
      "tools.g3.title": "Analysis",
      "tools.g3.count": "2 tools",
      "t1.desc": "List enabled local database connections.",
      "t2.desc": "List all tables and views under a connection.",
      "t3.desc": "Describe the columns of a given table.",
      "t4.desc": "Read a small bounded sample from a table.",
      "t5.desc": "Execute one read-only query; returns a truncated flag when results exceed the limit.",
      "t6.desc": "Run EXPLAIN for a read-only SQL statement.",
      "t7.desc": "Validate SQL against the read-only policy without executing it.",
      "preview.tag": "Interface",
      "preview.title": "Crafted for beauty and ease",
      "preview.sub": "Clear status feedback, flexible light and dark appearances, and window materials that feel at home on each platform.<br>From information hierarchy to interaction feedback, every detail is designed to feel natural and easy to use.",
      "ui.a.status": "Server",
      "ui.a.running": "Running",
      "ui.a.stopped": "Stopped",
      "ui.a.start": "Start",
      "ui.a.stop": "Stop",
      "ui.a.m1": "Connections",
      "ui.a.m2": "Tools",
      "ui.a.m3": "24h Calls",
      "ui.a.title": "A status card that breathes",
      "ui.a.desc": "Whenever an Agent finishes a call, ripples and a light sweep wash over the status card — green on success, red on failure, state at a glance.",
      "ui.b.system": "System",
      "ui.b.light": "Light",
      "ui.b.dark": "Dark",
      "ui.b.title": "Light or dark, your choice",
      "ui.b.desc": "Choose a light or dark appearance, or let it follow your system automatically. The interface stays clear and comfortable, with smooth transitions between themes.",
      "ui.c.p1": "Succeeded",
      "ui.c.p2": "Denied",
      "ui.c.p3": "Paused",
      "ui.c.title": "A consistent component language",
      "ui.c.desc": "From switches and status labels to subtle edge fades in scrollable areas, every interface element follows one visual language for a cohesive, considered experience.",
      "ui.d.pane": "System window materials",
      "ui.d.title": "Window materials that fit your system",
      "ui.d.desc": "DataNexa uses Vibrancy on macOS and Mica on Windows 11, following each platform's visual language so the app feels at home on your desktop.",
      "native.tag": "Database Support",
      "native.title": "SQLite · MySQL · PostgreSQL<br><span class=\"grad-text\">Natively supported, out of the box</span>",
      "native.sub": "Built on SQLx from the Rust ecosystem. Support for all three databases ships inside DataNexa — just fill in the connection details. No JVM, no drivers to install.",
      "native.badge.embedded": "Embedded",
      "native.badge.protocol": "Native protocol",
      "native.sqlite.desc": "A single-file embedded database for local development and small projects. Queries open the file read-only without a server process.",
      "native.mysql.desc": "DataNexa connects over the native SQLx protocol and uses read-only transactions for queries. No drivers to install.",
      "native.pg.desc": "DataNexa connects over the native SQLx protocol, sets <code>default_transaction_read_only</code> for query sessions and validates queries against the SQL syntax tree.",
      "native.m.zerodeploy": "Zero setup",
      "native.m.roopen": "Read-only open",
      "native.m.singlefile": "Single file",
      "native.m.tcp": "Direct TCP",
      "native.m.tls": "TLS",
      "native.m.pool": "Connection pool",
      "jdbc.tag": "JDBC Support",
      "jdbc.title": "Databases without native support?<br><span class=\"grad-text\">DataNexa can still reach them</span>",
      "jdbc.sub": "Enterprise databases, domestic databases, legacy systems — if the vendor ships a JDBC driver, add it to DataNexa, paste a connection URL, and you are in. The same read-only checks and audit trail still apply.",
      "jdbc.panel.title": "DataNexa now supports JDBC connections",
      "jdbc.panel.desc": "Just like creating a native connection: pick an installed driver, paste the JDBC URL, test and save — then hand it to your AI Agent to query.",
      "jdbc.drivers": "Get a driver by",
      "jdbc.driver.maven": "Maven coordinates",
      "jdbc.driver.jar": "Local JARs",
      "jdbc.driver.bundle": "Offline bundle",
      "jdbc.gate.name": "Every query passes the same checks",
      "jdbc.gate.desc": "Token permissions · Read-only checks · Row & timeout limits · Audit",
      "jdbc.lane.native": "Native · SQLx",
      "jdbc.lane.jdbc": "JDBC · Java Runtime",
      "jdbc.lane.jdbc.db": "Your driver + JDBC URL",
      "jdbc.c1.title": "No vendor whitelist",
      "jdbc.c1.desc": "Install from Maven coordinates, local JARs or offline bundles. If a driver won't work, the connection test tells you why.",
      "jdbc.c2.title": "Isolated by design",
      "jdbc.c2.desc": "Drivers and queries run in a separate Java process with a DataNexa-managed JRE. A crash there stays there — your other connections and the MCP service are unaffected.",
      "jdbc.c3.title": "Same guardrails",
      "jdbc.c3.desc": "Read-only checks, token permissions, audit, timeout and row limits all apply to JDBC connections. Dialects the parser can't read fall back to lexical analysis.",
      "qs.tag": "Quick Start",
      "qs.title": "Connect your Agent in four steps",
      "s1.title": "Add a connection",
      "s1.desc": "Create a database connection, preferably with a read-only account.",
      "s2.title": "Test the connection",
      "s2.desc": "Verify network, credentials and permissions are all correct.",
      "s3.title": "Start the service",
      "s3.desc": "Launch the local service from the MCP Service page.",
      "s4.title": "Connect your Agent",
      "s4.desc": "Copy the connection config into any MCP-capable client.",
      "def.tag": "Defense in Depth",
      "def.title": "Multiple constraints, reducing risk layer by layer",
      "def.sub": "Multiple safeguards protect each query, from the local connection to the audit log.",
      "def.legend.block": "Blocked",
      "def.legend.pass": "Read-only pass",
      "def.caption": "The read-only SQL endpoint blocks writes and unsafe statements. Restricted writes follow a separate authorization and approval flow.",
      "def.l1.name": "Network",
      "def.l1.body": "Listens only on <code>127.0.0.1</code> / <code>localhost</code>, with a strict CSP and Host / Origin header checks, keeping traffic on the local machine.",
      "def.l2.name": "Authentication",
      "def.l2.body": "Bearer token (UUIDv4) on by default, with manual rotation that needs no server restart.",
      "def.l3.name": "Syntax",
      "def.l3.body": "The read-only SQL endpoint validates via the <code>sqlparser</code> AST — rejecting DDL / DML / SELECT INTO / row locks / EXPLAIN ANALYZE and blocking side-effect functions like pg_sleep, dblink and lo_*. Unknown JDBC dialects go through a generic AST baseline and lexical fallback.",
      "def.l4.name": "Database",
      "def.l4.body": "For queries, SQLite opens read-only, MySQL runs <code>SET SESSION TRANSACTION READ ONLY</code>, and PostgreSQL sets <code>default_transaction_read_only=on</code>.",
      "def.l5.name": "Resource",
      "def.l5.body": "Rows 1–5000, timeout 500–60000ms, pool 1–3, result 64KB–8MB, global concurrency 8, rate limit 2/s — constraining the blast radius of runaway queries.",
      "def.l6.name": "Audit",
      "def.l6.body": "Local SQLite (WAL) records 5 statuses, SQL literals can be redacted, old entries are purged by a configurable retention window (3/7/15/30 days), and error messages are redacted too.",
      "sec.tag": "Security",
      "sec.title": "Prepare database access carefully",
      "sec.desc": "Use least-privilege credentials and review access permissions for real data:",
      "sec.i1": "Create a dedicated least-privilege database account for DataNexa",
      "sec.i2": "Add extra access controls for sensitive tables, fields and production networks",
      "sec.i3": "Keep Bearer Token authentication on and never leak the token",
      "sec.i4": "Review audit logs regularly and enable only the tools you need",
      "sec.i5": "Back up your databases — do not rely on DataNexa as the only boundary",
      "cta.title": "Start a simpler, more secure way<br>to connect AI to your databases",
      "cta.sub": "Download DataNexa — making AI database connections simpler",
      "cta.download": "Download Now",
      "cta.issue": "Report an Issue",
      "download.title": "Download DataNexa",
      "download.desc": "Choose the installer for your system. If GitHub is slow, use the accelerated download.",
      "download.direct": "GitHub Direct",
      "download.proxy": "Accelerated",
      "download.current": "For your system",
      "download.note": "Accelerated downloads are provided by GH-Proxy; DataNexa makes no guarantee regarding the availability of third-party services.",
      "star.title": "Enjoying DataNexa? Give it a Star",
      "star.desc": "It is open source and free to use. If it helps you, a star is the best encouragement — and it helps more people who need a tool like this find it.",
      "star.cta": "Star on GitHub",
      "star.continue": "Download Anyway",
      "credits.title": "To open source, to friends",
      "credits.sub": "DataNexa grows with the support of the open-source community and friends — this page is our thank-you note.",
      "credits.nav.ack": "Acknowledgements",
      "credits.nav.links": "Friendly Links",
      "credits.ack.tag": "Acknowledgements",
      "credits.ack.title": "To inspire and be inspired —<br><span class=\"grad-text\">the best cycle of open source</span>",
      "credits.ack.desc": "Special thanks to the DBX project. While implementing JDBC support, DataNexa drew on DBX's architecture design and implementation ideas. Our sincere gratitude goes to the DBX project and its contributors.",
      "credits.ack.ghproxy.title": "Download & update acceleration by <span class=\"grad-text\">GH-Proxy</span>",
      "credits.ack.ghproxy.desc": "Download acceleration for the DataNexa website and client is supported by GH-Proxy<sup class=\"footnote-mark\" aria-hidden=\"true\">*</sup>. Our respect goes to GH-Proxy for providing this free public service.",
      "credits.proxyDisclaimer": "The update download acceleration feature is implemented through a third-party service, and DataNexa cannot guarantee its availability.",
      "credits.service.title": "Open public acceleration<br><span class=\"grad-text\">is also an extension of the open-source spirit</span>",
      "credits.links.tag": "Friendly Links",
      "credits.links.title": "Sites worth a visit",
      "credits.friend.xd.name": "XD Lab",
      "credits.friend.xd.desc": "A software engineer's personal site — engineering write-ups, cloud-native and AI explorations, and open-source projects.",
      "credits.back": "Back to Home",
      "changelog.title": "Changelog",
      "changelog.sub": "DataNexa keeps improving — a better experience with every release.",
      "changelog.nav.versions": "Versions",
      "changelog.nav.releases": "GitHub Releases",
      "changelog.search": "Search a version or keyword",
      "changelog.filter.prerelease": "Include pre-releases",
      "changelog.status.loading": "Loading release history…",
      "changelog.noscript": "The changelog needs JavaScript to render. You can also read the release notes on GitHub Releases.",
      "footer.tag": "MCP Database Gateway",
      "footer.changelog": "Changelog",
      "footer.friends": "Links & Credits",
      "footer.copy1": "Copyright © 2026–2027 Zachary Wu All Rights Reserved.",
      "footer.copy2": "MySQL, PostgreSQL, SQLite and other names and trademarks belong to their respective owners"
    }
  };

  var zhCache = {};
  var attributeCache = {};
  var langBtn = document.getElementById("langToggle");

  /* The document title is per-page: body[data-title-zh / data-title-en] overrides
     the site default, so subpages keep their own title after a language switch. */
  function applyLang(lang, persist) {
    var nodes = document.querySelectorAll("[data-i18n]");
    if (lang === "en") {
      nodes.forEach(function (node) {
        var key = node.getAttribute("data-i18n");
        /* Help-page copy is handled by help.js so it can keep the scroll anchor. */
        if (key.indexOf("doc.") === 0) return;
        if (!(key in zhCache)) zhCache[key] = node.innerHTML;
        if (i18n.en[key]) node.innerHTML = i18n.en[key];
      });
      root.setAttribute("lang", "en");
      langBtn.textContent = "EN";
      document.title = document.body.getAttribute("data-title-en") || "DataNexa — Local Database MCP Gateway for AI Agents";
    } else {
      nodes.forEach(function (node) {
        var key = node.getAttribute("data-i18n");
        if (key.indexOf("doc.") === 0) return;
        if (key in zhCache) node.innerHTML = zhCache[key];
      });
      root.setAttribute("lang", "zh-CN");
      langBtn.textContent = "中";
      document.title = document.body.getAttribute("data-title-zh") || "DataNexa — 面向 AI Agent 的本地数据库 MCP 网关";
    }

    /* Attribute translations (placeholders, aria-labels…) live in their own cache,
       since an attribute value cannot be recovered from innerHTML. The syntax is
       data-i18n-attr="placeholder:key;aria-label:key". */
    document.querySelectorAll("[data-i18n-attr]").forEach(function (node) {
      node.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var separator = pair.indexOf(":");
        if (separator < 1) return;
        var attribute = pair.slice(0, separator).trim();
        var key = pair.slice(separator + 1).trim();
        if (!attribute || !key) return;
        var cacheKey = attribute + "|" + key;
        if (lang === "en") {
          if (!(cacheKey in attributeCache)) {
            attributeCache[cacheKey] = node.getAttribute(attribute) || "";
          }
          if (i18n.en[key]) node.setAttribute(attribute, i18n.en[key]);
        } else if (cacheKey in attributeCache) {
          node.setAttribute(attribute, attributeCache[cacheKey]);
        }
      });
    });

    /* Scripts that render their own text (the changelog) follow the toggle. */
    try {
      document.dispatchEvent(new CustomEvent("datanexa:langchange", { detail: { lang: lang } }));
    } catch (e) { /* ignore */ }

    if (persist !== false) {
      try { localStorage.setItem("datanexa-lang", lang); } catch (e) { /* ignore */ }
    }
  }

  function applyLangPreservingScroll(lang) {
    var currentY = window.scrollY;
    var anchor = null;
    var anchorTop = -Infinity;
    var sections = document.querySelectorAll("main section[id]");
    sections.forEach(function (section) {
      var top = section.getBoundingClientRect().top;
      if (top <= 96 && (!anchor || top > anchorTop)) {
        anchor = section;
        anchorTop = top;
      }
    });
    applyLang(lang);
    requestAnimationFrame(function () {
      var delta = anchor ? anchor.getBoundingClientRect().top - anchorTop : 0;
      window.scrollTo(0, Math.max(0, currentY + delta));
    });
  }

  /* Language init. An explicit choice made with the toggle always wins. Otherwise the
     default follows the system language: Chinese for zh / zh-CN / zh-TW / zh-HK …,
     English for everything else. The detected default is deliberately NOT persisted,
     so it keeps tracking the OS setting until the visitor picks a language manually. */
  function systemPrefersChinese() {
    var tag = (navigator.language || navigator.userLanguage || "").toLowerCase();
    return tag.indexOf("zh") === 0;
  }

  var savedLang = null;
  try { savedLang = localStorage.getItem("datanexa-lang"); } catch (e) { /* ignore */ }

  if (savedLang === "en" || savedLang === "zh") {
    applyLang(savedLang);
  } else if (systemPrefersChinese()) {
    langBtn.textContent = "中"; /* markup already ships Chinese */
  } else {
    applyLang("en", false);
  }

  langBtn.addEventListener("click", function () {
    applyLangPreservingScroll(root.getAttribute("lang") === "en" ? "zh" : "en");
    updateNavLayout();
  });

  /* ---------- Nav scroll state ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Responsive nav: compact mode + drawer ---------- */
  var navToggle = document.getElementById("navToggle");
  var navDrawer = document.getElementById("navDrawer");
  var navInner = document.querySelector(".nav-inner");
  nav.classList.add("nav-js");

  function closeNavDrawer() {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  /* Keep the full navigation on desktop. The drawer is a deliberate tablet/mobile
     layout, rather than a content-width toggle that can hide links on wide screens. */
  function updateNavLayout() {
    if (!navInner) return;
    var compact = window.innerWidth <= 1080;
    nav.classList.toggle("nav-compact", compact);
    if (!compact) closeNavDrawer();
  }

  window.addEventListener("resize", updateNavLayout, { passive: true });
  window.addEventListener("load", updateNavLayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateNavLayout);
  if (window.ResizeObserver && navInner) {
    new ResizeObserver(updateNavLayout).observe(navInner);
  }

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navDrawer.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeNavDrawer();
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !nav.contains(e.target)) closeNavDrawer();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNavDrawer();
  });

  updateNavLayout();

  /* ---------- 下载方式弹窗：GitHub 直连 / GH-Proxy 加速 ---------- */
  /* GH-Proxy 前缀只在这里定义一次，更新日志页从 window.DataNexaDownloads 取用。
     gh-proxy 只代理具体文件，无法代理 Releases 页面，
     所以安装包地址统一从 data/releases.json 取最新稳定版。 */
  var GH_PROXY = "https://gh-proxy.com/";

  /* 保证最终地址始终是 https://gh-proxy.com/https://github.com/…
     即使数据源给出协议相对地址（//github.com/…）或漏写协议，也会补齐。 */
  function proxyUrl(url) {
    var target = String(url || "").trim();
    if (target.indexOf("//") === 0) {
      target = "https:" + target;
    } else if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(target)) {
      target = "https://" + target;
    }
    return GH_PROXY + target;
  }

  window.DataNexaDownloads = { proxyUrl: proxyUrl };

  var downloadModal = document.getElementById("downloadModal");
  var openDownloadModal = null;

  if (downloadModal) {
    var downloadDialog = downloadModal.querySelector(".modal-dialog");
    var downloadLastFocused = null;
    var releasePromise = null;

    function formatDownloadSize(bytes) {
      if (!bytes) return "";
      var mb = bytes / 1048576;
      if (mb >= 1) return (Math.round(mb * 10) / 10).toFixed(1) + " MB";
      return Math.max(1, Math.round(bytes / 1024)) + " KB";
    }

    function detectDownloadPlatform() {
      var ua = navigator.userAgent || "";
      if (/Windows|Win32|Win64/i.test(ua)) return "windows";
      if (/Macintosh|Mac OS X/i.test(ua)) return "macos";
      return "";
    }

    function loadLatestRelease() {
      if (!releasePromise) {
        releasePromise = fetch("data/releases.json", { cache: "no-cache" })
          .then(function (response) {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.json();
          })
          .then(function (data) {
            var releases = (data && data.releases) || [];
            for (var i = 0; i < releases.length; i++) {
              if (releases[i].tag === data.latestStable) return releases[i];
            }
            return releases[0] || null;
          })
          .catch(function () { return null; });
      }
      return releasePromise;
    }

    function applyDownloadRelease(release) {
      if (!release) return;
      var platform = detectDownloadPlatform();
      var assets = release.assets || [];

      downloadModal.querySelectorAll("[data-dl-platform]").forEach(function (row) {
        var key = row.getAttribute("data-dl-platform");
        var asset = null;
        for (var i = 0; i < assets.length; i++) {
          if (assets[i].platform === key) { asset = assets[i]; break; }
        }
        if (!asset || !asset.downloadUrl) { row.hidden = true; return; }

        var meta = row.querySelector("[data-dl-meta]");
        if (meta) {
          meta.textContent = release.tag + (asset.sizeBytes ? " · " + formatDownloadSize(asset.sizeBytes) : "");
        }
        var direct = row.querySelector("[data-dl-direct]");
        if (direct) direct.href = asset.downloadUrl;
        var proxy = row.querySelector("[data-dl-proxy]");
        if (proxy) {
          proxy.href = proxyUrl(asset.downloadUrl);
          proxy.hidden = false;
        }
        var badge = row.querySelector(".dl-platform-badge");
        if (badge) badge.hidden = key !== platform;
        if (key === platform) row.classList.add("is-recommended");
      });

      var notes = downloadModal.querySelector(".dl-notes");
      if (notes) notes.hidden = !downloadModal.querySelector("[data-dl-proxy]:not([hidden])");
    }

    function closeDownloadModal() {
      if (downloadModal.hidden) return;
      downloadModal.hidden = true;
      document.body.classList.remove("modal-open");
      if (downloadLastFocused && downloadLastFocused.focus) downloadLastFocused.focus();
    }

    openDownloadModal = function (trigger) {
      downloadLastFocused = trigger || document.activeElement || null;
      downloadModal.hidden = false;
      document.body.classList.add("modal-open");
      var target = downloadModal.querySelector(".dl-direct") || downloadDialog;
      if (target && target.focus) target.focus();
      loadLatestRelease().then(applyDownloadRelease);
    };

    downloadModal.querySelectorAll("[data-download-close]").forEach(function (node) {
      node.addEventListener("click", closeDownloadModal);
    });

    /* 选中任一方式后收起弹窗，让下载在后台开始 */
    downloadModal.querySelectorAll(".dl-options a").forEach(function (link) {
      link.addEventListener("click", function () { closeDownloadModal(); });
    });

    document.addEventListener("keydown", function (e) {
      if (downloadModal.hidden) return;
      if (e.key === "Escape") { closeDownloadModal(); return; }
      if (e.key === "Tab" && downloadDialog) {
        var focusables = Array.prototype.filter.call(
          downloadDialog.querySelectorAll("a[href], button:not([disabled])"),
          function (node) { return node.offsetParent !== null; }
        );
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });
  }

  /* ---------- Star 提示弹窗：点击下载时提示一次，之后不再打扰 ---------- */
  var starModal = document.getElementById("starModal");

  if (starModal) {
    /* 只弹一次：只要弹过并把结果写进 localStorage，之后永远不再弹出。
       写入时机为关闭弹窗的那一刻（去 Star / 直接下载 / × / 遮罩 / Esc 都算）。 */
    var STAR_KEY = "datanexa-star-prompt";
    var dialog = starModal.querySelector(".modal-dialog");
    var lastFocused = null;

    function hasPrompted() {
      try { return localStorage.getItem(STAR_KEY) !== null; } catch (e) { return false; }
    }

    function rememberPrompted(action) {
      try {
        localStorage.setItem(STAR_KEY, JSON.stringify({ action: action, at: Date.now() }));
      } catch (e) { /* ignore */ }
    }

    function isOpen() { return !starModal.hidden; }

    function openStarModal(trigger) {
      lastFocused = trigger || null;
      starModal.hidden = false;
      document.body.classList.add("modal-open");
      var target = starModal.querySelector(".js-star-cta") || dialog;
      if (target && target.focus) target.focus();
    }

    function closeStarModal(action) {
      if (!isOpen()) return;
      rememberPrompted(action || "closed");
      starModal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    /* 下载入口：首次点击先提示 Star，之后每次点击打开下载方式弹窗 */
    document.querySelectorAll(".js-download").forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!hasPrompted()) {
          e.preventDefault();
          openStarModal(link);
          return;
        }
        if (!openDownloadModal) return;
        e.preventDefault();
        openDownloadModal(link);
      });
    });

    /* 去 Star：新标签页打开仓库，同时在当前页准备好下载弹窗，
       这样从 GitHub 切回来时可以直接选择下载方式 */
    var starCta = starModal.querySelector(".js-star-cta");
    if (starCta) {
      starCta.addEventListener("click", function () {
        closeStarModal("starred");
        if (openDownloadModal) openDownloadModal();
      });
    }

    /* 直接下载：关闭 Star 提示后进入下载方式选择 */
    var starContinue = starModal.querySelector(".js-star-continue");
    if (starContinue) {
      starContinue.addEventListener("click", function (e) {
        if (!openDownloadModal) return; /* 弹窗不可用时回退到 Releases 链接 */
        e.preventDefault();
        closeStarModal("continued");
        openDownloadModal();
      });
    }

    starModal.querySelectorAll("[data-modal-close]").forEach(function (node) {
      node.addEventListener("click", function () { closeStarModal("dismissed"); });
    });

    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") {
        closeStarModal("dismissed");
        return;
      }
      /* 焦点留在弹窗内，Tab 循环 */
      if (e.key === "Tab" && dialog) {
        var focusables = dialog.querySelectorAll("a[href], button:not([disabled])");
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealNodes = document.querySelectorAll(".reveal");
  var pendingReveal = Array.prototype.slice.call(revealNodes);
  function revealNode(node) {
    node.classList.add("visible");
    var i = pendingReveal.indexOf(node);
    if (i > -1) pendingReveal.splice(i, 1);
  }
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealNode(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealNodes.forEach(function (node) { observer.observe(node); });
    /* 锚点跳转/快速滚动会瞬间越过部分区块，IO 不会为「从未相交」的元素回调；
       滚动时兜底：完全滚出视口上方的元素直接显示，避免回滚后内容仍隐藏 */
    var revealSkipped = function () {
      for (var i = pendingReveal.length - 1; i >= 0; i--) {
        if (pendingReveal[i].getBoundingClientRect().bottom < 0) revealNode(pendingReveal[i]);
      }
    };
    window.addEventListener("scroll", revealSkipped, { passive: true });
  } else {
    revealNodes.forEach(revealNode);
  }
})();
