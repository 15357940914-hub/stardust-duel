// Stardust Duel build entry: copies the static game into out/ for serving.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), out, { recursive: true });
console.log("Stardust Duel built to out/ — open out/index.html in a desktop browser.");
