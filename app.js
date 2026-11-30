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
      title: "Retail Order-to-Cash Process Optimization",
      brief: "Audited OmniCart's 46.5-hour Order-to-Cash lifecycle and engineered a future-state workflow eliminating 4 redundant manual approval handoffs.",
      outcomes: [
        "Cut simulated total O2C cycle time by 35.1% (46.5 hrs to 30.2 hrs).",
        "Authored full BRD, FRD, BPMN 2.0 Draw.io diagrams, and 28 Agile user stories.",
        "Delivered 100% traced RTM and 32 UAT test scenarios covering GST and fraud holds."
      ],
      tools: ["BRD & FRD", "BPMN 2.0", "Draw.io", "Jira Backlog", "RTM", "UAT"],
      repo: "https://github.com/vishnu-varthan63/order-to-cash-ba-case-study",
      live: "",
      images: [
        { src: "./assets/images/o2c_turnaround.png", cap: "As-Is (46.5h) vs. To-Be (30.2h) stage-by-stage cycle-time reduction (-35.1%)." }
      ]
    },
    {
      kicker: "CASE FILE 02",
      title: "E-Commerce Revenue, Retention & Funnel BI",
      brief: "Audited 55,000 raw order records in SQL, removed 1,013 corrupted/duplicate rows, and built a Star Schema Power BI reporting model.",
      outcomes: [
        "RFM analysis revealed the top 31% of customers (Champions) drive 60.3% of revenue.",
        "Isolated category margin leakage in Electronics at 11.73% net margin.",
        "Flagged East-region 48h delivery SLA drops at 36.5% compliance vs. 82.6% in West."
      ],
      tools: ["MySQL", "CTEs & Window Functions", "Power BI", "Star Schema", "DAX", "RFM & Cohorts"],
      repo: "https://github.com/vishnu-varthan63/ecommerce-sql-powerbi-analytics",
      live: "",
      images: [
        { src: "./assets/images/ecom_revenue_margin.png", cap: "Page 1: Monthly completed revenue trend and category margin leakage." },
        { src: "./assets/images/ecom_rfm_cohort.png", cap: "Page 2: RFM customer vs. revenue concentration and cohort retention heatmap." },
        { src: "./assets/images/ecom_funnel_sla.png", cap: "Page 3: Checkout funnel drop-offs and regional 48h delivery SLA compliance." }
      ]
    },
    {
      kicker: "CASE FILE 03",
      title: "Automated Sales MIS & Inventory Forecasting",
      brief: "Replaced manual weekly spreadsheet consolidation across 16,640 SKU-level rows with an automated Power Query, Excel, and Python pipeline.",
      outcomes: [
        "Reduced weekly MIS preparation time from 3 hours to under 10 minutes.",
        "Quarantined 398 duplicate, missing-SKU, and outlier-price rows automatically.",
        "ABC Pareto showed 19 Class A SKUs drive 69.9% of revenue while 38 Class C SKUs drive 10.2%."
      ],
      tools: ["Power Query", "Advanced Excel", "XLOOKUP", "Python (Pandas)", "ABC Pareto", "Matplotlib"],
      repo: "https://github.com/vishnu-varthan63/sales-mis-excel-python-automation",
      live: "",
      images: [
        { src: "./assets/images/mis_abc_pareto.png", cap: "ABC Inventory Classification: 19 fast-moving SKUs generate 69.9% of revenue." },
        { src: "./assets/images/mis_seasonal_regions.png", cap: "Monthly seasonality spikes (Oct, Nov, May) and regional sales breakdown." }
      ]
    },
    {
      kicker: "CASE FILE 04",
      title: "OmniCart Tracking & Ops Exception Wireframe",
      brief: "Interactive dual-tab HTML wireframe prototype bridging customer self-serve order tracking with Ops exception-queue SLA triage.",
      outcomes: [
        "Customer portal displays 5-milestone order progress with masked guest PII.",
        "Pre-pack cancellation cutoff automatically disables once packing completes.",
        "Ops queue enforces mandatory 10-char audit remarks on every approve/reject action."
      ],
      tools: ["HTML / CSS / JS", "Wireframing", "UX Flows", "Gherkin AC", "UAT"],
      repo: "https://github.com/vishnu-varthan63/order-to-cash-ba-case-study",
      live: "./assets/wireframe.html",
      iframe: "./assets/wireframe.html",
      images: []
    }
  ];

  let currentPage = 0;
  let activeCaseIdx = 0;
  let activeImgIdx = 0;

  // Build bottom capsule progress ticks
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

  // Case File Detail Spread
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
      caseImgCaption.textContent = "Interactive dual-tab wireframe prototype (click Open Prototype for full tab).";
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

  // Fullscreen Lightbox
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

  // Topbar, Contents & Navigation wiring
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

  // Keyboard shortcuts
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

  // Copy email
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

  // Deep-link hash support on load
  const initialHash = window.location.hash.replace("#", "");
  const matchedIdx = pages.findIndex((p) => p.dataset.hash === initialHash);
  capsulePrevBtn.disabled = true;
  if (matchedIdx > 0) goToPage(matchedIdx, false);
})();
