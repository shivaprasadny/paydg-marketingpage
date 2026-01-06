(() => {
  // Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  menuBtn?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  // Close menu when clicking a link on mobile
  nav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      if (nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Tabs (How to use)
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

  function activateTab(key) {
    tabButtons.forEach((b) => {
      const isActive = b.dataset.tab === key;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    tabPanels.forEach((p) => {
      const shouldShow = p.id === `tab-${key}`;
      p.classList.toggle("active", shouldShow);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  // FAQ search
  const faqSearch = document.getElementById("faqSearch");
  const faqList = document.getElementById("faqList");
  const allDetails = faqList ? Array.from(faqList.querySelectorAll("details")) : [];

  faqSearch?.addEventListener("input", () => {
    const q = faqSearch.value.trim().toLowerCase();
    allDetails.forEach((d) => {
      const text = d.textContent.toLowerCase();
      d.style.display = text.includes(q) ? "" : "none";
    });
  });

  // Expand/Collapse
  const expandBtn = document.getElementById("expandAllBtn");
  const collapseBtn = document.getElementById("collapseAllBtn");

  expandBtn?.addEventListener("click", () => allDetails.forEach((d) => (d.open = true)));
  collapseBtn?.addEventListener("click", () => allDetails.forEach((d) => (d.open = false)));

  // Footer year
  const c = document.getElementById("copyright");
  const year = new Date().getFullYear();
  if (c) c.textContent = `© ${year} Shiva Prasad`;

  // Optional: highlight active section in nav (desktop)
  const sections = ["features", "how-it-works", "how-to-use", "pricing", "faq"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navLinks = Array.from(nav?.querySelectorAll("a") || []);
  const map = new Map(navLinks.map((a) => [a.getAttribute("href"), a]));

  const obs = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((a) => a.classList.remove("active"));
      const href = `#${visible.target.id}`;
      const active = map.get(href);
      if (active) active.classList.add("active");
    },
    { root: null, threshold: [0.2, 0.4, 0.6] }
  );

  sections.forEach((s) => obs.observe(s));
})();
