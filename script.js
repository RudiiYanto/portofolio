'use strict';

// Native browser motion; each element keeps only its latest animation.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionByElement = new WeakMap();
const activeMotions = new Set();
const motionEase = 'cubic-bezier(0.22, 1, 0.36, 1)';
let revealObserver;
function playMotion(element, keyframes, options = {}) {
  if (!element || reducedMotion.matches || !element.animate) return null;
  motionByElement.get(element)?.cancel();
  const animation = element.animate(keyframes, { duration: 480, easing: motionEase, fill: 'backwards', ...options });
  motionByElement.set(element, animation);
  activeMotions.add(animation);
  const release = () => {
    activeMotions.delete(animation);
    if (motionByElement.get(element) === animation) motionByElement.delete(element);
  };
  animation.finished.then(release, release);
  return animation;
}

const projectData = [
  {
    "id": "giken",
    "title": "Giken Cloud",
    "category": "Email workspace",
    "image": "assets/project-thumbnails/email.svg",
    "description": "A Windows email and collaboration application that brings everyday communication into one desktop workspace.",
    "tags": [
      "C#",
      "JavaScript",
      "HTML / CSS",
      ".NET 8",
      "WinForms",
      "WebView2",
      "MailKit",
      "SQLite"
    ],
    "features": [
      "Email workflows and PST import for existing mail archives.",
      "Real-time chat alongside the desktop email experience.",
      "An IPC bridge connecting the web interface to native functionality.",
      "A self-healing auto-updater for deployment and maintenance."
    ],
    "purpose": "Helps employees manage email, access existing mail archives, and communicate with colleagues through a consistent desktop interface.",
    "workflow": [
      {
        "title": "Connect an email account",
        "description": "Configure the account and open the mailbox inside the desktop application."
      },
      {
        "title": "Read, organize, and respond",
        "description": "Browse folders, search conversations, compose messages, and reply to incoming email."
      },
      {
        "title": "Bring communication together",
        "description": "Import existing PST archives when needed and use integrated chat alongside email."
      },
      {
        "title": "Maintain the desktop experience",
        "description": "Local storage, native integrations, and an automatic update workflow support daily use."
      }
    ],
    "architecture": "C# and .NET 8 power the Windows Forms application. A WebView2 interface built with JavaScript, HTML, and CSS communicates with native services through an IPC bridge. MailKit handles email services, while SQLite supports local storage."
  },
  {
    "id": "hardware",
    "title": "Hardware Management",
    "category": "Hardware management",
    "image": "assets/project-thumbnails/hardware.svg",
    "description": "A web application for managing hardware inventory, equipment requests, maintenance, and IT asset reporting.",
    "tags": [
      "TypeScript",
      "JavaScript",
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "MySQL"
    ],
    "features": [
      "Hardware inventory organized by category and department.",
      "QR-code labels for identifying and tracking physical assets.",
      "Maintenance schedules and ribbon consumption tracking.",
      "Equipment requests, repair tracking, reports, and activity history."
    ],
    "purpose": "Provides a shared view of company equipment, its assignment, condition, repair status, and maintenance needs, helping IT teams maintain consistent records throughout the equipment lifecycle.",
    "workflow": [
      {
        "title": "Organize the inventory",
        "description": "Define equipment categories, custom asset fields, and departments."
      },
      {
        "title": "Register and assign assets",
        "description": "Add equipment records, record specifications and ownership, and generate QR labels for identification."
      },
      {
        "title": "Manage requests and maintenance",
        "description": "Review equipment requests, update repair information, and schedule or complete maintenance tasks."
      },
      {
        "title": "Review operations and reporting",
        "description": "Monitor the dashboard, activity history, ribbon consumption, and inventory reports."
      }
    ],
    "architecture": "TypeScript, JavaScript, React 19, and Tailwind CSS form the interface within Next.js 16. Server API routes handle application workflows and connect to MySQL for persistent inventory, request, and maintenance records."
  },
  {
    "id": "bluetti",
    "title": "Multi-Project Label Printing",
    "category": "Label System",
    "image": "assets/project-thumbnails/labels.svg",
    "description": "A Windows production labeling application supporting multiple projects, label generation, controlled reprinting, and print history.",
    "tags": [
      "C#",
      ".NET 9",
      "WPF",
      "XAML",
      "MySQL",
      "SQLite"
    ],
    "features": [
      "Project and model selection for multiple label workflows.",
      "New print generation with serial allocation and work-order data.",
      "Serial-based reprint requests and print history.",
      "Master-data validation and production print-file output."
    ],
    "purpose": "Helps production teams create labels from the correct project, model, and work-order information while maintaining serial-number consistency and records for production traceability.",
    "workflow": [
      {
        "title": "Select the production context",
        "description": "Choose the project, product model, and relevant work order."
      },
      {
        "title": "Validate the required information",
        "description": "Check master data and project-specific requirements before generating a label batch."
      },
      {
        "title": "Generate and print labels",
        "description": "Allocate serial information and prepare label output for the selected production workflow."
      },
      {
        "title": "Trace and reprint",
        "description": "Review print history and request replacement labels using existing serial information."
      }
    ],
    "architecture": "Built in C# on .NET 9 with a WPF and XAML desktop interface. MySQL and SQLite support the data workflows, while project-specific catalogs and print-output logic define each production labeling format."
  },
  {
    "id": "refill",
    "title": "Material Refill Automation",
    "category": "Material refill automation",
    "image": "assets/project-thumbnails/refill.svg",
    "description": "A Windows utility that combines part-list and loading-list information to prepare material refill CSV files for production.",
    "tags": [
      "C#",
      ".NET Framework 4.8",
      "Windows Forms",
      "ClosedXML",
      "CsvHelper"
    ],
    "features": [
      "Combines part-list data with loading-list machine, slot, and designator data.",
      "Resolves substitute parts and supplier information.",
      "Supports line selection, 70/100-row padding, and a Bluetti output format.",
      "Exports a refill CSV through an asynchronous processing workflow."
    ],
    "purpose": "Reduces repetitive preparation of refill data by matching loading records to component information and assembling the output required for the selected production line and project workflow.",
    "workflow": [
      {
        "title": "Load the source files",
        "description": "Select the Excel part list and the loading-list CSV containing machine, slot, and designator information."
      },
      {
        "title": "Match and enrich the records",
        "description": "Match part numbers, resolve supplier and substitute information, and derive component quantities from designators."
      },
      {
        "title": "Choose the output settings",
        "description": "Set the production line and select the applicable row-padding or project-format options."
      },
      {
        "title": "Generate the refill file",
        "description": "Process the records and export the resulting CSV for the next step in the production workflow."
      }
    ],
    "architecture": "Developed in C# with Windows Forms on .NET Framework 4.8. ClosedXML reads the Excel part list, CsvHelper supports CSV processing, and the transformation logic produces the refill output."
  }
];

