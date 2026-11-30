import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { printCss } from "./layout";
import { allPages } from "./sections";

export const htmlDoc = (body: string, css = printCss()) =>
  `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

/** Stampa le pagine in PDF. Si ferma se un contenuto sborda da una pagina (in stampa verrebbe tagliato). */
export async function renderPdf(pages: string[], outFile: string): Promise<string> {
  const file = resolve(outFile);
  mkdirSync(dirname(file), { recursive: true });
  const html = file.replace(/\.pdf$/, ".html");
  writeFileSync(html, htmlDoc(pages.join("\n")));
  const browser = await chromium.launch();
  try {
    const tab = await browser.newPage();
    await tab.goto(pathToFileURL(html).href);
    await tab.evaluate(() => document.fonts.ready);
    const over = await tab.evaluate(() => {
      const bad: string[] = [];
      document.querySelectorAll(".page").forEach((p, i) => {
        p.querySelectorAll<HTMLElement>(".body, .half, .quarter").forEach((el) => {
          if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
            bad.push(`pagina ${i + 1} (${el.className}: ${el.scrollHeight - el.clientHeight}px in più)`);
        });
      });
      return bad;
    });
    if (over.length) throw new Error(`Il testo sborda: ${over.join("; ")}`);
    await tab.pdf({ path: file, width: "7in", height: "10in", printBackground: true, preferCSSPageSize: true });
    return file;
  } finally {
    await browser.close();
  }
}

/** Quanto è piena ogni pagina (0–1): altezza occupata dal contenuto sull'altezza utile. */
export async function measureFill(pages: string[]): Promise<number[]> {
  const browser = await chromium.launch();
  try {
    const tab = await browser.newPage();
    const dir = resolve("out");
    mkdirSync(dir, { recursive: true });
    const html = join(dir, "misura.html");
    writeFileSync(html, htmlDoc(pages.join("\n")));
    await tab.goto(pathToFileURL(html).href);
    await tab.evaluate(() => document.fonts.ready);
    return await tab.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".page > .body")].map((body) => {
        const top = body.getBoundingClientRect().top;
        let bottom = top;
        body.querySelectorAll<HTMLElement>("*").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.height > 0 && r.width > 0) bottom = Math.max(bottom, r.bottom);
        });
        return (bottom - top) / body.clientHeight;
      }),
    );
  } finally {
    await browser.close();
  }
}

export async function buildInterior(outDir = "out"): Promise<{ pdf: string; pages: number }> {
  const pages = await allPages();
  const pdf = await renderPdf(pages, join(outDir, "interno.pdf"));
  return { pdf, pages: pages.length };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { pdf, pages } = await buildInterior();
  console.log(`Interno: ${pdf} (${pages} pagine)`);
}
