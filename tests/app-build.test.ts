import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";

beforeAll(() => {
  execSync("npm run app:build", { stdio: "pipe" });
}, 120_000);

describe("build dell'app", () => {
  it("produce la home e la pagina /diario aperta dal QR", () => {
    expect(existsSync("dist/index.html")).toBe(true);
    expect(existsSync("dist/diario/index.html")).toBe(true);
  });
  it("ha una pagina 404 che carica comunque l'app", () => {
    expect(readFileSync("dist/404.html", "utf8")).toContain('id="root"');
  });
  it("mantiene il dominio luppol.it su GitHub Pages", () => {
    expect(readFileSync("dist/CNAME", "utf8").trim()).toBe("luppol.it");
  });

  it("usa il luppolo del libro come icona del sito", () => {
    expect(readFileSync("dist/favicon.svg", "utf8")).toContain('aria-label="Cono di luppolo"');
    expect(readFileSync("dist/index.html", "utf8")).toMatch(/rel="icon"[^>]*favicon\.svg/);
  });
});
