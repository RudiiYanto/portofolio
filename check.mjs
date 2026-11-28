// Run with: node check.mjs
// Check that navigation and script references resolve, and every local asset exists.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { Script } from 'node:vm';

const directory = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(resolve(directory, 'index.html'), 'utf8');
const script = readFileSync(resolve(directory, 'script.js'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'HTML IDs must be unique');
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
  assert(ids.includes(id), `Missing section for #${id}`);
}
for (const [, id] of script.matchAll(/getElementById\('([^']+)'\)/g)) {
  assert(ids.includes(id), `Missing element used by script: ${id}`);
}
for (const [, attribute, path] of html.matchAll(/\b(src|href)="([^"]+)"/g)) {
  if (/^(#|data:|mailto:|https?:)/.test(path)) continue;
  assert(existsSync(resolve(directory, path.split(/[?#]/)[0])), `Missing ${attribute} asset: ${path}`);
}
new Script(script, { filename: 'script.js' });
assert.match(html, /<html lang="en"/);
assert.match(html, /src="rudi-portrait-latest\.jpg"/, 'About must use the latest supplied photo');
assert.match(html, /Manufacturing Execution Systems \(MES\)/, 'Professional profile must include MES experience');
assert.match(html, /Production traceability systems/, 'Skills must include production traceability');
console.log('PASS: English document, unique IDs, section links, script targets, local assets, JavaScript syntax.');

// Rapid interactions replace the previous motion; reduced motion skips it entirely.
const preference = { matches: false };
const motionContext = { window: { matchMedia: () => preference } };
new Script(script.slice(0, script.indexOf('const projectData'))).runInNewContext(motionContext);
let cancellations = 0;
let starts = 0;
const element = {
  animate() {
    starts++;
    return { finished: Promise.resolve(), cancel() { cancellations++; } };
  }
};
motionContext.playMotion(element, [{ opacity: 0 }, { opacity: 1 }]);
motionContext.playMotion(element, [{ scale: 0.9 }, { scale: 1 }]);
assert.equal(cancellations, 1, 'A rapid click must cancel the previous motion');
preference.matches = true;
assert.equal(motionContext.playMotion(element, [{ opacity: 1 }]), null);
assert.equal(starts, 2, 'Reduced motion must not start another animation');
console.log('PASS: Motion cancellation and reduced-motion preference.');

// Repeated close/Escape actions must wait for one exit and restore the modal state.
const closeSource = script.slice(script.indexOf('async function closeProject()'), script.indexOf("document.getElementById('close-dialog').addEventListener"));
let finishExit;
let exits = 0;
let closes = 0;
const exitFinished = new Promise(resolve => { finishExit = resolve; });
const closeContext = {
  dialogClosing: false,
  dialog: { open: true, classList: { add() {}, remove() {} }, close() { closes++; this.open = false; } },
  playMotion() { exits++; return { finished: exitFinished, cancel() {} }; }
};
new Script(closeSource).runInNewContext(closeContext);
const firstClose = closeContext.closeProject();
const duplicateClose = closeContext.closeProject();
assert.equal(exits, 1, 'Repeated close actions must start only one exit');
assert.equal(closes, 0, 'The modal must remain open until its exit finishes');
finishExit();
await Promise.all([firstClose, duplicateClose]);
assert.equal(closes, 1);
assert.equal(closeContext.dialogClosing, false);
closeContext.dialog.open = true;
closeContext.playMotion = () => null;
await closeContext.closeProject();
assert.equal(closes, 2, 'Without motion the modal must close immediately');
console.log('PASS: Repeated modal close actions and immediate close without motion.');

// Cover navigation must restore all four cards, select one, and respect reduced motion.
const projectSource = script.slice(script.indexOf('const projectData ='), script.indexOf('const processData ='));
const projects = JSON.parse(new Script(projectSource + '\nJSON.stringify(projectData)').runInNewContext());
assert.equal(projects.length, 4);
for (const project of projects) {
  assert(project.purpose && project.architecture && project.tags.length >= 5);
  assert.equal(project.workflow.length, 4);
  assert(project.workflow.every(step => step.title && step.description));
}
const cards = projects.map(project => ({
  dataset: { project: project.id }, selected: false, focusOptions: null, scrollOptions: null,
  classList: { toggle(name, selected) { this.selected = selected; }, contains() { return this.selected; } },
  focus(options) { this.focusOptions = options; }, scrollIntoView(options) { this.scrollOptions = options; },
  querySelector() { return {}; }
}));
const links = projects.map(project => ({ dataset: { projectLink: project.id }, attributes: {}, setAttribute(name, value) { this.attributes[name] = value; }, removeAttribute(name) { delete this.attributes[name]; } }));
const selectionStatus = {};
const observers = [];
let filterReset = 0, selectionMotions = 0;
const selectionPreference = { matches: false };
class SelectionObserver {
  constructor(callback) { this.callback = callback; observers.push(this); }
  observe() {} disconnect() { this.disconnected = true; }
}
const selectionContext = {
  projectData: projects, reducedMotion: selectionPreference,
  document: { querySelectorAll: selector => selector === '[data-project]' ? cards : links, getElementById: () => selectionStatus },
  location: { hash: '' }, history: { pushState() {} },
  window: { IntersectionObserver: SelectionObserver }, IntersectionObserver: SelectionObserver,
  filterProjects(category) { assert.equal(category, 'all'); filterReset++; },
  playMotion() { if (!selectionPreference.matches) selectionMotions++; }
};
const selectionSource = script.slice(script.indexOf('let selectionObserver;'), script.indexOf("document.querySelectorAll('[data-project-link]').forEach(link => link.addEventListener"));
new Script(selectionSource).runInNewContext(selectionContext);
selectionContext.selectProject('hardware', { scroll: true });
assert.equal(filterReset, 1);
assert.equal(cards.filter(card => card.classList.contains('is-selected')).length, 1);
assert.equal(cards[1].focusOptions.preventScroll, true);
assert.equal(cards[1].scrollOptions.behavior, 'smooth');
assert.equal(links[1].attributes['aria-current'], 'true');
assert.match(selectionStatus.textContent, /HARDWARE MANAGEMENT/);
observers[0].callback([{ isIntersecting: true }]);
assert.equal(selectionMotions, 2);
selectionContext.selectProject('giken', { scroll: true });
selectionContext.selectProject('refill', { scroll: true });
const latest = observers.at(-1);
observers[1].callback([{ isIntersecting: true }]);
assert(!latest.disconnected, 'An old scroll callback must not cancel the new selection');
assert.equal(selectionMotions, 2, 'An old callback must not animate the wrong card');
selectionPreference.matches = true;
selectionContext.selectProject('bluetti', { scroll: true });
assert.equal(cards[2].scrollOptions.behavior, 'auto');
assert.equal(links.filter(link => link.attributes['aria-current']).length, 1);
assert.equal(selectionMotions, 2);
console.log('PASS: Four detailed project overviews; Cover selection, filter reset, arrival animation, rapid selection and reduced-motion scrolling.');

// Gmail links preserve the recipient and project-specific subject, including URL punctuation.
const gmailContext = { URL };
new Script(script.slice(script.indexOf('function gmailComposeUrl('), script.indexOf("const dialog = document.getElementById('project-dialog');"))).runInNewContext(gmailContext);
for (const title of [...projects.map(project => project.title), 'C# / Labels & Traceability']) {
  const subject = `Project Discussion - ${title}`;
  const url = new URL(gmailContext.gmailComposeUrl(subject));
  assert.equal(url.origin, 'https://mail.google.com');
  assert.equal(url.searchParams.get('view'), 'cm');
  assert.equal(url.searchParams.get('to'), 'rudiyantozone@gmail.com');
  assert.equal(url.searchParams.get('su'), subject);
}
const contactLink = html.match(/class="write-button" href="([^"]+)"/)[1].replaceAll('&amp;', '&');
assert.equal(new URL(contactLink).searchParams.get('su'), 'Portfolio Inquiry - Rudi Yanto');
assert.equal(new URL(contactLink).searchParams.get('to'), 'rudiyantozone@gmail.com');
assert(script.includes("document.getElementById('discuss-project').href = gmailComposeUrl(`Project Discussion - ${project.title}`)"));
console.log('PASS: Gmail compose recipient, general subject, project subjects and URL encoding.');

// Browser restrictions must not suppress ordinary copy, zoom, or navigation.
const restrictionEvents = new Map();
const restrictedImage = { draggable: true };
const restrictionContext = { document: {
  addEventListener(name, handler) { restrictionEvents.set(name, handler); },
  querySelectorAll() { return [restrictedImage]; }
} };
new Script(script.slice(script.indexOf('function isRestrictedPageShortcut('))).runInNewContext(restrictionContext);
for (const event of [{key:'F12'}, {key:'I',ctrlKey:true,shiftKey:true}, {key:'J',ctrlKey:true,shiftKey:true}, {key:'i',metaKey:true,altKey:true}, {key:'u',ctrlKey:true}, {key:'s',metaKey:true}]) {
  assert(restrictionContext.isRestrictedPageShortcut(event));
}
for (const event of [{key:'c',ctrlKey:true}, {key:'c',metaKey:true}, {key:'+',ctrlKey:true}, {key:'Tab'}, {key:'Escape'}, {key:'ArrowRight'}]) {
  assert(!restrictionContext.isRestrictedPageShortcut(event));
}
let contextPrevented = false;
restrictionEvents.get('contextmenu')({preventDefault() { contextPrevented = true; }});
assert(contextPrevented);
assert.equal(restrictedImage.draggable, false);
console.log('PASS: Context menu and inspection shortcuts restricted; normal copy, zoom, and keyboard navigation preserved.');
