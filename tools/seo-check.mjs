#!/usr/bin/env node
/**
 * Deterministischer SEO- und Qualitätscheck für die statische Website.
 * Keine Abhängigkeiten, nur Node.js. Aufruf:  node tools/seo-check.mjs
 *
 * Prüft für jede HTML-Seite:
 *  - <title> vorhanden, eindeutig, Länge
 *  - Meta-Description vorhanden, eindeutig, Länge
 *  - Canonical vorhanden, absolut, auf www.da-silva-invest.de, passend zum Pfad
 *  - genau eine <h1>, lang="de"
 *  - noindex nur auf erlaubten Seiten
 *  - JSON-LD ist gültiges JSON
 *  - <img> mit alt, width, height
 *  - interne Links und Anker zeigen auf existierende Dateien/IDs
 * Und global:
 *  - sitemap.xml enthält alle indexierbaren Seiten und keine noindex-/fehlenden Seiten
 *  - robots.txt blockiert nichts und verweist auf die Sitemap
 *
 * Exit-Code 1 bei Fehlern (nicht bei Warnungen).
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://www.da-silva-invest.de';
const NOINDEX_ALLOWED = new Set(['/impressum.html', '/datenschutz.html', '/404.html', '/danke/']);
const SKIP_DIRS = new Set(['.git', 'node_modules', 'docs', 'tools', 'tests', '.claude', '.github']);

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return SKIP_DIRS.has(name) ? [] : walk(full);
    return name.endsWith('.html') ? [full] : [];
  });
}

// Dateipfad -> öffentliche URL-Pfad (/foo/index.html -> /foo/)
function urlPath(file) {
  const rel = '/' + relative(ROOT, file).split('\\').join('/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
}

// Öffentlicher Pfad -> Datei (oder null)
function resolveFile(path) {
  const clean = decodeURIComponent(path.split('#')[0].split('?')[0]);
  const candidates = clean.endsWith('/')
    ? [join(ROOT, clean, 'index.html')]
    : [join(ROOT, clean), join(ROOT, clean, 'index.html')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) || null;
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(["'])(.*?)\\1`, 'is'));
  return m ? m[2] : null;
};

const pages = walk(ROOT).map((file) => {
  // HTML-Kommentare entfernen, damit TODO-Hinweise nicht als echte Elemente zählen
  const html = readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const path = urlPath(file);
  const ids = new Set([...html.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]));
  const robotsTag = html.match(/<meta[^>]+name=["']robots["'][^>]*>/i);
  const noindex = robotsTag ? /noindex/i.test(attr(robotsTag[0], 'content') || '') : false;
  return { file, path, html, ids, noindex };
});
const byPath = new Map(pages.map((p) => [p.path, p]));

// Keine Zeitzusagen zu Rückmeldung, Preisindikation oder Angebot (Verbindliches Ankaufsprofil, docs/growth/strategy.md)
const ZEITZUSAGEN = [
  /\b\d+\s*(Stunden|h)\b/i,
  /werktags/i,
  /innerhalb\s+(von\s+)?(weniger|wenigen|einiger|einigen|kurzer)\s+(Tage|Stunden|Zeit)/i,
  /binnen\s+(\d+|wenig|einig)/i,
  /(noch\s+heute|am\s+selben\s+Tag|am\s+gleichen\s+Tag)/i,
  /in\s+der\s+Regel\s+nach\s+wenigen/i,
];

const titles = new Map();
const descriptions = new Map();

for (const page of pages) {
  const { path, html } = page;

  if (!/<html[^>]+lang=["']de["']/i.test(html)) err(path, 'lang="de" fehlt am <html>-Element');

  for (const re of ZEITZUSAGEN) {
    const m = html.replace(/<[^>]+>/g, ' ').match(re);
    if (m) err(path, `Zeitzusage laut Ankaufsprofil nicht erlaubt: „${m[0]}“`);
  }

  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim().replace(/&amp;/g, '&');
  if (!title) err(path, '<title> fehlt');
  else {
    if (title.length > 75) warn(path, `Title ist ${title.length} Zeichen lang (Empfehlung ≤ 75)`);
    if (titles.has(title)) err(path, `Title doppelt (auch auf ${titles.get(title)})`);
    titles.set(title, path);
  }

  const descTag = html.match(/<meta[^>]+name=["']description["'][^>]*>/i);
  const desc = descTag ? attr(descTag[0], 'content') : null;
  if (!page.noindex) {
    if (!desc) err(path, 'Meta-Description fehlt');
    else {
      if (desc.length < 70 || desc.length > 170) warn(path, `Meta-Description ist ${desc.length} Zeichen lang (Empfehlung 70–170)`);
      if (descriptions.has(desc)) err(path, `Meta-Description doppelt (auch auf ${descriptions.get(desc)})`);
      descriptions.set(desc, path);
    }
  }

  const canonTag = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
  const canon = canonTag ? attr(canonTag[0], 'href') : null;
  if (!canon && path !== '/404.html' && path !== '/danke/') err(path, 'Canonical fehlt');
  if (canon) {
    if (!canon.startsWith(ORIGIN + '/')) err(path, `Canonical zeigt nicht auf ${ORIGIN}: ${canon}`);
    else if (canon.slice(ORIGIN.length) !== path) {
      err(path, `Canonical passt nicht zum Pfad: ${canon}`);
    }
  }

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) err(path, `${h1Count} <h1>-Überschriften gefunden (erwartet: 1)`);

  if (page.noindex && !NOINDEX_ALLOWED.has(path)) err(path, 'Unerwartetes noindex');

  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch (e) { err(path, `JSON-LD ungültig: ${e.message}`); }
  }

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    if (attr(tag, 'alt') === null) err(path, `<img> ohne alt: ${attr(tag, 'src')}`);
    if (!attr(tag, 'width') || !attr(tag, 'height')) warn(path, `<img> ohne width/height (Layout-Shift-Risiko): ${attr(tag, 'src')}`);
    const src = attr(tag, 'src');
    if (src && !/^(https?:|data:)/.test(src)) {
      const target = src.startsWith('/') ? src : posix.join(posix.dirname(path.endsWith('/') ? path + 'x' : path), src);
      if (!resolveFile(target)) err(path, `Bild nicht gefunden: ${src}`);
    }
  }

  // Lokale Stylesheets und Skripte müssen existieren (absolute Pfade wie /css/style.css)
  for (const m of html.matchAll(/<(?:link\b[^>]*\shref|script\b[^>]*\ssrc)=["']([^"']+)["']/gi)) {
    const ref = m[1];
    if (/^(https?:|data:|\/\/)/.test(ref) || ref.startsWith('/_vercel/')) continue;
    const base = path.endsWith('/') ? path + 'x' : path;
    const target = ref.startsWith('/') ? ref : posix.join(posix.dirname(base), ref);
    if (!resolveFile(target)) err(path, `Datei nicht gefunden: ${ref}`);
  }

  for (const m of html.matchAll(/<a\b[^>]*\shref=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) continue;
    if (href.startsWith('#CCM.')) continue; // CCM19-Widget-Link
    const [target, hash] = href.split('#');
    const base = path.endsWith('/') ? path + 'x' : path;
    const targetPath = target === '' ? path : (target.startsWith('/') ? target : posix.join(posix.dirname(base), target));
    const file = target === '' ? page.file : resolveFile(targetPath);
    if (!file) { err(path, `Defekter interner Link: ${href}`); continue; }
    if (hash) {
      const targetPage = pages.find((p) => p.file === file);
      if (targetPage && !targetPage.ids.has(hash)) err(path, `Anker #${hash} existiert nicht (Link: ${href})`);
    }
  }
}

// Sitemap
const sitemap = existsSync(join(ROOT, 'sitemap.xml')) ? readFileSync(join(ROOT, 'sitemap.xml'), 'utf8') : '';
if (!sitemap) err('sitemap.xml', 'fehlt');
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
for (const loc of locs) {
  if (!loc.startsWith(ORIGIN + '/')) { err('sitemap.xml', `Fremde URL: ${loc}`); continue; }
  const p = loc.slice(ORIGIN.length);
  const page = byPath.get(p);
  if (!page) err('sitemap.xml', `URL ohne Seite: ${loc}`);
  else if (page.noindex) err('sitemap.xml', `noindex-Seite in Sitemap: ${loc}`);
}
for (const page of pages) {
  if (page.noindex || page.path === '/404.html') continue;
  const loc = ORIGIN + page.path;
  if (!locs.includes(loc)) err('sitemap.xml', `Indexierbare Seite fehlt: ${loc}`);
}

// robots.txt
const robots = existsSync(join(ROOT, 'robots.txt')) ? readFileSync(join(ROOT, 'robots.txt'), 'utf8') : '';
if (!robots) err('robots.txt', 'fehlt');
if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) err('robots.txt', 'Disallow: / blockiert die gesamte Website');
if (!/Sitemap:\s*https:\/\/www\.da-silva-invest\.de\/sitemap\.xml/i.test(robots)) warn('robots.txt', 'Sitemap-Verweis fehlt');

console.log(`SEO-Check: ${pages.length} Seiten, ${locs.length} Sitemap-URLs geprüft.`);
warnings.forEach((w) => console.log(`  WARNUNG ${w}`));
errors.forEach((e) => console.log(`  FEHLER  ${e}`));
console.log(errors.length ? `✗ ${errors.length} Fehler, ${warnings.length} Warnungen` : `✓ Keine Fehler (${warnings.length} Warnungen)`);
process.exit(errors.length ? 1 : 0);
