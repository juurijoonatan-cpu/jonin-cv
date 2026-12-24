// The lock. Turns content/ (plain, never committed) into v/ (encrypted, committed) and back.
//
//   node tools/vault.mjs new      new random code into .pass, new salt, everything locked again with it
//   node tools/vault.mjs set      the same with a code of your own, read from standard input
//   node tools/vault.mjs lock     content/ -> v/   (files that did not change stay as they are)
//   node tools/vault.mjs link     sets the key of the share link juuri.me/?k=<key>, read from standard input
//   node tools/vault.mjs unlock   v/ -> content/   (--force overwrites local edits in content/)
//
// The code comes from env SITE_PASS or the file .pass. It is never printed.
//
// v/key.json    {v, salt, iter, index}: nothing secret. v grows with every new code.
//               link: the content key, itself locked with the share link's key, so the link lives on when the code changes
// v/<index>     encrypted JSON {site, cv, files:{name:{f,type}}}, padded so its size says little
// v/<random>    one encrypted file of content/files/ each
// A file is 12 bytes IV + AES-GCM ciphertext with tag. Additional data is "jj:<v>:<file name>",
// so files can not be swapped or renamed. The key is PBKDF2-SHA256 of the normalised code.
import { webcrypto as wc, randomInt, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const V = path.join(ROOT, 'v'), C = path.join(ROOT, 'content'), F = path.join(C, 'files'), PASS = path.join(ROOT, '.pass');
const ITER = 600000, MIN = 12, PAD = 4096;
const LETTERS = 'abcdefghjkmnpqrstuvwxyz'; // no i, l, o
const TYPES = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml', pdf: 'application/pdf', mp4: 'video/mp4' };
const enc = new TextEncoder(), dec = new TextDecoder();

class Stop extends Error {}
const stop = (m) => { throw new Stop(m); };

// Must do the same as norm() in src/js/vault.js
export const norm = (s) => String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

export function readCode() {
  const c = process.env.SITE_PASS || (fs.existsSync(PASS) ? fs.readFileSync(PASS, 'utf8') : '');
  return c.trim() || null;
}
const needCode = () => {
  const c = readCode() || stop('No code: put it in .pass or in the environment variable SITE_PASS.');
  return norm(c).length >= MIN ? c : stop(`The code is too short: ${MIN} letters or more. "node tools/vault.mjs new" makes one.`);
};
const readKeyFile = () => (fs.existsSync(path.join(V, 'key.json')) ? JSON.parse(fs.readFileSync(path.join(V, 'key.json'), 'utf8')) : null);
const fileName = () => randomBytes(6).toString('hex') + '.bin';

async function derive(code, k) {
  const raw = await wc.subtle.importKey('raw', enc.encode(norm(code)), 'PBKDF2', false, ['deriveKey']);
  return wc.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(k.salt, 'base64'), iterations: k.iter }, raw, { name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
}
const linkOf = (site) => (/^\?k=(.+)$/.exec(site.share || '') || [])[1] || null;
/** The content key, locked with the link's own key */
async function wrap(key, k, link) { return (await seal(await derive(link, k), k, 'link', Buffer.from(await wc.subtle.exportKey('raw', key)))).toString('base64'); }
const aad = (k, name) => enc.encode(`jj:${k.v}:${name}`);
async function seal(key, k, name, data) {
  const iv = wc.getRandomValues(new Uint8Array(12));
  const ct = await wc.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(k, name) }, key, data);
  return Buffer.concat([iv, Buffer.from(ct)]);
}
async function unseal(key, k, name) {
  const b = fs.readFileSync(path.join(V, name));
  return Buffer.from(await wc.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: aad(k, name) }, key, b.subarray(12)));
}

/** Opens v/ with a code. Returns {k, key, index, file(name)}; null when there is no vault; throws when the code is wrong. */
export async function openVault(code) {
  const k = readKeyFile();
  if (!k || !fs.existsSync(path.join(V, k.index))) return null;
  const key = await derive(code, k);
  let index;
  try { index = JSON.parse(dec.decode(await unseal(key, k, k.index))); } catch { stop('The code does not open v/.'); }
  return { k, key, index, file: (n) => unseal(key, k, index.files[n].f) };
}

/** Reads content/: {site, cv, files: Map(name -> Buffer)} or null */
export function readContent() {
  if (!fs.existsSync(path.join(C, 'site.json')) || !fs.existsSync(path.join(C, 'cv.json'))) return null;
  const json = (n) => { try { return JSON.parse(fs.readFileSync(path.join(C, n), 'utf8')); } catch (e) { stop(`content/${n} is not valid JSON: ${e.message.replace(/".*"/s, '')}`); } };
  const files = new Map();
  if (fs.existsSync(F)) for (const n of fs.readdirSync(F).sort()) if (!n.startsWith('.') && fs.statSync(path.join(F, n)).isFile()) files.set(n, fs.readFileSync(path.join(F, n)));
  return { site: json('site.json'), cv: json('cv.json'), files };
}
const typeOf = (n) => TYPES[n.split('.').pop().toLowerCase()] || 'application/octet-stream';
const indexText = (code, c, names, link) => JSON.stringify({
  site: { ...c.site, share: link ? '?k=' + link : '#k=' + code }, cv: c.cv,
  files: Object.fromEntries([...c.files.keys()].map((n) => [n, { f: names[n], type: typeOf(n) }])),
});

