/* =========================================================
   ARASH RAMZANI — PORTFOLIO INTERACTIONS
   ========================================================= */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/* -------------------------
   Loader
------------------------- */
const loader = $("#loader");
const loaderBar = $("#loader-bar");
const loaderPercent = $("#loader-percent");

let loaderValue = 0;
const loaderTimer = setInterval(() => {
  loaderValue += Math.floor(Math.random() * 12) + 6;
  if (loaderValue >= 100) {
    loaderValue = 100;
    clearInterval(loaderTimer);

    setTimeout(() => {
      loader?.classList.add("hidden");
      document.body.classList.add("loaded");
    }, 260);
  }

  if (loaderBar) loaderBar.style.width = `${loaderValue}%`;
  if (loaderPercent) loaderPercent.textContent = `${loaderValue}%`;
}, 70);

/* -------------------------
   Header on scroll
------------------------- */
const header = $("#site-header");

const updateHeader = () => {
  header?.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* -------------------------
   Mobile navigation
------------------------- */
const menuToggle = $("#menu-toggle");
const navLinks = $("#nav-links");

menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  document.body.classList.toggle("nav-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

$$(".nav__link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("open");
    document.body.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

/* -------------------------
   Active navigation section
------------------------- */
const sections = $$("main section[id]");
const navAnchors = $$(".nav__link");

const navSectionMap = {
  home: "home",
  about: "about",
  journey: "journey",
  skills: "skills",
  projects: "projects",
  certificates: "certificates",
  exploring: "certificates",
  interests: "certificates",
  goal: "certificates",
  contact: "contact"
};

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const activeId = navSectionMap[entry.target.id] || entry.target.id;
    navAnchors.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  });
}, {
  rootMargin: "-42% 0px -48% 0px",
  threshold: 0
});

sections.forEach(section => navObserver.observe(section));

/* -------------------------
   Theme toggle
------------------------- */
const themeToggle = $("#theme-toggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}

const syncThemeIcon = () => {
  const light = root.dataset.theme === "light";
  if (themeToggle) {
    themeToggle.innerHTML = light
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  }
};

syncThemeIcon();

themeToggle?.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
  syncThemeIcon();
});

/* -------------------------
   Reveal on scroll
------------------------- */
$$(".reveal").forEach(el => {
  const delay = Number(el.dataset.delay || 0);
  el.style.setProperty("--delay", `${delay}ms`);
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$(".reveal").forEach(el => revealObserver.observe(el));

/* -------------------------
   Interactive skill panel
------------------------- */
const skills = {
  html: {
    title: "HTML",
    category: "Web Structure",
    level: "Excellent",
    bars: 5,
    description:
      "I use HTML to build clean, semantic and organized page structures that are easy to style, maintain and make responsive.",
    tags: ["Semantic HTML", "Forms", "Responsive Structure"]
  },
  css: {
    title: "CSS",
    category: "Visual Design",
    level: "Good",
    bars: 4,
    description:
      "I use CSS for layout, responsive design, animations, modern visual effects and creating polished interfaces across different screen sizes.",
    tags: ["Flexbox", "Grid", "Responsive Design", "Animations"]
  },
  javascript: {
    title: "JavaScript",
    category: "Interaction & Logic",
    level: "Intermediate",
    bars: 3,
    description:
      "I use JavaScript to add interactivity, handle user events, update interface states and create small browser-based applications.",
    tags: ["DOM", "Events", "Functions", "UI Logic"]
  },
  python: {
    title: "Python",
    category: "Programming",
    level: "Excellent",
    bars: 5,
    description:
      "Python is one of the languages I know best. I use it for programming exercises, logic, small applications and exploring ideas beyond the browser.",
    tags: ["Programming Logic", "Functions", "Data Structures", "Mini Projects"]
  },
  cpp: {
    title: "C++",
    category: "Programming Foundations",
    level: "Good",
    bars: 4,
    description:
      "I use C++ to strengthen core programming concepts and understand structured programming, memory, classes and problem solving.",
    tags: ["OOP Basics", "Arrays", "Pointers", "Problem Solving"]
  }
};

const skillTitle = $("#skill-title");
const skillCategory = $("#skill-category");
const skillLevel = $("#skill-level");
const skillDescription = $("#skill-description");
const skillBars = $("#skill-bars");
const skillTags = $("#skill-tags");

function renderSkill(key) {
  const skill = skills[key];
  if (!skill) return;

  skillTitle.textContent = skill.title;
  skillCategory.textContent = skill.category;
  skillLevel.textContent = skill.level;
  skillDescription.textContent = skill.description;

  skillBars.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="${i < skill.bars ? "on" : ""}"></span>`
  ).join("");

  skillTags.innerHTML = skill.tags.map(tag => `<span>${tag}</span>`).join("");

  $$(".skill-row").forEach(row => {
    row.classList.toggle("active", row.dataset.skill === key);
  });
}

$$(".skill-row").forEach(row => {
  ["mouseenter", "focus", "click"].forEach(evt => {
    row.addEventListener(evt, () => renderSkill(row.dataset.skill));
  });
});

/* -------------------------
   Certificate modal
------------------------- */
const certificateModal = $("#certificate-modal");
const modalTitle = $("#modal-title");
const modalPreview = $("#modal-preview");

const certificateData = {
  icdl1: { title: "ICDL – Grade 1", file: "" },
  icdl2: { title: "ICDL – Grade 2", file: "" },
  python: { title: "Python Programming", file: "" },
  "web-design": { title: "Basic Web Page Design", file: "" },
  javascript: { title: "JavaScript Programming", file: "" }
};

function openCertificate(key) {
  const data = certificateData[key];
  if (!data) return;

  modalTitle.textContent = data.title;

  if (data.file) {
    modalPreview.innerHTML = `<img src="${data.file}" alt="${data.title}" style="max-height:70vh;border-radius:1rem;">`;
  } else {
    modalPreview.innerHTML = `
      <i class="fa-solid fa-certificate"></i>
      <p>
        Certificate image has not been added yet.<br>
        Put the image in <code>assets/certificates/</code> and update
        <code>certificateData</code> in <code>js/script.js</code>.
      </p>
    `;
  }

  certificateModal.classList.add("open");
  certificateModal.setAttribute("aria-hidden", "false");
}

function closeCertificate() {
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");
}

$$("[data-certificate]").forEach(card => {
  $(".certificate-btn", card)?.addEventListener("click", () => {
    openCertificate(card.dataset.certificate);
  });
});

$$("[data-close-modal]").forEach(el => {
  el.addEventListener("click", closeCertificate);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCertificate();
});

/* -------------------------
   Demo contact form
------------------------- */
const contactForm = $("#contact-form");
const formNote = $("#form-note");

contactForm?.addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#name")?.value.trim();
  const email = $("#email")?.value.trim();
  const message = $("#message")?.value.trim();

  if (!name || !email || !message) {
    formNote.textContent = "Please complete all fields.";
    return;
  }

  formNote.textContent =
    "Message validated successfully. For direct contact, please use one of the contact links.";
});

/* -------------------------
   Cursor glow
------------------------- */
const cursorGlow = $("#cursor-glow");
const canHover = window.matchMedia("(hover: hover)").matches;

if (cursorGlow && canHover) {
  document.addEventListener("mousemove", event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = "1";
  });

  document.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });
}

/* -------------------------
   Magnetic buttons
------------------------- */
if (canHover) {
  $$(".magnetic").forEach(button => {
    button.addEventListener("mousemove", event => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px) translateY(-3px)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });
}

