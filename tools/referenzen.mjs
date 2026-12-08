#!/usr/bin/env node
/**
 * Erzeugt die Referenz-Karten als statisches HTML aus data/referenzen.json.
 * Kein Framework, kein JavaScript im Browser nötig (gut für SEO und Ladezeit).
 *
 * In einer HTML-Seite wird zwischen diesen Markierungen ersetzt:
 *   <!-- REFERENZEN:START tags=mfh limit=3 -->  ...  <!-- REFERENZEN:END -->
 * tags   = optional, kommagetrennt; zeigt nur Referenzen mit mindestens einem dieser Tags
 * limit  = optional, maximale Anzahl Karten
 *
 * Aufruf:  node tools/referenzen.mjs          (Seiten aktualisieren)
 *          node tools/referenzen.mjs --check  (nur prüfen, Exit 1 wenn veraltet)
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = ['index.html', 'mehrfamilienhaus-verkaufen/index.html', 'geerbte-immobilie-verkaufen/index.html', 'mehrfamilienhaus-verkaufen-boeblingen/index.html', 'mehrfamilienhaus-verkaufen-reutlingen/index.html', 'vermietete-eigentumswohnung-verkaufen/index.html', 'immobilienankauf-stuttgart/index.html', 'sanierungsbeduerftige-immobilie-verkaufen/index.html'];
const check = process.argv.includes('--check');

const { referenzen } = JSON.parse(readFileSync(join(ROOT, 'data/referenzen.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Pflichtfelder und Datenschutz-Grundregeln prüfen
for (const r of referenzen) {
  for (const f of ['id', 'ort', 'objektart', 'beschreibung']) if (!r[f]) throw new Error(`Referenz ${r.id || '?'}: Feld "${f}" fehlt`);
  if (r.bild && !r.bild_alt) throw new Error(`Referenz ${r.id}: Bild ohne Alt-Text`);
  if (r.bild_credit && !r.bild_hinweis) throw new Error(`Referenz ${r.id}: Fremdbild ohne Hinweis „Symbolbild“`);
  if (/\d{5}|str\.|straße|€|euro/i.test(JSON.stringify([r.ort, r.objektart, r.eckdaten, r.beschreibung, r.bild]))) throw new Error(`Referenz ${r.id}: enthält möglicherweise Adresse oder Preis`);
}

const placeholder = `<div class="ref-card__media ref-card__media--placeholder" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 21V9l9-6 9 6v12M2 21h20M7 13h2M11 13h2M15 13h2M7 17h2M15 17h2M11 21v-4h2v4"/></svg></div>`;

function card(r) {
  const facts = (r.eckdaten || []).map((e) => `<li>${esc(e)}</li>`).join('');
  const hint = r.bild && r.bild_hinweis ? `<span class="ref-card__badge">${esc(r.bild_hinweis.split(',')[0])}</span>` : '';
  let credit = '';
  if (r.bild && r.bild_credit) {
    const [text, url] = r.bild_credit.split('|');
    credit = `<p class="ref-card__credit">${esc(r.bild_hinweis || '')}${r.bild_hinweis ? '. ' : ''}${url ? `<a href="${esc(url)}" rel="noopener" target="_blank">${esc(text)}</a>` : esc(text)}</p>`;
  }
  const media = r.bild
    ? `<div class="ref-card__mediawrap">${hint}<picture class="ref-card__media">
              <source type="image/webp" srcset="/images/referenzen/${r.bild}-600.webp 600w, /images/referenzen/${r.bild}-1200.webp 1200w" sizes="(max-width: 760px) 100vw, 380px">
              <img src="/images/referenzen/${r.bild}-1200.jpg" alt="${esc(r.bild_alt)}" width="1200" height="800" loading="lazy" decoding="async">
            </picture></div>`
    : placeholder;
  return `          <li class="ref-card">
            ${media}
            <div class="ref-card__body">
              <p class="ref-card__place">${esc(r.ort)}</p>
              <h3 class="ref-card__title">${esc(r.objektart)}</h3>
              <ul class="ref-card__facts">${facts}</ul>
              <p class="ref-card__text">${esc(r.beschreibung)}</p>
              ${credit}
            </div>
          </li>`;
}

let stale = false;
for (const page of PAGES) {
  const file = join(ROOT, page);
  if (!existsSync(file)) continue; // Seite (noch) nicht veröffentlicht
  const html = readFileSync(file, 'utf8');
  const out = html.replace(/(<!-- REFERENZEN:START([^>]*)-->)[\s\S]*?(\s*<!-- REFERENZEN:END -->)/g, (_, start, args, end) => {
    const tags = (args.match(/tags=([\w,-]+)/) || [])[1]?.split(',');
    const limit = Number((args.match(/limit=(\d+)/) || [])[1]) || Infinity;
    const list = referenzen.filter((r) => r.freigegeben && (!tags || r.tags.some((t) => tags.includes(t)))).slice(0, limit);
    return `${start}\n${list.map(card).join('\n')}${end}`;
  });
  if (out !== html) {
    stale = true;
    if (!check) { writeFileSync(file, out); console.log(`aktualisiert: ${page}`); }
  }
}
if (check) {
  console.log(stale ? '✗ Referenzen in HTML veraltet: node tools/referenzen.mjs ausführen' : '✓ Referenzen aktuell');
  process.exit(stale ? 1 : 0);
}