const processData = [
  { name: 'Analyze operational requirements.', eyebrow: 'REQUIREMENTS & OPERATIONAL ANALYSIS', description: 'I work with users and operational teams to analyze business requirements, production workflows, and system constraints. For traceability and MES applications, I identify the production records and process steps the system must capture and connect.', items: ['Requirements analysis', 'Production workflow mapping', 'Traceability requirements'] },
  { name: 'Design the system and data flow.', eyebrow: 'SOLUTION ARCHITECTURE & DATA DESIGN', description: 'I translate operational requirements into application workflows, database structures, and system interfaces. For manufacturing systems, the design connects production records with the relevant process stages to support traceability and operational visibility.', items: ['System & API design', 'Database & data flow design', 'MES workflow design'] },
  { name: 'Develop and validate the solution.', eyebrow: 'IMPLEMENTATION & QUALITY ASSURANCE', description: 'I develop applications, integrate software and hardware where required, and validate the result against operational requirements. Testing covers workflow behavior, data consistency, and the information needed to trace production activities.', items: ['Application development', 'Integration testing & QA', 'Data validation'] },
  { name: 'Deploy, support, and improve.', eyebrow: 'DEPLOYMENT & CONTINUOUS IMPROVEMENT', description: 'I support implementation, prepare technical documentation, and provide ongoing operational assistance. I investigate incidents and refine applications and infrastructure to maintain stability, security, and continuity on the production floor.', items: ['Deployment & documentation', 'Incident troubleshooting', 'System optimization'] }
];

