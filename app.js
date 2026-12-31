const services = [
  {
    icon: "🎬",
    title: "Long-form YouTube",
    text: "Clean pacing, scene flow, subtitles, and polished delivery for longer video formats."
  },
  {
    icon: "⚡",
    title: "Reels, Shorts & TikTok",
    text: "Fast hooks, sharp cuts, captions, and social-first rhythm for short-form content."
  },
  {
    icon: "🎙️",
    title: "Documentary Editing",
    text: "Story-first editing for interviews, explainers, event stories, and documentary content."
  },
  {
    icon: "🚀",
    title: "Promotional Videos",
    text: "Brand announcements, launches, sponsor reveals, and campaign videos with impact."
  },
  {
    icon: "📚",
    title: "Educational Videos",
    text: "Clear, structured edits for lectures, tutorials, explainers, and learning content."
  },
  {
    icon: "🎞️",
    title: "Cinematic Edits",
    text: "Transitions, color correction, music timing, and cinematic mood building."
  },
  {
    icon: "🎧",
    title: "Audio Cleanup",
    text: "Cleaner sound, smoother voice delivery, improved balance, and noise handling."
  },
  {
    icon: "💬",
    title: "Subtitles & Captions",
    text: "Readable captions and subtitles optimized for mobile and social platforms."
  }
];

