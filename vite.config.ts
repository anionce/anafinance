import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { demoServices } from "./demo-plugin.ts";

// `--mode demo` builds the public demo: fictional data in memory, no Firebase or login.
export default defineConfig(({ mode }) => ({
    plugins: mode === "demo" ? [react(), demoServices()] : [react()],
    envDir: process.env.VITEST ? false : undefined,
    server: {
        headers: {
            "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
        },
    },
    test: {
        environment: "jsdom",
        setupFiles: ["./src/test/setup.ts"],
        execArgv: ["--no-experimental-webstorage"],
    },
}));
