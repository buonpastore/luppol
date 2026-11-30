import { describe, expect, it } from "vitest";
import { apertura } from "../book/sections/apertura";
import { prontuario } from "../book/sections/prontuario";
import { stili } from "../book/sections/stili";
import { tavola } from "../book/sections/tavola";
import { schede } from "../book/sections/schede";
import { ricette } from "../book/sections/ricette";
import { chiusura } from "../book/sections/chiusura";
import { allPages } from "../book/sections";
import { quotes, recipes, styles } from "../shared/data";

describe("sezioni del libro", () => {
  it("hanno il numero di pagine previsto", async () => {
    expect((await apertura()).length).toBe(7);
    expect(prontuario().length).toBe(12);
    expect(stili().length).toBe(24);
    expect(tavola().length).toBe(7);
    expect(schede().length).toBe(80);
    expect(ricette().length).toBe(11);
    expect(chiusura().length).toBe(6);
  });

  it("il totale è pari e tra 170 e 200 pagine", async () => {
    const pages = await allPages();
    expect(pages.length % 2).toBe(0);
    expect(pages.length).toBeGreaterThanOrEqual(170);
    expect(pages.length).toBeLessThanOrEqual(200);
  });

  it("ogni pagina è una sola .page", async () => {
    for (const p of await allPages()) expect(p.match(/class="page[ "]/g)?.length).toBe(1);
  });

  it("la pagina del QR contiene il codice e l'indirizzo", async () => {
    const qr = (await apertura()).find((p) => p.includes("L'app gratuita del diario"))!;
    expect(qr).toContain("luppol.it/diario");
    expect(qr).toBeDefined();
    expect(qr).toMatch(/<svg/);
  });

  it("ogni pagina destra delle schede ha una frase diversa", () => {
    const right = schede().filter((_, i) => i % 2 === 1);
    right.forEach((p, i) => expect(p).toContain(quotes[i].text.replace(/&/g, "&amp;").replace(/</g, "&lt;")));
  });

  it("tutti gli stili e tutte le ricette compaiono", () => {
    const s = stili().join("");
    for (const st of styles) expect(s).toContain(st.name);
    const r = ricette().join("");
    for (const rc of recipes) expect(r).toContain(rc.name);
  });

  it("le pagine sono numerate in fondo", async () => {
    const pages = await allPages();
    expect(pages[10]).toContain('class="folio">11<');
  });
});

describe("pagine affiancate", () => {
  it("ogni scheda inizia su una pagina pari (a sinistra), così le due pagine si vedono insieme", async () => {
    const pages = await allPages();
    const first = pages.findIndex((p) => p.includes("Cotta n° 1 · ricetta"));
    expect((first + 1) % 2).toBe(0);
  });
});

describe("frontespizio", () => {
  it("ha il luppolo stilizzato", async () => {
    expect((await apertura())[0]).toContain('aria-label="Cono di luppolo"');
  });
});
