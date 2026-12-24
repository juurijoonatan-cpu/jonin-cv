// Run before every push: npm run check
// Fails when anything git would publish holds the access code, a share link, a phone number or words from content/,
// when the built files are not what src/ makes, or when v/ does not open with the code.
// Never prints what it found, only where.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, norm, openVault, pending, readCode, readContent } from './vault.mjs';
import { make } from '../build.mjs';

const bad = new Set(), notes = [];
const git = (...a) => execFileSync('git', a, { cwd: ROOT, maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
const lines = (b) => b.toString().split('\0').filter(Boolean);

/* ---------- what must not be seen ---------- */
const code = readCode(), codeN = code && norm(code);
let c = null;
try { c = readContent(); } catch (e) { bad.add(e.message); }
if (!code) notes.push('No code here (.pass or SITE_PASS): not checked that v/ opens or that the code is nowhere.');
if (!c) notes.push('No content/ here: not checked against the texts. Run "node tools/vault.mjs unlock" for the full check.');

const plain = (s) => s.toLowerCase().replace(/\\u([0-9a-f]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16))).replace(/&[a-z#0-9]+;/g, '').replace(/[^\p{L}\p{N}]+/gu, '');
const strings = (o) => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(strings) : []);
const pieces = new Set(), phones = new Set(), originals = new Set(), hash = (b) => createHash('sha256').update(b).digest('hex');
if (c) {
  for (const s of [...strings(c.site), ...strings(c.cv)]) {
    if (/^https?:/.test(s)) continue; // public addresses
    for (const m of s.matchAll(/\+?\(?\d[\d\s().-]{7,}\d/g)) { const d = m[0].replace(/\D/g, ''); if (d.length >= 9 && /^\+|^0/.test(m[0])) phones.add(d.slice(-8)); }
    if (s.length < 25) continue;
    const words = s.split(/\s+/); // a window of 25 letters or more from every third word
    for (let i = 0; i < words.length; i += 3) { let p = ''; for (let j = i; j < words.length && p.length < 25; j++) p += plain(words[j]); if (p.length >= 25) pieces.add(p); }
  }
  for (const b of c.files.values()) originals.add(hash(b));
}
let link = '';
if (code) try { link = ((await openVault(code)).index.site.share || '').replace(/^\?k=|^#k=.*/, ''); } catch { /* told further down */ }
const secrets = codeN ? [code, codeN].flatMap((s) => [Buffer.from(s).toString('base64').replace(/=+$/, ''), Buffer.from(s).toString('hex')]) : [];

function look(where, buf) {
  if (originals.has(hash(buf))) bad.add(`${where}: is an open copy of a file in content/files/`);
  const text = buf.toString('utf8'), p = plain(text);
  if (codeN && (p.includes(codeN) || secrets.some((s) => text.includes(s)))) bad.add(`${where}: holds the access code`);
  if (link && text.includes(link)) bad.add(`${where}: holds the key of the share link`);
  if (/\bk=[a-z]{4}-?[a-z]{4}-?[a-z]{4}\b/i.test(text)) bad.add(`${where}: looks like it holds a share link`);
  if (buf.includes(0)) return; // the rest is about words
  if (/(?:\+|00)358[\s()-]*\d(?:[\s-]?\d){6,}|(?<![\w.,-])0(?:4\d|50)[ -]?\d{3}[ -]?\d{3,4}(?![\w.])/.test(text)) bad.add(`${where}: holds a phone number`);
  const digits = text.replace(/(?<=\d)[\s().-]+(?=\d)/g, '');
  for (const d of phones) if (digits.includes(d)) bad.add(`${where}: holds a phone number from content/`);
  let n = 0, line = 0;
  for (const s of pieces) if (p.includes(s)) { n++; if (!line) line = text.split('\n').findIndex((l) => plain(l).includes(s)) + 1; }
  if (n) bad.add(`${where}: holds words from content/ (${n} places${line ? `, first on line ${line}` : ''})`);
}

/* ---------- everything git would publish ---------- */
let hasGit = true;
try { git('rev-parse', '--git-dir'); } catch { hasGit = false; notes.push('No git here: looked at every file instead.'); }
let seen = 0;
if (hasGit) {
  const tracked = lines(git('ls-files', '-z')), fresh = lines(git('ls-files', '-zo', '--exclude-standard'));
  for (const f of [...new Set([...tracked, ...fresh])]) {
    if (/^(content|out)\/|(^|\/)\.pass|(^|\/)\.env/.test(f)) bad.add(`${f}: must not be in git`);
    const p = path.join(ROOT, f);
    if (fs.existsSync(p) && fs.statSync(p).isFile()) { look(f, fs.readFileSync(p)); seen++; }
  }
  for (const f of ['content/site.json', '.pass', 'out/preview.html']) try { git('check-ignore', '-q', f); } catch { bad.add(`.gitignore does not cover ${f}`); }
  for (const f of lines(git('diff', '--cached', '--name-only', '-z', '--diff-filter=ACMR'))) look(`${f} (staged)`, git('show', `:${f}`));
  if (git('remote').length) { // a slip that was committed and taken out again is still pushed
    const list = git('rev-list', '--objects', 'HEAD', '--not', '--remotes').toString().split('\n').filter(Boolean);
    const all = list.length ? execFileSync('git', ['cat-file', '--batch'], { cwd: ROOT, maxBuffer: 1 << 29, input: list.map((l) => l.split(' ')[0]).join('\n') + '\n', stdio: ['pipe', 'pipe', 'ignore'] }) : Buffer.alloc(0);
    let at = 0; // one call for all of them: "<id> <type> <size>", the object, a line end
    for (const l of list) {
      const e = all.indexOf(10, at), [id, t, size] = all.subarray(at, e).toString().split(' '), n = l.split(' ').slice(1).join(' ');
      if (id !== l.split(' ')[0] || !(+size >= 0)) throw new Error('git answered with something else than ' + l);
      const body = all.subarray(e + 1, e + 1 + +size); at = e + 2 + +size;
      if (t === 'blob' || t === 'commit') look(`${n || 'message'} (${t} ${id.slice(0, 7)}, not pushed yet)`, body);
    }
  }
} else {
  const walk = (d) => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).forEach((e) => {
    const f = path.posix.join(d, e.name);
    if (['content', 'out', '.pass', '.git', 'node_modules'].includes(f)) return;
    if (e.isDirectory()) walk(f); else { look(f, fs.readFileSync(path.join(ROOT, f))); seen++; }
  });
  walk('.');
}

/* ---------- the build ---------- */
try {
  const { files, warnings } = make();
  for (const w of warnings) notes.push(w);
  for (const [f, b] of files) { const p = path.join(ROOT, f); if (!fs.existsSync(p) || !fs.readFileSync(p).equals(b)) bad.add(`${f}: is not what src/ makes now. Run "npm run build".`); }
  const a = path.join(ROOT, 'a');
  for (const f of fs.existsSync(a) ? fs.readdirSync(a) : []) if (!files.has('a/' + f)) bad.add(`a/${f}: is left over from an older build. Run "npm run build".`);
} catch (e) { bad.add('The build fails: ' + e.message); }

/* ---------- the vault ---------- */
const V = path.join(ROOT, 'v');
if (!fs.existsSync(path.join(V, 'key.json'))) bad.add('There is no v/: the page would have nothing to open. Run "node tools/vault.mjs new".');
else {
  const k = JSON.parse(fs.readFileSync(path.join(V, 'key.json'), 'utf8'));
  if (!/^v,salt,iter,index(,link)?$/.test(Object.keys(k).join()) || k.iter < 600000 || ('link' in k && Buffer.from(k.link, 'base64').length !== 60)) /* link: IV 12, key 32, tag 16 */ bad.add('v/key.json is not what tools/vault.mjs writes.');
  if (code) try {
    const vault = await openVault(code), names = new Set(['key.json', vault.k.index]);
    for (const n of Object.keys(vault.index.files)) { await vault.file(n); names.add(vault.index.files[n].f); }
    for (const n of fs.readdirSync(V)) if (!names.has(n)) bad.add(`v/${n}: belongs to nothing. Run "node tools/vault.mjs lock".`);
    if (c && (await pending(vault, code, c)).length) bad.add('content/ has changes that are not in v/. Run "node tools/vault.mjs lock".');
  } catch { bad.add('v/ does not open with the code that is here.'); }
}

for (const n of notes) console.log('- ' + n);
if (bad.size) { for (const b of bad) console.error('✗ ' + b); console.error(`Not ready to push: ${bad.size} to fix.`); process.exitCode = 1; }
else console.log(`Ready: ${seen} files, nothing private in them.`);
