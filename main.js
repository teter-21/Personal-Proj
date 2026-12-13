"use strict";

// All preview links are explicit, trusted project destinations.
const projects = Object.freeze({
  recipe: {
    title: "Recipe Finder",
    kind: "REACT / RECIPE SEARCH",
    description:
      "A recipe discovery interface I built using React. The project explores food ingredients and cooking methods. My inspiration came from my love for cooking and trying new recipes.",
    tags: ["React", "JavaScript"],
    link: "https://recipe-finder.lester-lerios-19.workers.dev/",
  },
  globo: {
    title: "Globo News",
    kind: "REACT / NEWS",
    description:
      "A React-based news interface for exploring stories and headlines. I built it to practice creating dynamic news feeds and took design inspiration from Rappler.",
    tags: ["React", "JavaScript"],
    link: "https://globo-news.vercel.app/",
  },
  bussin: {
    title: "Bussin",
    kind: "JAVASCRIPT / WEB PROJECT",
    description:
      "A web project built with HTML, CSS and JavaScript. I used this project to experiment with a video-background homepage.",
    tags: ["HTML", "CSS", "JavaScript", "jQuery"],
    link: "https://landing-page-weld-eight-41.vercel.app/",
  },
  weather: {
    title: "Weather App",
    kind: "JAVASCRIPT / API",
    description:
      "A weather application focused on fetching remote data with JavaScript and translating it into a useful interface.",
    tags: ["HTML", "CSS", "JavaScript", "Fetch API"],
    link: "https://weather-page-d5n9.onrender.com/",
  },
  bugtong: {
    title: "Bugtong Game",
    kind: "REACT / INTERACTIVE GAME",
    description:
      "An interactive Filipino riddle game built with React and JSON. I wanted to turn a childhood game I played with friends into a digital experience.",
    tags: ["React", "JavaScript", "JSON"],
    link: "https://bugtong-reactjs.onrender.com",
  },
  tasktervity: {
    title: "Tasktervity",
    kind: "REACT / PROJECT MANAGEMENT",
    description:
      "A responsive ReactJS project and task management web application featuring a Kanban workflow, team collaboration views, activity tracking, and customizable user profiles.",
    tags: ["React", "JavaScript", "CSS", "Render"],
    link: "https://project-management-sysv1.onrender.com/",
  },
  kwartokanto: {
    title: "KwartoKanto",
    kind: "HTML-CSS-JavaScript / Web Project",
    description:
      "This project showcases a responsive web interface built with HTML, CSS, and JavaScript, designed to provide users with an intuitive experience for discovering and booking rooms.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://kwartokanto.lester-lerios-19.workers.dev/",
  },
  verdeave: {
    title: "VerdeAve",
    kind: "REACT / FRONT-END ECOMMERCE",
    description:
      "A responsive ReactJS e-commerce interface built with React, JavaScript, and CSS, designed to provide users with an intuitive experience for exploring and purchasing eco-friendly products.",
    tags: ["React", "JavaScript", "CSS", "Vercel"],
    link: "https://verdeave.vercel.app/",
  },
});

// Theme preference applies before first paint via the bootstrap in index.html.
const themeToggle = document.querySelector("#theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
const getStoredTheme = () => {
  try {
    return localStorage.getItem("ll-portfolio-theme");
  } catch {
    return null;
  }
};
function applyTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme;
  themeToggle?.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle?.setAttribute(
    "aria-label",
    `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
  );
  themeToggle?.setAttribute(
    "title",
    `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
  );
  if (themeColor) themeColor.content = theme === "dark" ? "#101915" : "#f5f4ef";
  if (persist) {
    try {
      localStorage.setItem("ll-portfolio-theme", theme);
    } catch {
      /* Browser storage can be unavailable. */
    }
  }
}
applyTheme(
  document.documentElement.dataset.theme ||
    (colorSchemeQuery.matches ? "dark" : "light"),
);
themeToggle?.addEventListener("click", () => {
  applyTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
    true,
  );
});
colorSchemeQuery.addEventListener?.("change", (event) => {
  if (!getStoredTheme()) applyTheme(event.matches ? "dark" : "light");
});

// Keep mobile navigation state and the desktop layout independent.
const menuButton = document.querySelector("#menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const closeMenu = () => {
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open menu");
  if (mobileNav) mobileNav.hidden = true;
};
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobileNav.hidden = !open;
});
mobileNav
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 680) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("#menu-toggle, #mobile-nav")) closeMenu();
});