const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0c0e19' : '#e8e9e2';
}
try { if (localStorage.getItem('rudi-theme') === 'light') setTheme('light'); } catch { /* Storage is optional for local file previews. */ }
themeToggle.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  playMotion(themeToggle.querySelector('svg'), [
    { rotate: '-45deg', scale: 0.65, opacity: 0.4 },
    { rotate: '0deg', scale: 1, opacity: 1 }
  ]);
  try { localStorage.setItem('rudi-theme', theme); } catch { /* The theme still works without persistence. */ }
});

const filters = [...document.querySelectorAll('[data-filter]')];
function filterProjects(category) {
  const selected = filters.find(button => button.dataset.filter === category);
  if (!selected) return;
  const grid = document.getElementById('project-grid');
  const previousHeight = grid.getBoundingClientRect().height;
  motionByElement.get(grid)?.cancel();
  filters.forEach(button => {
    const active = button === selected;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  let count = 0;
  document.querySelectorAll('[data-project]').forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) {
      card.dataset.motion = 'visible';
      revealObserver?.unobserve(card);
      playMotion(card, [
        { opacity: 0, translate: '0 22px', scale: 0.97 },
        { opacity: 1, translate: '0 0', scale: 1 }
      ], { delay: count * 55, duration: 460 });
      count++;
    } else {
      motionByElement.get(card)?.cancel();
    }
  });
  const nextHeight = grid.getBoundingClientRect().height;
  if (Math.abs(previousHeight - nextHeight) > 2) {
    playMotion(grid, [{ height: `${previousHeight}px` }, { height: `${nextHeight}px` }], { duration: 420 });
  }
  document.getElementById('project-grid').setAttribute('aria-labelledby', selected.id);
  const label = category === 'all' ? 'ALL FOLDERS' : selected.textContent.trim().replace(/\s*\d+$/, '').trim();
  document.getElementById('project-count').textContent = `${String(count).padStart(2, '0')} ${count === 1 ? 'PROJECT' : 'PROJECTS'} / ${label}`;
}
filters.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));

let currentStep = 0;
const stepTabs = [...document.querySelectorAll('[data-step]')];
function showStep(index) {
  const direction = index < currentStep ? -1 : 1;
  currentStep = (index + processData.length) % processData.length;
  const step = processData[currentStep];
  stepTabs.forEach((button, i) => {
    button.setAttribute('aria-selected', String(i === currentStep));
    button.tabIndex = i === currentStep ? 0 : -1;
  });
  document.getElementById('process-panel').setAttribute('aria-labelledby', `step-${currentStep}`);
  document.getElementById('process-number').textContent = String(currentStep + 1).padStart(2, '0');
  document.getElementById('process-name').textContent = step.name;
  document.getElementById('process-eyebrow').textContent = step.eyebrow;
  document.getElementById('process-description').textContent = step.description;
  document.getElementById('process-deliverables').replaceChildren(...step.items.map(text => {
    const item = document.createElement('li'); item.textContent = text; return item;
  }));
  playMotion(document.querySelector('.process-copy'), [
    { opacity: 0, translate: `${direction * 22}px 0` },
    { opacity: 1, translate: '0 0' }
  ]);
  playMotion(document.getElementById('process-number'), [
    { opacity: 0, translate: '0 18px', scale: 0.92 },
    { opacity: 1, translate: '0 0', scale: 1 }
  ], { duration: 540 });
}
stepTabs.forEach(button => button.addEventListener('click', () => showStep(Number(button.dataset.step))));
document.getElementById('previous-step').addEventListener('click', () => showStep(currentStep - 1));
document.getElementById('next-step').addEventListener('click', () => showStep(currentStep + 1));

