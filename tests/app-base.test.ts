import { execSync, spawn } from "node:child_process";
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("app sull'indirizzo di prova di GitHub", () => {
  it("con LUPPOL_BASE=/luppol/ i file dell'app puntano alla sottocartella", () => {
    execSync("npm run app:build", { stdio: "pipe", env: { ...process.env, LUPPOL_BASE: "/luppol/" } });
    const html = readFileSync("dist/diario/index.html", "utf8");
    expect(html).toMatch(/src="\/luppol\/assets\//);
    expect(readFileSync("dist/404.html", "utf8")).toMatch(/\/luppol\/assets\//);
  }, 120_000);

  it("senza impostazioni resta sulla radice, pronta per luppol.it", () => {
    execSync("npm run app:build", { stdio: "pipe" });
    expect(readFileSync("dist/index.html", "utf8")).toMatch(/src="\/assets\//);
  }, 120_000);

  it("le pagine si aprono anche dentro /luppol/", async () => {
    execSync("npm run app:build", { stdio: "pipe", env: { ...process.env, LUPPOL_BASE: "/luppol/" } });
    const server = spawn("npx", ["vite", "preview", "--config", "app/vite.config.ts", "--port", "4174", "--strictPort"], {
      stdio: "pipe", detached: true, env: { ...process.env, LUPPOL_BASE: "/luppol/" },
    });
    try {
      for (let i = 0; i < 50; i++) {
        try { if ((await fetch("http://localhost:4174/luppol/")).ok) break; } catch { /* non ancora pronto */ }
        await new Promise((r) => setTimeout(r, 200));
      }
      const browser = await chromium.launch();
      const p = await browser.newPage();
      await p.goto("http://localhost:4174/luppol/stili/kolsch");
      expect(await p.getByRole("heading", { level: 1 }).textContent()).toContain("Kölsch");
      await p.getByRole("link", { name: "Calcolatori" }).click();
      expect(p.url()).toBe("http://localhost:4174/luppol/calcolatori");
      await browser.close();
    } finally {
      process.kill(-server.pid!);
      execSync("npm run app:build", { stdio: "pipe" });
    }
  }, 120_000);
});
