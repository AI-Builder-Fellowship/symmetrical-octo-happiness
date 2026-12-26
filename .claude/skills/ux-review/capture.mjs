// Screenshots every section of every page at phone, tablet and laptop widths.
// Usage: node capture.mjs <routes.json> <outDir>
// routes.json: { baseUrl, cookies?, widths?, pages: [{ name, path, note? }] }
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

// Playwright may be installed in frontend/ or at the repo root.
let chromium;
for (const base of [join(process.cwd(), 'frontend'), process.cwd()]) {
  try {
    const path = createRequire(join(base, 'noop.js')).resolve('playwright');
    const mod = await import(pathToFileURL(path).href);
    chromium = mod.chromium ?? mod.default?.chromium;
    if (chromium) break;
  } catch {
    /* try the next location */
  }
}
if (!chromium) {
  console.error('Playwright not found. Run: cd frontend && npm i -D playwright@1.49.1 && npx playwright install chromium');
  process.exit(1);
}

const [routesFile, outDir = 'docs/ux-review/shots'] = process.argv.slice(2);
if (!routesFile) {
  console.error('Usage: node capture.mjs <routes.json> <outDir>');
  process.exit(1);
}
const cfg = JSON.parse(readFileSync(routesFile, 'utf8'));
const widths = cfg.widths ?? [390, 768, 1280];
// Sections: explicit markers and semantic blocks. A block that contains
// smaller sections is split into them; header/nav/aside/footer stay whole.
// Direct children of <main> that hold none of these are captured as well.
const PRIMARY = '[data-ux-section],section,article,form,table,[role="dialog"],header,nav,aside,footer';
const SPLITTABLE = '[data-ux-section],section,article';
const WHOLE = ['HEADER', 'NAV', 'ASIDE', 'FOOTER'];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'section';
const index = ['# UX review screenshots', '', `Base URL: ${cfg.baseUrl}`, ''];

const browser = await chromium.launch();
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 }, deviceScaleFactor: 1 });
  // "value": "env:NAME" reads the cookie from an environment variable, so tokens stay out of git.
  const cookies = (cfg.cookies ?? []).map((c) => ({ ...c, value: c.value?.startsWith('env:') ? process.env[c.value.slice(4)] ?? '' : c.value }));
  if (cookies.length) await context.addCookies(cookies);
  const page = await context.newPage();
  for (const p of cfg.pages) {
    const dir = join(outDir, p.name, String(width));
    mkdirSync(dir, { recursive: true });
    await page.goto(new URL(p.path, cfg.baseUrl).toString(), { waitUntil: 'networkidle' }).catch(() => {});
    await page.waitForTimeout(800);
    await page.screenshot({ path: join(dir, '00-full.png'), fullPage: true });
    index.push(`## ${p.name} · ${width}px${p.note ? ` (${p.note})` : ''}`, '', `- \`${p.name}/${width}/00-full.png\` full page`);

    // Mark the blocks to capture inside the page, then screenshot each.
    const count = await page.evaluate(
      ({ PRIMARY, SPLITTABLE, WHOLE }) => {
        const ok = (el) => {
          const r = el.getBoundingClientRect();
          const st = getComputedStyle(el);
          return r.width > 0 && r.height >= 40 && st.display !== 'none' && st.visibility !== 'hidden';
        };
        let list = [...document.querySelectorAll(PRIMARY)].filter(ok);
        // Split: drop a container that holds smaller sections (unless it is header/nav/aside/footer).
        list = list.filter((el) => WHOLE.includes(el.tagName) || ![...el.querySelectorAll(SPLITTABLE)].some(ok));
        // De-duplicate: drop anything inside another kept block.
        list = list.filter((el) => !list.some((o) => o !== el && o.contains(el)));
        // Untagged blocks directly under <main>.
        const main = document.querySelector('main');
        if (main)
          for (const c of main.children)
            if (ok(c) && !list.some((o) => o === c || o.contains(c) || c.contains(o))) list.push(c);
        list.sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top);
        document.querySelectorAll('[data-ux-capture]').forEach((e) => e.removeAttribute('data-ux-capture'));
        list.forEach((el, i) => el.setAttribute('data-ux-capture', String(i)));
        return list.length;
      },
      { PRIMARY, SPLITTABLE, WHOLE }
    );
    const picked = [];
    for (let i = 0; i < count; i++) {
      const h = await page.$(`[data-ux-capture="${i}"]`);
      if (!h) continue;
      const info = await h.evaluate((el) => ({
        tag: el.tagName.toLowerCase(),
        heading: (el.getAttribute('data-ux-section') || el.querySelector('h1,h2,h3,legend,caption')?.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 60),
        top: el.getBoundingClientRect().top + window.scrollY,
      }));
      picked.push({ h, ...info });
    }
    picked.sort((a, b) => a.top - b.top);
    let n = 1;
    for (const s of picked) {
      const file = `${String(n).padStart(2, '0')}-${s.tag}${s.heading ? `-${slug(s.heading)}` : ''}.png`;
      try {
        await s.h.scrollIntoViewIfNeeded();
        await s.h.screenshot({ path: join(dir, file) });
        index.push(`- \`${p.name}/${width}/${file}\` ${s.tag}${s.heading ? `: ${s.heading}` : ''}`);
        n++;
      } catch {
        /* element detached or zero-size after scroll */
      }
    }
    index.push('');
    console.log(`${p.name} @ ${width}px: full page + ${n - 1} sections`);
  }
  await context.close();
}
await browser.close();
writeFileSync(join(outDir, 'index.md'), index.join('\n'));
console.log(`Index: ${join(outDir, 'index.md')}`);