// Standard keyboard navigation for both tab groups.
document.querySelectorAll('[role="tablist"]').forEach(group => group.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const tabs = [...group.querySelectorAll('[role="tab"]')];
  const index = tabs.indexOf(document.activeElement);
  if (index < 0) return;
  event.preventDefault();
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
  tabs[next].focus(); tabs[next].click();
}));

function gmailComposeUrl(subject) {
  const url = new URL('https://mail.google.com/mail/');
  url.searchParams.set('view', 'cm');
  url.searchParams.set('fs', '1');
  url.searchParams.set('to', 'rudiyantozone@gmail.com');
  url.searchParams.set('su', subject);
  return url.href;
}

const dialog = document.getElementById('project-dialog');
let currentProject = 0;
let dialogClosing = false;
function showProject(index) {
  const direction = index < currentProject ? -1 : 1;
  currentProject = (index + projectData.length) % projectData.length;
  const project = projectData[currentProject];
  document.getElementById('discuss-project').href = gmailComposeUrl(`Project Discussion - ${project.title}`);
  document.getElementById('dialog-title').textContent = project.title;
  document.getElementById('dialog-category').textContent = project.category;
  document.getElementById('dialog-description').textContent = project.description;
  document.getElementById('dialog-purpose').textContent = project.purpose;
  document.getElementById('dialog-architecture').textContent = project.architecture;
  document.getElementById('dialog-workflow').replaceChildren(...project.workflow.map((step, index) => {
    const item = document.createElement('li');
    const number = document.createElement('span'); number.className = 'workflow-number'; number.textContent = String(index + 1).padStart(2, '0'); number.setAttribute('aria-hidden', 'true');
    const copy = document.createElement('div');
    const title = document.createElement('strong'); title.textContent = step.title;
    const description = document.createElement('p'); description.textContent = step.description;
    copy.append(title, description); item.append(number, copy); return item;
  }));
  selectProject(project.id);
  const image = document.getElementById('dialog-image'); image.src = project.image; image.alt = `${project.title} project preview`;
  document.getElementById('dialog-tags').replaceChildren(...project.tags.map(text => {
    const tag = document.createElement('span'); tag.textContent = text; return tag;
  }));
  document.getElementById('dialog-features').replaceChildren(...project.features.map(text => {
    const item = document.createElement('li'); item.textContent = text; return item;
  }));
  document.getElementById('dialog-position').textContent = `${String(currentProject + 1).padStart(2, '0')} / 04`;
  dialog.scrollTop = 0;
  if (dialog.open) {
    playMotion(dialog.querySelector('.dialog-content'), [
      { opacity: 0, translate: `${direction * 24}px 0` },
      { opacity: 1, translate: '0 0' }
    ], { duration: 380 });
    playMotion(image, [{ opacity: 0.35, scale: 0.98 }, { opacity: 1, scale: 1 }], { duration: 440 });
  }
}
// Cover folders locate a card; Work cards open the application overview.
let selectionObserver;
function selectProject(projectId, { scroll = false } = {}) {
  const cards = [...document.querySelectorAll('[data-project]')];
  const card = cards.find(item => item.dataset.project === projectId);
  const project = projectData.find(item => item.id === projectId);
  if (!card || !project) return;
  selectionObserver?.disconnect();
  if (scroll) filterProjects('all');
  cards.forEach(item => item.classList.toggle('is-selected', item === card));
  document.querySelectorAll('[data-project-link]').forEach(link => {
    if (link.dataset.projectLink === projectId) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  document.getElementById('project-selection-status').textContent = `SELECTED / ${project.title.toUpperCase()}`;
  const animateSelection = () => {
    playMotion(card, [{ opacity: 0.7, scale: 0.96, translate: '0 16px' }, { opacity: 1, scale: 1, translate: '0 0' }], { duration: 640 });
    playMotion(card.querySelector('.project-selected-label'), [{ opacity: 0, translate: '0 -8px', scale: 0.9 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 420, delay: 160 });
  };
  if (scroll) {
    if (location.hash !== '#work') history.pushState(null, '', '#work');
    card.focus({ preventScroll: true });
    if (!reducedMotion.matches && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (card.classList.contains('is-selected') && entries.some(entry => entry.isIntersecting)) { observer.disconnect(); animateSelection(); }
      }, { threshold: 0.35 });
      selectionObserver = observer;
      observer.observe(card);
    } else animateSelection();
    card.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
  }
}
document.querySelectorAll('[data-project-link]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  selectProject(link.dataset.projectLink, { scroll: true });
}));
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  showProject(projectData.findIndex(project => project.id === button.dataset.project));
  dialogClosing = false;
  dialog.classList.remove('is-closing');
  dialog.showModal();
  playMotion(dialog, [{ opacity: 0, translate: '0 28px', scale: 0.97 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 440 });
}));

