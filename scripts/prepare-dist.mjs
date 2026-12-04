import { copyFileSync, mkdirSync, rmSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

// Keep the standalone stylesheet URL used by older CDN integrations.
copyFileSync(new URL("../src/legacy/styles.css", import.meta.url), new URL("styles.css", dist));
