(() => {
  const pages = Array.from(document.querySelectorAll(".ds-page"));
  const contentItems = Array.from(document.querySelectorAll(".ds-contents-item"));
  const contentsBtn = document.getElementById("contentsBtn");
  const contentsMenu = document.getElementById("contentsMenu");
  const capsulePrevBtn = document.getElementById("capsulePrevBtn");
  const capsuleNextBtn = document.getElementById("capsuleNextBtn");
  const capsuleCount = document.getElementById("capsuleCount");
  const capsuleLabel = document.getElementById("capsuleLabel");
  const capsuleTicks = document.getElementById("capsuleTicks");

  const casesData = [
    {
      kicker: "CASE FILE 01",
      title: "VesselWatch — Maritime Cargo QA Suite",
      brief: "Risk-based exploratory testing and automated pytest + Selenium portal suite covering ISO 6346 Mod-11 container validation, SOLAS weights, EDI-315 idempotency, and 5-day port demurrage boundaries.",
      outcomes: [
        "Logged 8 exploratory maritime defects covering Day-5 demurrage tariff rounding, ISO equipment category bypasses, and out-of-order EDI webhook reversals.",
        "Automated 28 pytest assertions spanning multi-leg transshipment states, UTC port ETA deltas, SQLite ledger checks, and Selenium Explicit-Wait portal flows.",
        "Configured GitHub Actions CI running headless Chrome tests and uploading pytest-html reports on every commit."
      ],
      tools: ["Selenium WebDriver", "Exploratory QA", "ISO 6346 / EDI-315", "Pytest BVA", "GitHub Actions CI"],
      repo: "https://github.com/vishnu-varthan63/vesselwatch-cargo-qa",
      live: "",
      images: [
        { src: "./assets/images/vesselwatch_qa_exhibit.png", cap: "28/28 passed pytest + Selenium UI assertions and Day 0–12 demurrage tariff BVA verification." }
      ]
    },
    {
      kicker: "CASE FILE 02",
      title: "ShopGuard — Selenium WebDriver POM Framework",
      brief: "Maintainable Page Object Model (POM) automation framework built with Selenium WebDriver, Explicit & Fluent Waits, CSV data-driven matrix execution, and automatic screenshot capture on failure.",
      outcomes: [
        "Separated all ID, CSS, and dynamic XPath locators into BasePage, CheckoutPage, and ExceptionQueuePage objects with zero static sleeps.",
        "Executed 11 headless Chrome E2E tests covering CSV promo/stock validation, stale-DOM row resolution, and 390px mobile overflow checks.",
        "Implemented pytest failure hooks saving full-viewport PNG failure screenshots inside GitHub Actions CI artifacts."
      ],
      tools: ["Selenium WebDriver", "Page Object Model", "Explicit & Fluent Waits", "Data-Driven CSV", "Pytest Hooks"],
      repo: "https://github.com/vishnu-varthan63/shopguard-selenium-pom",
      live: "",
      images: [
        { src: "./assets/images/shopguard_pom_exhibit.png", cap: "Page Object Model layer architecture: BasePage Fluent Waits, CSV data matrix, and failure screenshot hooks." }
      ]
    },
    {
      kicker: "CASE FILE 03",
      title: "LedgerCheck — API Contract, SLA & SQL Verifier",
      brief: "Backend QA verification framework testing REST contract schemas, bearer auth, idempotency-key replay conflicts, sub-50ms p95 throughput SLAs, and SQL Star Schema reconciliation.",
      outcomes: [
        "Automated 13 pytest assertions validating HTTP 200/201, 400 negative schema payloads, 401 auth errors, 404 lookups, and 409 double-refund conflicts.",
        "Verified sub-50ms p95 response latency across 200 sequential order captures with strict Idempotency-Key deduplication.",
        "Enforced zero SQL orphans via LEFT JOIN, zero double captures via GROUP BY HAVING, and net balance reconciliation in SQLite."
      ],
      tools: ["REST API QA", "SQL Reconciliation", "Idempotency Testing", "Latency SLA", "GitHub Actions CI"],
      repo: "https://github.com/vishnu-varthan63/ledgercheck-verifier",
      live: "",
      images: [
        { src: "./assets/images/ledgercheck_exhibit.png", cap: "200-order batch latency p95 SLA curve and SQL Star Schema reconciliation gate results (13/13 PASS)." }
      ]
    },
    {
      kicker: "CASE FILE 04",
      title: "E-Commerce O2C Manual & Automated QA",
      brief: "Built a complete STLC testing suite for OmniCart's Order-to-Cash platform covering checkout inventory locks, rule-engine fraud holds, and GST tax splits.",
      outcomes: [
        "Authored 27 documented manual test cases and 41 automated pytest functional and boundary checks linked in an RTM.",
        "Logged 12 reproducible defects (3 P1 blockers, 5 P2 majors, 4 P3 minors) and verified fixes via retesting.",
        "Wired GitHub Actions CI to verify every push cleanly."
      ],
      tools: ["STLC", "Test Cases", "Pytest", "RTM", "Defect Triage", "GitHub Actions CI"],
      repo: "https://github.com/vishnu-varthan63/ecommerce-o2c-qa-testing-suite",
      live: "",
      images: [
        { src: "./assets/images/qa_o2c_test_coverage.png", cap: "41 automated pytest + 27 manual test cases and 12 defects triaged by severity (P1–P3)." }
      ]
    },
    {
      kicker: "CASE FILE 05",
      title: "Sales MIS Regression Automation Suite",
      brief: "Built an automated pytest regression suite verifying Excel Power Query transformations, data-quality quarantine rules, and ABC Pareto inventory formulas.",
      outcomes: [
        "Passed 8/8 automated pytest regression suites covering schema, duplicate guards, price boundaries, and formula math.",
        "Quarantined 398 corrupted rows out of 16,640 SKU records (240 duplicates, 95 missing SKUs, 63 price anomalies).",
        "Automated weekly QA regression verification inside GitHub Actions CI."
      ],
      tools: ["Pytest", "Python", "Regression Testing", "Excel Verification", "GitHub Actions CI"],
      repo: "https://github.com/vishnu-varthan63/sales-mis-regression-automation-qa",
      live: "",
      images: [
        { src: "./assets/images/qa_regression_pipeline.png", cap: "Automated pytest regression checks and 398 quarantined data defects across 16,640 rows." }
      ]
    },
    {
      kicker: "CASE FILE 06",
      title: "OmniCart UI Functional Test Target",
      brief: "Interactive dual-tab web target used to execute boundary testing, pre-pack self-cancellation cutoff verification, and Ops remark validation checks.",
      outcomes: [
        "Verified Cancel button automatically disables once Pack Event triggers.",
        "Tested minimum 10-character remark boundary validation on Ops Approve/Reject buttons.",
        "Confirmed guest PII masking for customer phone and street address fields."
      ],
      tools: ["UI Testing", "Boundary Value", "Positive/Negative", "Chrome DevTools", "HTML/JS"],
      repo: "https://github.com/vishnu-varthan63/playwright-ui-e2e-automation-qa",
      live: "./assets/wireframe.html",
      iframe: "./assets/wireframe.html",
      images: []
    }
  ];

  let currentPage = 0;
  let activeCaseIdx = 0;
  let activeImgIdx = 0;

  pages.forEach((p, idx) => {
    const tick = document.createElement("button");
    tick.type = "button";
    tick.className = "ds-tick" + (idx === 0 ? " active" : "");
    tick.title = p.dataset.label;
    tick.addEventListener("click", () => goToPage(idx));
    capsuleTicks.appendChild(tick);
  });

  function goToPage(target, updateHash = true) {
    if (target < 0 || target >= pages.length) return;
    if (target === currentPage && pages[currentPage].classList.contains("active")) return;

    const forward = target >= currentPage;
    pages[currentPage].classList.remove("active", "enter-next", "enter-prev");
    currentPage = target;

    const nextPageEl = pages[currentPage];
    nextPageEl.classList.add("active", forward ? "enter-next" : "enter-prev");

    contentItems.forEach((item, i) => item.classList.toggle("active", i === currentPage));
    Array.from(capsuleTicks.children).forEach((t, i) => t.classList.toggle("active", i === currentPage));

    capsuleCount.textContent = `0${currentPage + 1} / 0${pages.length}`;
    capsuleLabel.textContent = nextPageEl.dataset.label;
    capsulePrevBtn.disabled = currentPage === 0;
    capsuleNextBtn.disabled = currentPage === pages.length - 1;

    if (updateHash) {
      const hash = nextPageEl.dataset.hash;
      history.replaceState(null, "", hash === "home" ? "#home" : `#${hash}`);
    }

    contentsMenu.hidden = true;
    contentsBtn.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const casesGridView = document.getElementById("casesGridView");
  const caseDetailView = document.getElementById("caseDetailView");
  const caseMainImg = document.getElementById("caseMainImg");
  const caseProtoFrame = document.getElementById("caseProtoFrame");
  const caseThumbs = document.getElementById("caseThumbs");
  const caseImgCaption = document.getElementById("caseImgCaption");
  const fullScreenBtn = document.getElementById("fullScreenBtn");

  function renderCaseImage(idx) {
    const item = casesData[activeCaseIdx];
    activeImgIdx = idx;
    if (item.iframe) {
      caseMainImg.hidden = true;
      caseProtoFrame.hidden = false;
      caseProtoFrame.src = item.iframe;
      caseThumbs.innerHTML = "";
      caseImgCaption.textContent = "Interactive UI test target (click Open Test Target for full tab).";
      fullScreenBtn.hidden = true;
      return;
    }

    fullScreenBtn.hidden = false;
    caseProtoFrame.hidden = true;
    caseMainImg.hidden = false;
    caseMainImg.src = item.images[activeImgIdx].src;
    caseImgCaption.textContent = item.images[activeImgIdx].cap;

    caseThumbs.innerHTML = "";
    item.images.forEach((im, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ds-thumb" + (i === activeImgIdx ? " is-active" : "");
      btn.innerHTML = `<img src="${im.src}" alt="Exhibit thumbnail ${i + 1}" />`;
      btn.addEventListener("click", () => renderCaseImage(i));
      caseThumbs.appendChild(btn);
    });
  }

  function openCase(idx) {
    activeCaseIdx = idx;
    const item = casesData[idx];
    casesGridView.hidden = true;
    caseDetailView.hidden = false;

    document.getElementById("caseCounter").textContent = `0${idx + 1} / 0${casesData.length}`;
    document.getElementById("caseKicker").textContent = item.kicker;
    document.getElementById("caseTitle").textContent = item.title;
    document.getElementById("caseBrief").textContent = item.brief;

    const outList = document.getElementById("caseOutcomes");
    outList.innerHTML = item.outcomes.map((o) => `<li>${o}</li>`).join("");

    const toolsEl = document.getElementById("caseTools");
    toolsEl.innerHTML = item.tools.map((t) => `<span>${t}</span>`).join("");

    document.getElementById("caseRepoLink").href = item.repo;
    const liveLink = document.getElementById("caseLiveLink");
    if (item.live) {
      liveLink.hidden = false;
      liveLink.href = item.live;
    } else {
      liveLink.hidden = true;
    }

    document.getElementById("prevCaseBtn").disabled = idx === 0;
    document.getElementById("nextCaseBtn").disabled = idx === casesData.length - 1;

    renderCaseImage(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeCaseDetail() {
    caseDetailView.hidden = true;
    casesGridView.hidden = false;
  }

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCase(Number(btn.dataset.openCase));
    });
  });

  document.querySelectorAll(".ds-file-card").forEach((card) => {
    card.addEventListener("click", () => openCase(Number(card.dataset.case)));
  });

  document.getElementById("backToGridBtn").addEventListener("click", closeCaseDetail);
  document.getElementById("prevCaseBtn").addEventListener("click", () => {
    if (activeCaseIdx > 0) openCase(activeCaseIdx - 1);
  });
  document.getElementById("nextCaseBtn").addEventListener("click", () => {
    if (activeCaseIdx < casesData.length - 1) openCase(activeCaseIdx + 1);
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbCounter = document.getElementById("lbCounter");
  const lbThumbs = document.getElementById("lbThumbs");

  function renderLightbox(idx) {
    const imgs = casesData[activeCaseIdx].images;
    if (!imgs.length) return;
    activeImgIdx = (idx + imgs.length) % imgs.length;
    lbImg.src = imgs[activeImgIdx].src;
    lbCaption.textContent = imgs[activeImgIdx].cap;
    lbCounter.textContent = `${activeImgIdx + 1} / ${imgs.length}`;
    lbThumbs.innerHTML = "";
    imgs.forEach((im, i) => {
      const b = document.createElement("button");
      b.type = "button";
      if (i === activeImgIdx) b.classList.add("active");
      b.innerHTML = `<img src="${im.src}" alt="Lightbox thumbnail" />`;
      b.addEventListener("click", () => renderLightbox(i));
      lbThumbs.appendChild(b);
    });
  }

  function openLightbox() {
    if (!casesData[activeCaseIdx].images.length) return;
    renderLightbox(activeImgIdx);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    fullScreenBtn.focus();
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    renderCaseImage(activeImgIdx);
  }

  fullScreenBtn.addEventListener("click", openLightbox);
  caseMainImg.addEventListener("click", openLightbox);
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => renderLightbox(activeImgIdx - 1));
  document.getElementById("lbNext").addEventListener("click", () => renderLightbox(activeImgIdx + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.getElementById("brandHomeBtn").addEventListener("click", () => goToPage(0));
  document.getElementById("openDossierBtn").addEventListener("click", () => goToPage(1));
  document.getElementById("topContactBtn").addEventListener("click", () => goToPage(6));

  contentsBtn.addEventListener("click", () => {
    const opening = contentsMenu.hidden;
    contentsMenu.hidden = !opening;
    contentsBtn.setAttribute("aria-expanded", String(opening));
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".ds-contents-wrap")) {
      contentsMenu.hidden = true;
      contentsBtn.setAttribute("aria-expanded", "false");
    }
  });

  contentItems.forEach((item) => item.addEventListener("click", () => goToPage(Number(item.dataset.page))));
  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeCaseDetail();
      goToPage(Number(btn.dataset.jump));
    });
  });

  capsulePrevBtn.addEventListener("click", () => goToPage(currentPage - 1));
  capsuleNextBtn.addEventListener("click", () => goToPage(currentPage + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(activeImgIdx - 1);
      if (e.key === "ArrowRight") renderLightbox(activeImgIdx + 1);
      return;
    }
    if (e.key === "ArrowLeft") goToPage(currentPage - 1);
    if (e.key === "ArrowRight") goToPage(currentPage + 1);
  });

  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("vishnuvarthansenthilkumar@gmail.com");
      copyBtn.textContent = "Copied!";
      setTimeout(() => { copyBtn.textContent = "Copy email"; }, 1800);
    } catch {
      copyBtn.textContent = "vishnuvarthansenthilkumar@gmail.com";
    }
  });

  const initialHash = window.location.hash.replace("#", "");
  const matchedIdx = pages.findIndex((p) => p.dataset.hash === initialHash);
  capsulePrevBtn.disabled = true;
  if (matchedIdx > 0) goToPage(matchedIdx, false);
})();
