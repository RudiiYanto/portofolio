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
