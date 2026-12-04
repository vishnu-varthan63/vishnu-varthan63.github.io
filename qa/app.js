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
      title: "Shipping & Container Tracking QA Suite",
      brief: "Session-based exploratory testing and automated pytest suite for an ocean cargo tracking portal covering ISO container IDs, Bill of Lading validation, UTC ETAs, and EDI webhooks.",
      outcomes: [
        "Logged 8 maritime exploratory defects (2 P1 blockers, 4 P2 majors, 2 P3 minors) including out-of-order EDI state reversals and negative timezone transit hours.",
        "Automated 22 pytest boundary and state-machine checks covering 5.0-day demurrage SLA boundaries and duplicate webhook idempotency.",
        "Configured GitHub Actions CI to run all 22 checks automatically on every commit."
      ],
      tools: ["Exploratory Testing", "Maritime Domain", "Pytest", "Boundary Value", "GitHub Actions CI"],
      repo: "https://github.com/vishnu-varthan63/shipping-container-tracking-qa-suite",
      live: "",
      images: [
        { src: "./assets/images/shipping_qa_coverage.png", cap: "22/22 passed pytest checks and 8 exploratory ocean-shipping bugs logged." }
      ]
    },
    {
      kicker: "CASE FILE 02",
      title: "Playwright Browser UI E2E Automation",
      brief: "Headless Chromium/Chrome end-to-end UI test suite verifying interactive web workflows, boundary alert dialogs, mobile responsiveness, and HTML test execution reports.",
      outcomes: [
        "Automated 7 real browser E2E flows testing masked PII, pack cutoff rules, GST invoice button enablement, and 9 vs. 10-char remark validation.",
        "Verified mobile 375x812 responsive rendering with zero horizontal overflow.",
        "Generated self-contained pytest-html execution reports automatically inside GitHub Actions CI."
      ],
      tools: ["Playwright", "Headless Chromium", "Pytest-HTML", "UI E2E", "GitHub Actions CI"],
      repo: "https://github.com/vishnu-varthan63/playwright-ui-e2e-automation-qa",
      live: "",
      images: [
        { src: "./assets/images/ui_e2e_summary.png", cap: "7/7 Playwright browser UI E2E flows passing across desktop and 375px mobile viewports." }
      ]
    },
    {
      kicker: "CASE FILE 03",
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
      kicker: "CASE FILE 04",
      title: "REST API & SQL Database Validation Suite",
      brief: "Created an automated backend QA framework running REST API contract assertions alongside SQL database integrity audits across 55,000 order records.",
      outcomes: [
        "Verified 16 REST API tests covering 200/201 happy paths, 400 bad inputs, 404 lookups, and 409 idempotent retries.",
        "Audited 55,000 SQL rows via 6 integrity tests catching 800 duplicate IDs, 120 null customers, and 93 invalid quantities.",
        "Verified zero orphan foreign keys across Star Schema tables and automated execution in GitHub Actions CI."
      ],
      tools: ["Python", "Pytest", "REST API Testing", "SQLite / MySQL", "GitHub Actions CI"],
      repo: "https://github.com/vishnu-varthan63/api-and-sql-data-validation-qa",
      live: "",
      images: [
        { src: "./assets/images/qa_api_sql_validation.png", cap: "SQL database audit (1,013 integrity defects caught) and REST API contract checks." }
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
