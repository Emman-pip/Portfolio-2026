/* ==========================================================================
   Emmanuel P. Parreno — Portfolio interactions
   Plain JavaScript, no dependencies. Everything degrades gracefully.
   ========================================================================== */
(() => {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ----------------------------- Footer year ---------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ----------------------------- Local clock ---------------------------- */
  const timeEl = document.getElementById("local-time");

  const updateClock = () => {
    if (!timeEl) return;
    const now = new Date();
    let time;
    try {
      time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
    } catch {
      time = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
    }
    timeEl.textContent = `${time} PHT`;
    timeEl.setAttribute("datetime", now.toISOString());
  };

  updateClock();
  window.setInterval(updateClock, 30_000);

  /* ------------------------------ Mobile nav ---------------------------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  const closeNav = ({ restoreFocus = false } = {}) => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    if (restoreFocus) toggle.focus();
  };

  const openNav = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "true");
    nav.classList.add("is-open");
    document.body.classList.add("nav-open");
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav({ restoreFocus: true });
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeNav();
    });

    window.matchMedia("(min-width: 961px)").addEventListener("change", (event) => {
      if (event.matches) closeNav();
    });
  }

  /* ---------------------------- Back to top ----------------------------- */
  const backToTop = document.querySelector(".back-to-top");

  if (backToTop) {
    const syncBackToTop = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 600);
    };

    syncBackToTop();
    window.addEventListener("scroll", syncBackToTop, { passive: true });

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      const brand = document.querySelector(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* -------------------------- Active nav link --------------------------- */
  const navLinks = [...document.querySelectorAll("#primary-nav a[href^='#']")];
  const sections = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const visible = new Map();

    const setActive = () => {
      let best = null;
      for (const [id, ratio] of visible) {
        if (!best || ratio > best.ratio) best = { id, ratio };
      }
      for (const { link, target } of sections) {
        const active = best && target.id === best.id;
        link.classList.toggle("is-active", Boolean(active));
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        setActive();
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach(({ target }) => sectionObserver.observe(target));
  }

  /* ----------------------------- Scroll reveal -------------------------- */
  const revealEls = [...document.querySelectorAll(".reveal")];

  // Group children of .stagger so they cascade instead of all appearing at once.
  document.querySelectorAll(".stagger").forEach((group) => {
    [...group.children].forEach((child, index) => {
      child.style.setProperty("--stagger", String(index));
    });
  });

  if (
    revealEls.length === 0 ||
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    root.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number(entry.target.style.getPropertyValue("--stagger")) || 0;
          entry.target.style.transitionDelay = `${Math.min(index, 8) * 70}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------ Placeholder links --------------------------- */
  // Placeholder spans are inert; keep them from looking interactive.
  document.querySelectorAll(".is-placeholder[role='link']").forEach((el) => {
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") event.preventDefault();
    });
  });
})();
