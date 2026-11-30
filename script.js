const projects = [
  {
    arcana: "ARCANA I • BA & AGILE",
    title: "Retail Order-to-Cash Process Optimization",
    subtitle: "Process Improvement, Documentation & Agile Delivery",
    url: "https://github.com/vishnu-varthan63/order-to-cash-ba-case-study",
    stats: [
      { val: "46.5h → 30.2h", lbl: "O2C Cycle Time (-35.1%)" },
      { val: "4 Handoffs", lbl: "Redundant Approvals Removed" },
      { val: "28 Stories", lbl: "Jira Backlog & Gherkin AC" },
      { val: "32 Cases", lbl: "UAT Scenarios & 100% RTM" }
    ],
    bullets: [
      "Audited an end-to-end retail Order-to-Cash workflow and designed an optimized future-state process in Draw.io, removing 4 redundant manual approval steps and cutting total cycle time by 35% from 46.5 hours to 30.2 hours.",
      "Authored Business and Functional Requirements Documents, 28 Agile user stories in Jira, a Requirements Traceability Matrix, and 32 UAT test cases to ensure full release coverage.",
      "Built an interactive order-tracking and exception-queue wireframe prototype to reduce manual status follow-ups and standardize order verification."
    ],
    stack: ["BRD & FRD", "BPMN 2.0", "Draw.io", "Jira Backlog", "RTM", "UAT", "HTML Wireframe"]
  },
  {
    arcana: "ARCANA II • SQL & POWER BI",
    title: "E-Commerce Revenue, Retention & Funnel Analytics",
    subtitle: "SQL Analytics, Customer Segmentation & Power BI",
    url: "https://github.com/vishnu-varthan63/ecommerce-sql-powerbi-analytics",
    stats: [
      { val: "53,987 Orders", lbl: "Cleaned from 55,000 Raw Rows" },
      { val: "60.3% Revenue", lbl: "Driven by Top 31% Champions" },
      { val: "11.7% Margin", lbl: "Electronics Leakage Flagged" },
      { val: "36.5% SLA", lbl: "East Region Bottleneck Found" }
    ],
    bullets: [
      "Cleaned and validated 55,000 raw order records in SQL, removing 1,013 duplicate and invalid entries before structuring a Star Schema data model in Power BI.",
      "Ran SQL cohort retention and RFM segmentation analysis, uncovering that the top 31% of customers drive 60.3% of total revenue while identifying 446 high-value customers at risk of churn.",
      "Surfaced category margin leakage in Electronics at 11.7% net margin and East-region delivery SLA drops at 36.5% compliance through a 3-page executive KPI dashboard."
    ],
    stack: ["MySQL", "CTEs & Window Functions", "Power BI", "Star Schema", "DAX", "RFM & Cohort Analysis"]
  },
  {
    arcana: "ARCANA III • EXCEL & PYTHON",
    title: "Automated Sales MIS & Inventory Forecasting",
    subtitle: "Excel Automation, Data Validation & Python EDA",
    url: "https://github.com/vishnu-varthan63/sales-mis-excel-python-automation",
    stats: [
      { val: "3h → <10m", lbl: "Weekly MIS Prep Time Saved" },
      { val: "16,640 Rows", lbl: "SKU Records Validated" },
      { val: "398 Quarantined", lbl: "Duplicate & Outlier Errors" },
      { val: "69.9% Revenue", lbl: "From 19 Class A SKUs" }
    ],
    bullets: [
      "Automated a multi-sheet Sales MIS covering 16,640 SKU-level records with Power Query and dynamic Excel formulas, cutting weekly report prep from 3 hours to under 10 minutes.",
      "Built automated data validation checks in Python and Excel that quarantined 398 duplicate, missing-SKU, and outlier-price records before reporting.",
      "Performed ABC inventory Pareto analysis in Python, identifying 19 fast-moving SKUs driving 69.9% of revenue alongside 38 slow-moving SKUs and seasonal demand peaks for reorder planning."
    ],
    stack: ["Excel Formulas", "Power Query", "Python", "Pandas & NumPy", "Matplotlib", "ABC Pareto"]
  }
];

const cards = document.querySelectorAll(".tarot-card");
const rpArcana = document.getElementById("rpArcana");
const rpTitle = document.getElementById("rpTitle");
const rpSubtitle = document.getElementById("rpSubtitle");
const rpLink = document.getElementById("rpLink");
const rpStats = document.getElementById("rpStats");
const rpBullets = document.getElementById("rpBullets");
const rpStack = document.getElementById("rpStack");

function renderProject(idx) {
  const p = projects[idx];
  cards.forEach((c, i) => {
    const active = i === idx;
    c.classList.toggle("active", active);
    c.setAttribute("aria-selected", String(active));
  });

  rpArcana.textContent = p.arcana;
  rpTitle.textContent = p.title;
  rpSubtitle.textContent = p.subtitle;
  rpLink.href = p.url;

  rpStats.innerHTML = p.stats
    .map(s => `<div class="rp-stat-box"><div class="rp-stat-val">${s.val}</div><div class="rp-stat-lbl">${s.lbl}</div></div>`)
    .join("");
  rpBullets.innerHTML = p.bullets.map(b => `<li>${b}</li>`).join("");
  rpStack.innerHTML = p.stack.map(t => `<span>${t}</span>`).join("");
}

cards.forEach(card => {
  card.addEventListener("click", () => renderProject(Number(card.dataset.project)));
});

renderProject(0);

// Copy Email helper
const copyBtn = document.getElementById("copyEmailBtn");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("vishnuvarthansenthilkumar@gmail.com");
    copyBtn.textContent = "Email Copied ✓";
    setTimeout(() => (copyBtn.textContent = "Copy Email"), 2200);
  } catch {
    copyBtn.textContent = "vishnuvarthansenthilkumar@gmail.com";
  }
});

// Subtle Starfield Canvas
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
let stars = [];

function initStars() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(95, Math.floor((canvas.width * canvas.height) / 16000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.3,
    a: Math.random() * 0.6 + 0.2,
    da: (Math.random() - 0.5) * 0.008
  }));
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    s.a += s.da;
    if (s.a < 0.15 || s.a > 0.85) s.da *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(243, 220, 148, ${s.a.toFixed(2)})`;
    ctx.fill();
  }
  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", initStars);
initStars();
animateStars();
