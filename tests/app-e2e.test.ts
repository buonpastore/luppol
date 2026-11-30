import { spawn, execSync, type ChildProcess } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { chromium, type Browser } from "playwright";

const URL = "http://localhost:4173";
let server: ChildProcess;
let browser: Browser;

beforeAll(async () => {
  execSync("npm run app:build", { stdio: "pipe" });
  server = spawn("npm", ["run", "app:preview"], { stdio: "pipe", detached: true });
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(URL)).ok) break; } catch { /* non ancora pronto */ }
    await new Promise((r) => setTimeout(r, 200));
  }
  browser = await chromium.launch();
}, 120_000);

afterAll(async () => {
  await browser?.close();
  if (server?.pid) process.kill(-server.pid);
});

describe("app luppol.it", () => {
  it("/diario accoglie i lettori del libro", async () => {
    const p = await browser.newPage();
    await p.goto(`${URL}/diario`);
    await expect(p.getByRole("heading", { level: 1 }).textContent()).resolves.toContain("Diario di cotta");
  });

  it("il calcolatore del priming accetta i numeri con la virgola", async () => {
    const p = await browser.newPage();
    await p.goto(`${URL}/calcolatori`);
    const box = p.getByTestId("priming");
    await box.getByLabel("Litri").fill("20");
    await box.getByLabel("Volumi di CO2").fill("2,5");
    await box.getByLabel("Temperatura massima di fermentazione (°C)").fill("20");
    await box.getByLabel("Zucchero").selectOption("saccarosio");
    const grams = Number((await box.getByTestId("risultato").textContent())!.replace(/[^\d]/g, ""));
    expect(Math.abs(grams - 129)).toBeLessThanOrEqual(2);
  });

  it("elenca i 47 stili e apre la scheda di uno stile", async () => {
    const p = await browser.newPage();
    await p.goto(`${URL}/stili`);
    await expect(p.getByTestId("stile").count()).resolves.toBe(47);
    await p.goto(`${URL}/stili/kolsch`);
    await expect(p.getByRole("heading", { level: 1 }).textContent()).resolves.toContain("Kölsch");
  });

  it("la pagina del libro descrive il diario e annuncia il quaderno di degustazione", async () => {
    const p = await browser.newPage();
    await p.goto(`${URL}/libro`);
    const text = await p.locator("main").textContent();
    expect(text).toContain("30 schede di cotta");
    expect(text).toContain("Quaderno di degustazione");
  });

  it("mostra il luppolo del libro nell'intestazione e nella pagina di benvenuto", async () => {
    const p = await browser.newPage();
    await p.goto(`${URL}/diario`);
    await expect(p.locator("header").getByRole("img", { name: "Cono di luppolo" }).count()).resolves.toBe(1);
    await expect(p.locator("main").getByRole("img", { name: "Cono di luppolo" }).count()).resolves.toBe(1);
  });

  it("ogni sezione spiega a cosa serve", async () => {
    const p = await browser.newPage();
    for (const path of ["/calcolatori", "/stili", "/stili/kolsch", "/tavola", "/libro"]) {
      await p.goto(`${URL}${path}`);
      const intro = await p.getByTestId("a-cosa-serve").first().textContent();
      expect(intro?.length, path).toBeGreaterThan(80);
    }
    await p.goto(`${URL}/calcolatori`);
    await expect(p.getByTestId("descrizione-calcolatore").count()).resolves.toBe(5);
  });
});
