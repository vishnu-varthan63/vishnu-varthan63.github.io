(() => {
  const spreads = Array.from(document.querySelectorAll(".spread"));
  const tabs = Array.from(document.querySelectorAll(".tab-pill"));
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const pageLabel = document.getElementById("pageLabel");
  const dotBar = document.getElementById("dotBar");
  const openDossierBtn = document.getElementById("openDossierBtn");

  const titles = [
    "Cover",
    "Profile & Skills",
    "Case Study 01: Retail O2C",
    "Case Study 02: E-Commerce BI",
    "Case Study 03: Sales MIS",
    "Contact & Repos"
  ];

  let current = 0;

  // Build pagination dots
  titles.forEach((t, idx) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (idx === 0 ? " active" : "");
    dot.type = "button";
    dot.title = t;
    dot.addEventListener("click", () => goTo(idx));
    dotBar.appendChild(dot);
  });

  function goTo(target) {
    if (target < 0 || target >= spreads.length || target === current) return;
    const forward = target > current;

    spreads[current].classList.remove("active", "flip-forward", "flip-backward");
    current = target;
    const nextSpread = spreads[current];
    nextSpread.classList.add("active", forward ? "flip-forward" : "flip-backward");

    tabs.forEach((t, i) => t.classList.toggle("active", i === current));
    Array.from(dotBar.children).forEach((d, i) => d.classList.toggle("active", i === current));

    pageLabel.textContent = `Spread 0${current + 1} of 0${spreads.length} — ${titles[current]}`;

    // Always show clear Previous and Next buttons; disable only at book boundaries
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === spreads.length - 1;
    prevBtn.textContent = current === 0 ? "← Start" : `← Previous (${titles[current - 1].split(":")[0]})`;
    nextBtn.textContent = current === spreads.length - 1 ? "End →" : `Next →`;
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  if (openDossierBtn) openDossierBtn.addEventListener("click", () => goTo(1));

  tabs.forEach((t) => t.addEventListener("click", () => goTo(Number(t.dataset.page))));
  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => goTo(Number(btn.dataset.jump)));
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (lb.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "ArrowRight") goTo(current + 1);
    if (e.key === "ArrowLeft") goTo(current - 1);
  });

  // Gallery thumbnail switching
  document.querySelectorAll(".thumb-row").forEach((row) => {
    const type = row.dataset.gallery;
    const imgEl = document.getElementById(type === "ecom" ? "ecomMainImg" : "misMainImg");
    const capEl = document.getElementById(type === "ecom" ? "ecomCaption" : "misCaption");
    const buttons = Array.from(row.querySelectorAll(".thumb-btn"));
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        imgEl.src = btn.dataset.src;
        capEl.textContent = btn.dataset.cap;
      });
    });
  });

  // Lightbox zoom
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      const cap = img.parentElement.querySelector("figcaption");
      lightboxCap.textContent = cap ? cap.textContent : img.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Copy Email helper
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("vishnuvarthansenthilkumar@gmail.com");
        copyBtn.textContent = "Copied!";
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1600);
      } catch {
        copyBtn.textContent = "vishnuvarthansenthilkumar@gmail.com";
      }
    });
  }

  // Initialize state
  prevBtn.disabled = true;
  prevBtn.textContent = "← Start";
})();
