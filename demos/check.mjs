import assert from 'node:assert/strict';
import { parseCSV, toCSV, generateLabels, reconcile } from './logic.mjs';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const csv = 'Part_Number,Supplier,Substitute\r\nABC,"Example, Inc.",ALT\r\nXYZ,"Line 1\nLine 2",\r\n';
const parts = parseCSV(csv);
assert.equal(parts[0].Supplier, 'Example, Inc.');
assert.equal(parts[1].Supplier, 'Line 1\nLine 2');
assert.deepEqual(parseCSV(toCSV(parts)), parts);
assert.throws(() => parseCSV('a,b\n"unfinished,b'), /unclosed/);
assert.throws(() => parseCSV('a,a\nx,y'), /unique/);
assert.throws(() => parseCSV('a,b\nx'), /same number/);
assert(toCSV([{ name: '=SUM(1,2)' }]).includes("'=SUM(1,2)"), 'CSV must escape spreadsheet formulas');

const loading = parseCSV('Part,Machine,Slot,Designators\nabc,1,12,"R1, R2"\nMISSING,2,7,U1');
const result = reconcile(parts, loading, 'l23', 70);
assert.equal(result.length, 70);
assert.equal(result[0].Match, 'Matched');
assert.equal(result[0].Supplier_Name, 'Example, Inc.');
assert.equal(result[0].Qty_In_PCB, '2');
assert.equal(result[0].Line, 'L23');
assert.equal(result[1].Match, 'Unmatched');
assert.equal(result[2].Match, 'Padding');
assert.throws(() => reconcile([...parts, parts[0]], loading, 'L23'), /Duplicate/);
assert.throws(() => reconcile(parts, [{ ...loading[0], Slot: 'bad' }], 'L23'), /numeric/);
assert.throws(() => reconcile(parts, loading, '<script>'), /line/);

const batch = generateLabels({ project: 'Demo', model: 'Sample', order: 'WO-01', prefix: 'demo', start: 8, quantity: 2 });
assert.equal(batch[0].serial, 'DEMO-000008');
assert.equal(batch[1].serial, 'DEMO-000009');
assert.throws(() => generateLabels({ order: 'WO', prefix: 'X', start: 999999, quantity: 2 }), /exceeding/);
assert.throws(() => generateLabels({ order: '', prefix: 'X', start: 1, quantity: 1 }), /work order/);

const directory = dirname(fileURLToPath(import.meta.url));
const portfolio = readFileSync(resolve(directory, '../index.html'), 'utf8');
const destinations = ["https://rudiiyanto.github.io/hardware-management/", "https://rudiiyanto.github.io/print-label-system/", "https://rudiiyanto.github.io/reffil-automation/", "https://rudiiyanto.github.io/email/"];
for (const url of destinations) {
  assert(portfolio.includes(`href="${url}"`), `Missing public project destination: ${url}`);
}
assert(!/href="demos\/index.html/.test(portfolio), 'Project links must open published demos');
assert.equal([...portfolio.matchAll(/<a class="project-folder/g)].length, 4, 'All Work cards must be direct navigation links');
assert(existsSync(resolve(directory, 'index.html')));
assert(!/\bfetch\s*\(/.test(readFileSync(resolve(directory, 'demo.js'), 'utf8')), 'The portfolio demo must not contact production services');
console.log('PASS: CSV parsing and formula protection; part matching, unmatched and padding rows; label ranges; all four demo entry links; no production network calls.');
