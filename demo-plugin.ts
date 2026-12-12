import path from "node:path";
import type { Plugin } from "vite";

// In `--mode demo`, swap the Firebase-backed services for the in-memory demo ones in src/demo.
const SWAPS = ["storage", "auth", "firebase"];

export const demoServices = (): Plugin => ({
    name: "cala-demo-services",
    enforce: "pre",
    async resolveId(source, importer, options) {
        if (!importer || importer.includes(`${path.sep}src${path.sep}demo${path.sep}`)) return null;
        const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
        if (!resolved) return null;
        for (const name of SWAPS) {
            if (resolved.id.endsWith(path.join("src", "services", `${name}.ts`))) {
                return path.resolve(path.dirname(resolved.id), "..", "demo", `${name}.ts`);
            }
        }
        return null;
    },
});