async function closeProject() {
  if (!dialog.open || dialogClosing) return;
  dialogClosing = true;
  dialog.classList.add('is-closing');
  const animation = playMotion(dialog, [
    { opacity: 1, translate: '0 0', scale: 1 },
    { opacity: 0, translate: '0 16px', scale: 0.98 }
  ], { duration: 200, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' });
  if (animation) await animation.finished.catch(() => {});
  dialog.close();
  animation?.cancel();
  dialog.classList.remove('is-closing');
  dialogClosing = false;
}
document.getElementById('close-dialog').addEventListener('click', closeProject);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeProject(); });
document.getElementById('previous-project').addEventListener('click', () => showProject(currentProject - 1));
document.getElementById('next-project').addEventListener('click', () => showProject(currentProject + 1));
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) closeProject();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showProject(currentProject + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

document.getElementById('copy-email').addEventListener('click', async () => {
  const button = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText('rudiyantozone@gmail.com');
    button.firstChild.textContent = 'COPIED ';
    status.textContent = 'Email address copied. Looking forward to hearing from you.';
  } catch {
    status.textContent = 'Please select and copy the email address above, or click it to open your email app.';
  }
});

const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = [...document.querySelectorAll('section[data-page]')];
const navContainer = document.querySelector('.nav-links');
const navIndicator = document.createElement('span');
navIndicator.className = 'nav-indicator';
navIndicator.setAttribute('aria-hidden', 'true');
navContainer.prepend(navIndicator);
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.setAttribute('aria-hidden', 'true');
document.body.prepend(scrollProgress);
let previousSection;
function updateNavigation() {
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
  const active = atBottom ? sections[sections.length - 1] : [...sections].reverse().find(section => section.getBoundingClientRect().top <= 145) || sections[0];
  navLinks.forEach(link => {
    if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  document.getElementById('current-page').textContent = active.dataset.page;
  const activeLink = navLinks.find(link => link.hash === `#${active.id}`);
  navIndicator.style.width = `${activeLink.offsetWidth}px`;
  navIndicator.style.translate = `${activeLink.offsetLeft}px 0`;
  if (previousSection !== active && navContainer.scrollWidth > navContainer.clientWidth) {
    navContainer.scrollTo({ left: Math.max(0, activeLink.offsetLeft - (navContainer.clientWidth - activeLink.offsetWidth) / 2), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }
  previousSection = active;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.transform = `scaleX(${scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0})`;
  document.querySelector('.page-nav').classList.toggle('is-scrolled', window.scrollY > 40);
}
let scrollPending = false;
window.addEventListener('scroll', () => {
  if (scrollPending) return;
  scrollPending = true;
  requestAnimationFrame(() => { updateNavigation(); scrollPending = false; });
}, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
// Preserve section links from the previous portfolio.
if (location.hash === '#projects') location.replace('#work');
if (location.hash === '#home') location.replace('#cover');
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal content once, with short staggered entrances for neighboring folders.
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.motion !== 'pending') return;
      const element = entry.target;
      element.dataset.motion = 'visible';
      playMotion(element, [
        { opacity: 0, translate: '0 28px' },
        { opacity: 1, translate: '0 0' }
      ], { duration: 720, delay: Number(element.dataset.motionDelay || 0) });
      revealObserver.unobserve(element);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  document.querySelectorAll('.title-line, .cover-statement, .cover-bio, .cover-folder, .section-heading, .catalog-item, .portrait-folder, .about-copy > *, .project-folder, .process-tabs, .process-panel, .career, .education-folder, .contact-intro, .email-row, .contact-links > *').forEach(element => {
    element.dataset.motion = 'pending';
    if (element.matches('.cover-folder, .project-folder, .catalog-item')) {
      element.dataset.motionDelay = String([...element.parentElement.children].indexOf(element) * 65);
    }
    revealObserver.observe(element);
  });
}

// A short press response and a local light bloom work with mouse, touch, and keyboard.
document.addEventListener('click', event => {
  const control = event.target.closest('button, .cover-folder, .project-shortcut, .nav-links a, .name-sticker, .small-link, .write-button, summary');
  if (!control || reducedMotion.matches) return;
  const isFolder = control.matches('.cover-folder, .project-folder');
  playMotion(control, [
    { scale: 1 },
    { scale: isFolder ? 0.98 : 0.94, offset: 0.32 },
    { scale: 1 }
  ], { duration: 340 });
  if (control.matches('summary, .small-link')) return;
  const bounds = control.getBoundingClientRect();
  const glow = document.createElement('span');
  glow.className = 'click-glow';
  glow.setAttribute('aria-hidden', 'true');
  glow.style.setProperty('--glow-x', `${event.detail ? event.clientX - bounds.left : bounds.width / 2}px`);
  glow.style.setProperty('--glow-y', `${event.detail ? event.clientY - bounds.top : bounds.height / 2}px`);
  control.append(glow);
  const animation = playMotion(glow, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }], { duration: 550 });
  if (animation) animation.finished.then(() => glow.remove(), () => glow.remove());
  else glow.remove();
});

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.cover-folder, .project-folder').forEach(card => {
    let pointerFrame = 0;
    card.addEventListener('pointermove', event => {
      if (reducedMotion.matches) return;
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 6}deg`);
        card.style.setProperty('--tilt-y', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 7}deg`);
      });
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(pointerFrame);
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