const projects = [
  { no: 1, title: "NSUCEC Fall 2026 Recruitment Promo", category: "NSUCEC", url: "https://www.facebook.com/reel/2151604185734786" },
  { no: 2, title: "NSUCEC Overview", category: "NSUCEC", url: "https://drive.google.com/drive/folders/1rXjzQ4VfIRTvufnHa6huWPKzxMkHClKG" },
  { no: 3, title: "NSUCEC Summer 2025 Recruitment Reel", category: "NSUCEC", url: "https://www.facebook.com/share/r/18aGdKaNKY/?mibextid=wwXIfr" },
  { no: 4, title: "Gamewave 2.0 Reel 1", category: "Gamewave", url: "https://www.facebook.com/share/r/1BH9puGudn/?mibextid=wwXIfr" },
  { no: 5, title: "Gamewave 2.0 Reel 2", category: "Gamewave", url: "https://www.facebook.com/share/r/1G8fUdpFv2/?mibextid=wwXIfr" },
  { no: 6, title: "NSUCEC Fall 2025 Recruitment Promo (Editor)", category: "NSUCEC", url: "https://www.facebook.com/share/v/1E2HFCCd3p/?mibextid=wwXIfr" },
  { no: 7, title: "NSUCEC Fall 2025 Recruitment Day 2 Recap", category: "NSUCEC", url: "https://www.facebook.com/share/v/1BfE92SNnP/?mibextid=wwXIfr" },
  { no: 8, title: "NSUCEC Spring 2026 Orientation Recap (Editor)", category: "NSUCEC", url: "https://www.facebook.com/share/v/1CfySAx6E1/?mibextid=wwXIfr" },
  { no: 9, title: "NSUCEC GBM for Cybernauts 2026", category: "NSUCEC", url: "https://www.facebook.com/share/r/18romdooJM/" },
  { no: 10, title: "NSUCEC Tenure Recap FY 2025-2026", category: "NSUCEC", url: "https://www.facebook.com/share/v/19JWyQKJuq/" },
  { no: 11, title: "NSUCEC GitHub DevDays Promo", category: "NSUCEC", url: "https://www.facebook.com/reel/1421890282805024" },
  { no: 12, title: "Cybernauts 2026 Title Sponsor Reveal", category: "Cybernauts", url: "https://www.facebook.com/share/v/1R6Mgyf8Ch/?mibextid=wwXIfr" },
  { no: 13, title: "Cybernauts 2026 Title Sponsor Reveal BTS (Editor)", category: "Cybernauts", url: "https://www.facebook.com/share/r/18UCSYwhYU/?mibextid=wwXIfr" },
  { no: 14, title: "Cybernauts 2026 eSports Promo", category: "Cybernauts", url: "https://www.facebook.com/share/v/14iKu2qFTqy/" },
  { no: 15, title: "Cybernauts 2026 IUT Roadshow", category: "Cybernauts", url: "https://www.facebook.com/share/r/1ZhiqLarCN/" },
  { no: 16, title: "Cybernauts 2026 Danglers", category: "Cybernauts", url: "https://www.facebook.com/share/r/1DuyPnY4p2/" },
  { no: 17, title: "Cybernauts 2026 Talking Head Promo (Camera Operator)", category: "Cybernauts", url: "https://www.facebook.com/share/v/1EfMrmBhGN/" },
  { no: 18, title: "Cybernauts 2026 IIUC (Editor)", category: "Cybernauts", url: "https://www.facebook.com/share/r/1E88fLNrKQ/" },
  { no: 19, title: "Cybernauts 2026 IUPC Lab Setup Reel", category: "Cybernauts", url: "https://www.facebook.com/share/r/1HWcdAFr5n/" },
  { no: 20, title: "Cybernauts 2026 CTF and IUPC", category: "Cybernauts", url: "https://www.facebook.com/share/v/1BJBoZdksV/" },
  { no: 21, title: "Cybernauts 2026 FC26!", category: "Cybernauts", url: "https://www.facebook.com/share/v/1D5v9ieCEL/" },
  { no: 22, title: "Cybernauts 2026 Datathon", category: "Cybernauts", url: "https://www.facebook.com/share/v/18ugynTRgR/" },
  { no: 23, title: "Cybernauts 2026 Robotics ft. Mini Robo Soccer, Robo Sumo, LFR", category: "Cybernauts", url: "https://www.facebook.com/share/v/1GnHhPaHsR/" },
  { no: 24, title: "Message from Prof. Abul Lais M. S. Haque (ALHq)", category: "Interviews", url: "https://www.facebook.com/share/v/1KA1hQAqQM/" },
  { no: 25, title: "Message from Dr. Shazzad Hosain", category: "Interviews", url: "https://www.facebook.com/share/v/14kDKsPTZ8v/" },
  { no: 26, title: "Message from Dr. Mohammad Abdul Matin (Editor)", category: "Interviews", url: "https://www.facebook.com/share/v/18aar1RKkf/" },
  { no: 27, title: "Message from Prof. Nasar U. Ahmed", category: "Interviews", url: "https://www.facebook.com/share/v/18vfPtgVkJ/" },
  { no: 28, title: "Mantis shares his thoughts on Cybernauts", category: "Interviews", url: "https://www.facebook.com/reel/1574813877531121/" },
  { no: 29, title: "Interview with Nafis Rafsan", category: "Interviews", url: "https://www.facebook.com/share/v/1HF91KLa81/" },
  { no: 30, title: "Interview with Akib Uddin Ahmed", category: "Interviews", url: "https://www.facebook.com/share/v/19Erh4A8J5/" },
  { no: 31, title: "Interview with Anata Choudhury", category: "Interviews", url: "https://www.facebook.com/share/v/18ReqRNjCt/" },
  { no: 32, title: "AI For Executives Course Teaser", category: "NSUTTO", url: "https://www.facebook.com/share/v/1C1E9uJqKs/" },
  { no: 33, title: "AI For Executives Course Promo", category: "NSUTTO", url: "https://www.facebook.com/reel/1027990706761824" },
  { no: 34, title: "Garagepotti by AR (Bondhi Patshala) – Recap Video", category: "Other", url: "https://drive.google.com/drive/folders/1p26FBTe2ngH7egsG0RgpiXJd2sMpkQvi" },
  { no: 35, title: "SOC101 – Male Abuse", category: "Other", url: "https://drive.google.com/drive/folders/1gL9GJEPf_xExkfS7XwFfEaVp0m-DdkZ7?usp=sharing" },
  { no: 36, title: "Bashundhara Brand Announcement Video", category: "Brewed Harmony", url: "https://www.facebook.com/share/v/1GQo5mpChG/?mibextid=wwXIfr" },
  { no: 37, title: "Bashundhara Brand Announcement Reel", category: "Brewed Harmony", url: "https://www.facebook.com/share/r/18VzcaadwU/?mibextid=wwXIfr" },
  { no: 38, title: "Brewed Harmony Promotional Video", category: "Brewed Harmony", url: "https://www.facebook.com/share/v/1UiSXh4F4c/?mibextid=wwXIfr" },
  { no: 39, title: "Eid Ul Fitr 2026 Promotional Video", category: "Brewed Harmony", url: "https://www.facebook.com/share/v/1FR9FpjBBX/?mibextid=wwXIfr" },
  { no: 40, title: "Project 1", category: "Samim’s Tutorial", url: "https://www.facebook.com/reel/1136700168817668" },
  { no: 41, title: "Project 2", category: "Samim’s Tutorial", url: "https://www.facebook.com/reel/853032397832511" },
  { no: 42, title: "Project 3", category: "Samim’s Tutorial", url: "https://www.facebook.com/reel/2310530093033606" },
  { no: 43, title: "Project 4", category: "Samim’s Tutorial", url: "https://www.facebook.com/reel/2759130867909884" },
  { no: 44, title: "The 5 Senses Can Guide or Destroy You | Imam Al-Razi", category: "Maani", url: "https://www.instagram.com/reel/DX9p-1NSHue/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 45, title: "What the Bee Teaches Us About Guidance", category: "Maani", url: "https://www.instagram.com/reel/DYCoTaQSBsz/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 46, title: "Light Upon Light — The Deep Meaning of Surah An-Nur 24:35", category: "Maani", url: "https://www.instagram.com/reel/DYXY2AzSnCC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 47, title: "The Quran Is More Than Medicine For Problems", category: "Maani", url: "https://www.instagram.com/reel/DYm1NjayY0T/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 48, title: "Why Did Allah Call It “A Great Sacrifice”? | The Deeper Meaning of Eid al-Adha", category: "Maani", url: "https://www.instagram.com/reel/DYr4fgiylfI/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 49, title: "Why Ibrahim’s (AS) Test Was Far More Painful Than We Realize | Surah As-Saffat 37:102", category: "Maani", url: "https://www.instagram.com/reel/DYw-A0CyxzK/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 50, title: "The Real Barrier to Qur’anic Reflection Isn’t Knowledge — It’s Friction", category: "Maani", url: "https://www.instagram.com/reel/DZDSh4gyS4r/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 51, title: "Maani Reel 8", category: "Maani", url: "https://www.instagram.com/reel/DZN1ojzyXt5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 52, title: "Allah Challenges You to Find a Flaw in the Universe", category: "Maani", url: "https://www.instagram.com/reel/DZT9Sf0SDQf/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 53, title: "Why Allah Delays Victory | A Powerful Lesson from Surah Ar-Rum", category: "Maani", url: "https://www.instagram.com/reel/DZex2NQSMmh/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 54, title: "Why Does Allah Mention Two Seas? | Surah Faatir 35:12", category: "Maani", url: "https://www.instagram.com/reel/DZ6lzBEGZy6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 55, title: "Why Did Allah Send Down The Balance? | Surah Al-Hadid Reflection", category: "Maani", url: "https://www.instagram.com/reel/DZ_38zfSezV/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 56, title: "If the Quran Could Break a Mountain… What About Your Heart?", category: "Maani", url: "https://www.instagram.com/reel/DaFUgpFSak-/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 57, title: "Why the Quran Calls the Spider’s House the Weakest of All Houses", category: "Maani", url: "https://www.instagram.com/reel/DaMkQRJyvMJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
  { no: 58, title: "Most of Us Notice What We Don’t Have, but Forget What We’ve Been Given", category: "Maani", url: "https://www.instagram.com/maani.tech.official/reel/DaeyVasShfe/" },
  { no: 59, title: "One Question from the Qur’an Can Reveal What Your Heart Truly Lives For", category: "Maani", url: "https://www.instagram.com/maani.tech.official/reel/DakDOErShAS/" },
  { no: 60, title: "What Does Tadabbur Really Mean?", category: "Maani", url: "https://www.instagram.com/maani.tech.official/reel/DawmqNRSfVy/" },
  { no: 61, title: "Unlock the Qur’an’s Linguistic Miracles", category: "Maani", url: "https://www.instagram.com/maani.tech.official/reel/DbDmWGrIFn4/" },
  { no: 62, title: "Graffiti – Bangladesh 2.0", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/DBEX4BxPT6B/" },
  { no: 63, title: "Meme about Hoodie", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/DCkA-AXTKHa/" },
  { no: 64, title: "Meme about NSU", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/DCqjjUNtmGC/" },
  { no: 65, title: "Meme about BD Roads", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/DQuHKC_DziE/" },
  { no: 66, title: "A Random Friday at Bissho Shahitto Kendro", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/DUJRbASEi7m/" },
  { no: 67, title: "Cringe Rain Reel", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/DWhbXSxk9z6/" },
  { no: 68, title: "KHAR 8", category: "Personal", url: "https://www.instagram.com/reel/DXmkdrGj1Jj/?igsh=ajR1enVra2E4ODRj" },
  { no: 69, title: "NSU NTR Building Direction", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/DZSpvIEPLxW/" },
  { no: 70, title: "CODMW Nostalgic", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/Da3G7kTvpj7/" },
  { no: 71, title: "Self Nostalgia", category: "Personal", url: "https://www.instagram.com/brwnlilmonke/reel/Da6E_kPTHpu/" },
  { no: 72, title: "Meme about NSU IT", category: "Personal", url: "https://www.instagram.com/reel/DdR3f6KTBnJ/" }
];

const serviceGrid = document.querySelector("#serviceGrid");
const projectGrid = document.querySelector("#projectGrid");
const projectPagination = document.querySelector("#projectPagination");
const filterButtons = document.querySelectorAll(".filter-btn");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const progress = document.querySelector(".scroll-progress");
const cursorGlow = document.querySelector(".cursor-glow");

const PROJECTS_PER_PAGE = 12;
let currentFilter = "All";
let currentPage = 1;

document.querySelector("#year").textContent = new Date().getFullYear();

function renderServices() {
  serviceGrid.innerHTML = services.map(service => `
    <article class="service-card glass-card tilt-card">
      <div class="service-icon">${service.icon}</div>
      <h3>${service.title}</h3>
      <p>${service.text}</p>
    </article>
  `).join("");
}

function renderProjects(filter = currentFilter, page = 1) {
  currentFilter = filter;
  currentPage = page;

  const visibleProjects = filter === "All"
    ? projects
    : projects.filter(project => project.category === filter);

  const totalPages = Math.max(1, Math.ceil(visibleProjects.length / PROJECTS_PER_PAGE));
  currentPage = Math.min(Math.max(1, currentPage), totalPages);

  const start = (currentPage - 1) * PROJECTS_PER_PAGE;
  const pageProjects = visibleProjects.slice(start, start + PROJECTS_PER_PAGE);

  projectGrid.innerHTML = pageProjects.map(project => `
    <article class="project-card glass-card tilt-card" data-category="${project.category}">
      <div class="project-top">
        <span class="project-no">${String(project.no).padStart(2, "0")}</span>
        <span class="project-chip">${project.category}</span>
      </div>
      <h3>${project.title}</h3>
      <a href="${project.url}" target="_blank" rel="noopener noreferrer">Watch Project</a>
    </article>
  `).join("");

  renderPagination(totalPages);
  activateTilt();
}

function renderPagination(totalPages) {
  if (!projectPagination) return;

  if (totalPages <= 1) {
    projectPagination.innerHTML = "";
    return;
  }

  const buttons = [];
  buttons.push(
    `<button type="button" class="page-btn page-nav" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""} aria-label="Previous page">‹</button>`
  );

  for (let i = 1; i <= totalPages; i += 1) {
    buttons.push(
      `<button type="button" class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`
    );
  }

  buttons.push(
    `<button type="button" class="page-btn page-nav" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""} aria-label="Next page">›</button>`
  );

  projectPagination.innerHTML = buttons.join("");

  projectPagination.querySelectorAll(".page-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetPage = Number(btn.dataset.page);
      renderProjects(currentFilter, targetPage);
      projectGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter, 1);
  });
});

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(scrollTop / docHeight) * 100}%`;
}

function updateActiveNav() {
  const sections = ["about", "services", "work", "contact", "connect"];
  const links = document.querySelectorAll(".site-nav a");
  let current = "";

  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && window.scrollY >= section.offsetTop - 180) current = id;
  });

  links.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

function countUp(entry) {
  const statNumbers = entry.target.querySelectorAll("[data-count]");
  statNumbers.forEach(item => {
    const target = Number(item.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 42));

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        item.textContent = `${target}+`;
        clearInterval(timer);
      } else {
        item.textContent = current;
      }
    }, 24);
  });
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("stats")) countUp(entry);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

function observeReveals() {
  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));
}

function activateTilt() {
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      const rotateX = ((0.5 - y / rect.height)) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

document.querySelectorAll(".copy-chip").forEach(chip => {
  chip.addEventListener("click", async () => {
    const value = chip.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      const original = chip.textContent;
      chip.textContent = "Copied ✓";
      setTimeout(() => chip.textContent = original, 1200);
    } catch {
      window.location.href = value.includes("@") ? `mailto:${value}` : `tel:${value}`;
    }
  });
});

window.addEventListener("mousemove", event => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

window.addEventListener("scroll", () => {
  updateProgress();
  updateActiveNav();
});

/* ---------- Floating photo stage ---------- */
/* Drop images into the /assets folder named photo1, photo2, photo3 ...
   (jpg, jpeg, png, or webp). Whatever is found automatically floats
   into the hero card, in order, once loaded. No file? No problem —
   the card shows a friendly hint instead of staying blank. */
const photoStage = document.querySelector("#photoStage");
const photoLoading = document.querySelector("#photoLoading");
const photoLoadingBar = document.querySelector("#photoLoadingBar");

const PHOTO_SLOTS = 8;
const PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

function tryLoadImage(basePath, extensions) {
  return new Promise(resolve => {
    let i = 0;
    function attempt() {
      if (i >= extensions.length) {
        resolve(null);
        return;
      }
      const ext = extensions[i];
      const img = new Image();
      img.onload = () => resolve(`assets/${basePath}.${ext}`);
      img.onerror = () => {
        i += 1;
        attempt();
      };
      img.src = `assets/${basePath}.${ext}`;
    }
    attempt();
  });
}

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function initFloatingPhotos() {
  if (!photoStage || !photoLoading) return;

  const candidates = Array.from({ length: PHOTO_SLOTS }, (_, i) => `photo${i + 1}`);
  let resolved = 0;

  const results = await Promise.all(
    candidates.map(name =>
      tryLoadImage(name, PHOTO_EXTENSIONS).then(src => {
        resolved += 1;
        if (photoLoadingBar) {
          photoLoadingBar.style.width = `${Math.round((resolved / candidates.length) * 100)}%`;
        }
        return src;
      })
    )
  );

  const photos = results.filter(Boolean);

  if (!photos.length) {
    photoLoading.classList.add("empty");
    const label = photoLoading.querySelector(".photo-loading-label");
    if (label) label.textContent = "Add photos to /assets to see them float here";
    return;
  }

  // Slight pan directions so the slow zoom drifts differently per photo
  // instead of every photo zooming dead-center in sync.
  const origins = ["30% 30%", "70% 30%", "50% 60%", "30% 70%", "70% 70%", "50% 40%", "40% 50%", "60% 50%"];

  // Shuffled every load: which photo is featured first, and in what order
  // the rotation visits the rest.
  const order = shuffleArray(photos.map((_, i) => i));

  const els = photos.map((src, index) => {
    const el = document.createElement("div");
    el.className = "floating-photo";
    // Fully random per photo on every load, so nothing drifts in sync.
    // Slow and cinematic, but still clearly visible as motion.
    el.style.setProperty("--dur", `${(9 + Math.random() * 6).toFixed(2)}s`);
    el.style.setProperty("--delay", `-${(Math.random() * 6).toFixed(2)}s`);
    el.style.setProperty("--origin", origins[index % origins.length]);
    el.style.setProperty("--i", index);
    el.innerHTML = `<div class="floating-photo-inner"><img src="${src}" alt="brwnlilmonke behind-the-scenes photo ${index + 1}" loading="lazy" draggable="false" /></div>`;
    photoStage.appendChild(el);
    return el;
  });

  // First frame: every photo starts invisible; next frame we mark the
  // featured one active so the opacity transition actually crossfades in
  // instead of snapping. Every photo always fills the full frame, so
  // there's never any empty space behind it.
  setTimeout(() => photoLoading.classList.add("done"), 260);

  requestAnimationFrame(() => {
    photoStage.classList.add("loaded");
    order.forEach((photoIndex, orderPos) => {
      if (orderPos === 0) {
        els[photoIndex].classList.add("is-active");
      } else {
        els[photoIndex].classList.add("is-back");
      }
    });
  });

  if (els.length > 1) {
    let cursor = 1 % order.length;
    setInterval(() => {
      const prevIndex = order[(cursor - 1 + order.length) % order.length];
      const nextIndex = order[cursor];

      els[prevIndex].classList.remove("is-active");
      els[prevIndex].classList.add("is-back");

      els[nextIndex].classList.remove("is-back");
      els[nextIndex].classList.add("is-active");

      cursor = (cursor + 1) % order.length;
    }, 5000);
  }
}

renderServices();
renderProjects();
observeReveals();
activateTilt();
updateProgress();
updateActiveNav();
initFloatingPhotos();
