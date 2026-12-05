// Antes de publicar: fuera las fotos que no están en el repositorio y fuera de los buscadores.
import { execSync } from "node:child_process";
import { copyFileSync, rmSync, writeFileSync } from "node:fs";

const raiz = new URL("../../", import.meta.url).pathname;
const sueltas = execSync("git ls-files --others assets", { cwd: raiz }).toString().split("\n").filter(Boolean);
for (const f of sueltas) rmSync(new URL("./dist/" + f, import.meta.url), { force: true });
// El icono de pestaña de la asociación, en lugar del de Storybook.
copyFileSync(new URL("./assets/favicon-orejas.svg", "file://" + raiz), new URL("./dist/favicon.svg", import.meta.url));
writeFileSync(new URL("./dist/_headers", import.meta.url), "/*\n  X-Robots-Tag: noindex\n");
console.log("Excluidas:", sueltas.join(", ") || "ninguna");
