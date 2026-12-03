// Garante que toda imagem citada em data/curatedWorks.ts existe em /public/portfolio (zero 404).
import { readFileSync, existsSync } from "node:fs";

const src = readFileSync(new URL("../data/curatedWorks.ts", import.meta.url), "utf8");
const files = [...new Set([...src.matchAll(/asset\(\s*"([^"]+)"/g)].map((m) => m[1]))];
const missing = files.filter((f) => !existsSync(new URL(`../public/portfolio/${f}`, import.meta.url)));

if (missing.length) {
  console.error(`✗ ${missing.length} imagem(ns) não encontrada(s) em public/portfolio:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
console.log(`✓ ${files.length} imagens verificadas em public/portfolio — nenhuma quebrada.`);