/** What in content/ is not in v/ yet: a list of names, empty when they are the same */
export async function pending(vault, code, c) {
  const names = Object.fromEntries(Object.entries(vault.index.files).map(([n, x]) => [n, x.f]));
  const out = [];
  for (const [n, data] of c.files) if (!names[n] || !(await vault.file(n)).equals(data)) out.push(n);
  if (JSON.stringify(vault.index) !== indexText(code, c, names, linkOf(vault.index.site))) out.push('texts');
  return out;
}

async function lock(code, fresh, newLink) {
  const c = readContent() || stop('content/ is not here. Run "node tools/vault.mjs unlock" first.');
  if (c.site.share) stop('Take "share" out of content/site.json: the code is added while locking.');
  const old = fresh ? null : await openVault(code);
  if (!fresh && !old && readKeyFile()) stop('v/ is broken: key.json is there but the index is not.');
  const k = old ? old.k : { v: (readKeyFile()?.v || 0) + 1, salt: randomBytes(16).toString('base64'), iter: ITER, index: fileName() };
  const key = old ? old.key : await derive(code, k), link = newLink || (old && linkOf(old.index.site));
  if (link && (!old || newLink)) k.link = await wrap(key, k, link);
  const names = {}, out = new Map();
  for (const [n, data] of c.files) {
    const was = old?.index.files[n];
    names[n] = was ? was.f : fileName();
    if (!was || !(await old.file(n)).equals(data)) out.set(names[n], await seal(key, k, names[n], data));
  }
  const text = indexText(code, c, names, link);
  if (!old || JSON.stringify(old.index) !== text) {
    const b = Buffer.from(text), size = Math.ceil((b.length + 1) / PAD) * PAD;
    out.set(k.index, await seal(key, k, k.index, Buffer.concat([b, Buffer.alloc(size - b.length, 32)])));
  }
  if (!old || newLink) out.set('key.json', Buffer.from(JSON.stringify(k) + '\n'));
  fs.mkdirSync(V, { recursive: true });
  for (const [n, b] of out) fs.writeFileSync(path.join(V, n), b);
  const keep = new Set(['key.json', k.index, ...Object.values(names)]);
  for (const n of fs.readdirSync(V)) if (!keep.has(n)) fs.rmSync(path.join(V, n), { recursive: true });
  console.log(out.size ? `Locked: ${out.size} of ${keep.size} files in v/ written.` : 'Nothing had changed.');
}

async function unlock(code, force) {
  const vault = await openVault(code) || stop('There is no v/ to open.');
  const here = readContent();
  if (here && !force) {
    const diff = await pending(vault, code, here);
    if (!diff.length) return console.log('content/ is already the same as v/.');
    stop(`content/ is different from v/ (${diff.length} things). Lock it, or run unlock --force to throw the local edits away.`);
  }
  fs.mkdirSync(F, { recursive: true });
  const { share, ...site } = vault.index.site;
  fs.writeFileSync(path.join(C, 'site.json'), JSON.stringify(site, null, 1) + '\n');
  fs.writeFileSync(path.join(C, 'cv.json'), JSON.stringify(vault.index.cv, null, 1) + '\n');
  for (const n of Object.keys(vault.index.files)) {
    if (path.basename(n) !== n) stop('A file name in v/ is not a plain name.');
    fs.writeFileSync(path.join(F, n), await vault.file(n));
  }
  console.log(`Unlocked: content/ has the texts and ${Object.keys(vault.index.files).length} files.`);
}

async function renew(own) {
  if (own !== undefined && norm(own).length < MIN) stop(`The code is too short: ${MIN} letters or digits or more.`);
  if (process.env.SITE_PASS) stop('SITE_PASS is set and would win over .pass. Unset it first.');
  const was = readKeyFile() && readCode() ? await openVault(readCode()).catch(() => null) : null, link = was && linkOf(was.index.site);
  if (readKeyFile()?.link && !link) stop('The share link would be lost: the old code is needed to carry it over.');
  if (!readContent()) { // never lose the only copy
    if (!readKeyFile()) stop('Nothing to lock: there is no content/.');
    await unlock(needCode());
  } else if (readKeyFile() && readCode()) {
    const vault = await openVault(readCode()).catch(() => null);
    const lost = vault && Object.keys(vault.index.files).filter((n) => !fs.existsSync(path.join(F, n)));
    if (lost?.length) stop(`v/ has ${lost.length} files that content/ does not. Lock or unlock first.`);
  }
  const s = Array.from({ length: 12 }, () => LETTERS[randomInt(LETTERS.length)]).join('');
  const code = own || s.match(/.{4}/g).join('-');
  fs.writeFileSync(PASS, code + '\n', { mode: 0o600 });
  fs.chmodSync(PASS, 0o600);
  await lock(code, true, link);
  console.log('A new code is in .pass. The old code and remembered devices stop working when v/ is live.' + (link ? ' The share link goes on.' : ''));
}

async function setLink() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!/^[\w-]{12,}$/.test(s)) stop('The link key is 12 or more letters, digits, - or _.');
  await lock(needCode(), false, s);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, flag] = process.argv.slice(2);
  try {
    if (cmd === 'lock') await lock(needCode());
    else if (cmd === 'unlock') await unlock(needCode(), flag === '--force');
    else if (cmd === 'new') await renew();
    else if (cmd === 'set') await renew(fs.readFileSync(0, 'utf8').trim());
    else if (cmd === 'link') await setLink();
    else stop('Use: node tools/vault.mjs lock | unlock [--force] | new | set | link');
  } catch (e) { if (!(e instanceof Stop)) throw e; console.error(e.message); process.exitCode = 1; }
}