document.querySelectorAll('.catalog-item').forEach(item => item.addEventListener('toggle', () => {
  if (item.open) playMotion(item.querySelector('.catalog-detail'), [{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], { duration: 380 });
}));

document.addEventListener('focusin', event => {
  const element = event.target.closest('[data-motion="pending"]');
  if (!element) return;
  element.dataset.motion = 'visible';
  revealObserver?.unobserve(element);
});

reducedMotion.addEventListener('change', event => {
  if (!event.matches) return;
  revealObserver?.disconnect();
  document.querySelectorAll('[data-motion="pending"]').forEach(element => { element.dataset.motion = 'visible'; });
  activeMotions.forEach(animation => animation.cancel());
  document.querySelectorAll('.cover-folder, .project-folder').forEach(card => {
    card.style.removeProperty('--tilt-x'); card.style.removeProperty('--tilt-y');
  });
});
updateNavigation();

// Interface deterrents only: public HTML and assets are still downloadable.
// Keep normal text selection, keyboard navigation, and Copy Email available.
function isRestrictedPageShortcut(event) {
  const key = event.key.toLowerCase();
  const modifier = event.ctrlKey || event.metaKey;
  const inspect = key === 'f12'
    || (event.ctrlKey && event.shiftKey && ['i', 'j', 'c', 'k'].includes(key))
    || (event.metaKey && event.altKey && ['i', 'j', 'c', 'k', 'u'].includes(key));
  const sourceOrSave = modifier && ['u', 's'].includes(key);
  return Boolean(inspect || sourceOrSave);
}

function installInterfaceRestrictions() {
  document.addEventListener('contextmenu', event => event.preventDefault(), { capture: true });
  document.addEventListener('keydown', event => {
    if (!isRestrictedPageShortcut(event)) return;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });
  document.addEventListener('dragstart', event => {
    if (event.target.closest?.('img, svg')) event.preventDefault();
  }, { capture: true });
  document.querySelectorAll('img').forEach(image => { image.draggable = false; });
}
installInterfaceRestrictions();
