// GitHub Pages non conosce le rotte dell'app: copiamo index.html nelle cartelle delle rotte
// (così /diario, aperto dal QR del libro, risponde subito) e come 404.html per le altre (es. /stili/kolsch).
import { copyFileSync, mkdirSync } from "node:fs";
const ROUTES = ["diario", "calcolatori", "stili", "tavola", "libro"];
for (const r of ROUTES) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${r}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
console.log(`postbuild: ${ROUTES.length} rotte + 404.html`);
