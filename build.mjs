// src/ -> index.html + a/ + _headers. No packages, no code needed. Commit the result.
//
//   node build.mjs             the site
//   node build.mjs --preview   out/preview.html: one file with everything in it, content open. PRIVATE, never commit.
//                              Opens past the lock; add #lock to the address to see the lock.
//
// What src/shell.html can say:
//   {{csp}}          the security policy as a meta tag. Required, in <head> before anything that loads
//   {{css}}  {{js}}  the joined style sheet and the joined script (deferred)
//   {{img:tvo}}      address of src/img/tvo.*
//   {{font:albert-sans}}  address of src/fonts/albert-sans.*, for <link rel="preload">
// In CSS:  url(albert-sans.woff2) or url(tvo.webp): only the file name, from src/fonts or src/img.
// In JS:   JJ.img.tvo = {src, ar}, ar is width / height. src is a full address, safe in a CSS variable.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url)), SRC = path.join(ROOT, 'src');
const CSS = ['base', 'lock', 'profile', 'map', 'line', 'ai', 'cv', 'phone'], JS = ['phone', 'sea', 'vault', 'lock', 'map', 'drop', 'line', 'ai', 'profile', 'day', 'cv', 'main'];
const MIME = { woff2: 'font/woff2', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml' };

const CSP = ["default-src 'none'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' blob: data:", "font-src 'self'",
  "connect-src 'self' blob: https://api.web3forms.com", "form-action 'none'", "base-uri 'none'"].join('; ');
const META = `<meta http-equiv="Content-Security-Policy" content="${CSP}">`;
// Read by hosts like Cloudflare Pages and Netlify. GitHub Pages ignores it, there the meta tag above does the work.
const HEADERS = `/*
  Content-Security-Policy: ${CSP}; frame-ancestors 'none'
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Robots-Tag: noindex, nofollow
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin
/a/*
  Cache-Control: public, max-age=31536000, immutable
/v/*
  Cache-Control: no-cache
`;

function ratio(b, ext) {
  let w, h;
  if (ext === 'webp') {
    const t = b.toString('latin1', 12, 16);
    if (t === 'VP8X') { w = b.readUIntLE(24, 3) + 1; h = b.readUIntLE(27, 3) + 1; }
    else if (t === 'VP8L') { const n = b.readUInt32LE(21); w = (n & 0x3fff) + 1; h = ((n >>> 14) & 0x3fff) + 1; }
    else if (t === 'VP8 ') { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
  } else if (ext === 'png') { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
  else if (ext === 'svg') { const m = b.toString().match(/viewBox="[\d.-]+[ ,]+[\d.-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/); if (m) [w, h] = [+m[1], +m[2]]; }
  return w && h ? +(w / h).toFixed(4) : null;
}

/** Makes everything in memory: {files: Map(path -> Buffer), warnings} */
export function make({ preview = false } = {}) {
  const files = new Map(), warnings = [];
  const add = (name, ext, data) => {
    const b = Buffer.from(data);
    if (preview) return `data:${MIME[ext]};base64,${b.toString('base64')}`;
    const p = `a/${name}.${createHash('sha256').update(b).digest('hex').slice(0, 10)}.${ext}`;
    files.set(p, b);
    return p;
  };

  const urls = {}, img = {}, font = {}, hand = {}; // file name -> address
  for (const [dir, into] of [['img', img], ['fonts', font], ['hand', hand]]) {
    const d = path.join(SRC, dir);
    for (const f of fs.existsSync(d) ? fs.readdirSync(d).sort() : []) {
      const ext = path.extname(f).slice(1), name = path.basename(f, '.' + ext);
      if (!MIME[ext]) continue;
      const b = fs.readFileSync(path.join(d, f)), src = add(name, ext, b);
      urls[f] = src;
      into[name] = dir === 'img' ? { src, ar: ratio(b, ext) } : { src };
    }
  }
  const join = (dir, list, ext) => list.map((n) => {
    const p = path.join(SRC, dir, `${n}.${ext}`);
    if (!fs.existsSync(p)) { warnings.push(`src/${dir}/${n}.${ext} is missing, skipped`); return ''; }
    return fs.readFileSync(p, 'utf8').trim() + '\n';
  });
  const css = join('css', CSS, 'css').join('').replace(/url\(\s*(["']?)([^"')#]+)\1\s*\)/g, (all, q, u) => {
    if (/^(data:|https?:)/.test(u)) { if (u.startsWith('http')) throw new Error('CSS may not load from another site: ' + u); return all; }
    const f = urls[path.basename(u)];
    if (!f) throw new Error('CSS asks for a file that is not in src/fonts or src/img: ' + u);
    return `url(${preview ? f : f.replace(/^a\//, '')})`;
  });
  const images = `(function(){var JJ=window.JJ=window.JJ||{},i=JJ.img=${JSON.stringify(img)};for(var k in i)i[k].src=new URL(i[k].src,document.baseURI).href;JJ.hand=${JSON.stringify(Object.keys(hand).sort().map((k) => hand[k].src))}.map(function(s){return{src:new URL(s,document.baseURI).href}})})();\n`;
  const js = images + join('js', JS, 'js').filter(Boolean).map((s) => s.replace(/;?\n$/, ';\n')).join('');

  const shellPath = path.join(SRC, 'shell.html');
  if (!fs.existsSync(shellPath)) { warnings.push('src/shell.html is missing, no page made'); return { files, warnings }; }
  let html = fs.readFileSync(shellPath, 'utf8');
  if (!html.includes('{{csp}}')) throw new Error('src/shell.html has no {{csp}}: the page would go out without its security policy.');
  if (!/<meta name="robots" content="noindex/.test(html)) throw new Error('src/shell.html has no noindex: the page is for invited people only.');

  const put = { csp: META };
  if (preview) {
    const safe = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
    const C = path.join(ROOT, 'content'), V = path.join(ROOT, 'v'), read = (p) => fs.readFileSync(p);
    if (!fs.existsSync(path.join(C, 'site.json'))) throw new Error('The preview needs content/. Run "node tools/vault.mjs unlock" first.');
    const type = (n) => (n.endsWith('.pdf') ? 'application/pdf' : MIME[path.extname(n).slice(1)] || 'application/octet-stream');
    const open = {
      site: JSON.parse(read(path.join(C, 'site.json'))), cv: JSON.parse(read(path.join(C, 'cv.json'))),
      files: Object.fromEntries(fs.readdirSync(path.join(C, 'files')).filter((n) => !n.startsWith('.')).map((n) => [n, `data:${type(n)};base64,${read(path.join(C, 'files', n)).toString('base64')}`])),
    };
    const vault = fs.existsSync(path.join(V, 'key.json')) ? Object.fromEntries(fs.readdirSync(V).map((n) => [n, read(path.join(V, n)).toString('base64')])) : null;
    put.csp = '';
    put.css = `<style>\n${css}</style>`;
    put.js = '';
    html = html.replace(/<link[^>]*rel="?preload[^>]*>\s*/g, '').replace(/<\/body>/i, () =>
      `<script>window.JJ_PREVIEW=${safe(open)};${vault ? `window.JJ_V=${safe(vault)};` : ''}</script>\n<script>\n${js.replace(/<(?=\/script|!--)/gi, '\\x3c')}</script>\n</body>`);
  } else {
    put.css = `<link rel="stylesheet" href="${add('app', 'css', css)}">`;
    put.js = `<script src="${add('app', 'js', js)}" defer></script>`;
    if (/<script(?![^>]*\bsrc=)[^>]*>|\son\w+=/i.test(html)) throw new Error('src/shell.html has an inline script: the security policy would stop it.');
  }
  html = html.replace(/\{\{(\w+)(?::([\w-]+))?\}\}/g, (all, k, n) => {
    const v = n ? { img, font }[k]?.[n]?.src : put[k];
    if (v === undefined) throw new Error(`src/shell.html: I do not know ${all}`);
    return v;
  });
  if (preview) return { files: new Map([['out/preview.html', Buffer.from(html)]]), warnings };
  files.set('index.html', Buffer.from(html));
  files.set('_headers', Buffer.from(HEADERS));
  return { files, warnings };
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const preview = process.argv.includes('--preview');
  const { files, warnings } = make({ preview });
  for (const w of warnings) console.warn('! ' + w);
  for (const [p, b] of files) {
    const to = path.join(ROOT, p);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (!fs.existsSync(to) || !fs.readFileSync(to).equals(b)) fs.writeFileSync(to, b);
  }
  if (!preview) for (const f of fs.existsSync(path.join(ROOT, 'a')) ? fs.readdirSync(path.join(ROOT, 'a')) : []) if (!files.has('a/' + f)) fs.rmSync(path.join(ROOT, 'a', f));
  const kb = (re) => Math.round([...files].filter(([p]) => re.test(p)).reduce((n, [, b]) => n + b.length, 0) / 1024);
  console.log(preview ? `out/preview.html, ${kb(/./)} KB. Private: do not commit or publish it.` : `Built: page ${kb(/html$/)} KB, script ${kb(/js$/)} KB, style ${kb(/css$/)} KB, fonts ${kb(/woff2$/)} KB, images ${kb(/webp|png|svg$/)} KB.`);
}