// Highlight the section nearest the reading position.
const navLinks = [
  ...document.querySelectorAll(
    '.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]',
  ),
];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-current", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    },
    { rootMargin: "-26% 0px -59% 0px" },
  );
  document
    .querySelectorAll("main section[id]")
    .forEach((section) => sectionObserver.observe(section));
}

// Motion enhances the page only if the visitor has not requested reduced motion.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealTargets = document.querySelectorAll("[data-reveal]");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
  );
  revealTargets.forEach((element) => revealObserver.observe(element));
  document.documentElement.classList.add("can-reveal");
}

// Keep the existing category filters, including keyboard-friendly button states.
const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll("[data-category]")];
const emptyState = document.querySelector("#empty-state");
function setFilter(category) {
  filters.forEach((button) => {
    const active = button.dataset.filter === category;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  let visible = 0;
  cards.forEach((card) => {
    card.hidden = category !== "all" && card.dataset.category !== category;
    if (!card.hidden) visible++;
  });
  if (emptyState) emptyState.hidden = visible > 0;
}
filters.forEach((button) =>
  button.addEventListener("click", () => setFilter(button.dataset.filter)),
);
document
  .querySelector("#reset-filter")
  ?.addEventListener("click", () => setFilter("all"));

// A native dialog supplies focus containment, Escape handling and backdrop semantics.
const dialog = document.querySelector("#project-dialog");
const dialogFrame = document.querySelector("#dialog-frame");
const dialogLoading = document.querySelector("#dialog-loading");
const dialogLink = document.querySelector("#dialog-link");
const closeDialogButton = document.querySelector("#dialog-close");
let lastTrigger = null;
let previewTimer = null;
function openPreview(project, trigger) {
  if (!dialog || !project || typeof dialog.showModal !== "function") return;
  lastTrigger = trigger;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-kind").textContent = project.kind;
  document.querySelector("#dialog-description").textContent =
    project.description;
  dialogLink.href = project.link;
  document.querySelector("#dialog-fallback-link").href = project.link;
  dialogLink.setAttribute("aria-label", `Open ${project.title} in a new tab`);
  dialogFrame.title = `${project.title} interactive live preview`;
  dialogLoading.hidden = false;
  dialogLoading.textContent = "Loading live preview…";
  document.querySelector("#dialog-tags").replaceChildren(
    ...project.tags.map((tag) => {
      const element = document.createElement("span");
      element.textContent = tag;
      return element;
    }),
  );
  dialogFrame.onload = () => {
    dialogLoading.hidden = true;
  };
  dialogFrame.onerror = () => {
    dialogLoading.textContent =
      "Preview unavailable. Open the full site in a new tab.";
  };
  dialog.showModal();
  document.body.classList.add("dialog-open");
  closeDialogButton?.focus();
  dialogFrame.src = project.link;
  clearTimeout(previewTimer);
  previewTimer = window.setTimeout(() => {
    if (!dialogLoading.hidden)
      dialogLoading.textContent =
        "This preview is taking longer than expected. Try opening the full site.";
  }, 8500);
}
document.querySelectorAll("[data-project] .project-open").forEach((button) => {
  button.addEventListener("click", () =>
    openPreview(
      projects[button.closest("[data-project]")?.dataset.project],
      button,
    ),
  );
});
closeDialogButton?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  clearTimeout(previewTimer);
  dialogFrame.removeAttribute("src");
  dialogFrame.onload = null;
  dialogFrame.onerror = null;
  lastTrigger?.focus();
});

// Copying the email also works when a device has no configured mail client.
const copyButton = document.querySelector("#copy-email");
const copyFeedback = document.querySelector("#copy-feedback");
const email = "lester.lerios.19@gmail.com";
let feedbackTimer;
async function copyEmail() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const field = document.createElement("textarea");
      field.value = email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy failed");
    }
    copyFeedback.textContent = "Copied to clipboard";
    copyButton.classList.add("is-copied");
  } catch {
    copyFeedback.textContent =
      "Copy unavailable. Select the address above instead.";
  }
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    copyFeedback.textContent = "";
    copyButton.classList.remove("is-copied");
  }, 3200);
}
copyButton?.addEventListener("click", copyEmail);

// Missing optional images show their fallback message without breaking the layout.
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  const parent = img.parentElement;
  if (!parent) return;
  const fail = () => {
    parent.classList.remove("image-loading");
    parent.classList.add("media-failed");
    parent.dataset.message = img.dataset.fallback;
  };
  img.addEventListener("error", fail, { once: true });
  if (img.complete) {
    if (!img.naturalWidth) fail();
  } else {
    parent.classList.add("image-loading");
    img.addEventListener(
      "load",
      () => parent.classList.remove("image-loading"),
      { once: true },
    );
  }
});
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
