import { defineConfig } from "@playwright/test";

const PORT = 3417;

export default defineConfig({
    testDir: "./e2e",
    timeout: 120_000,
    use: { baseURL: `http://localhost:${PORT}` },
    webServer: {
        command: `npx next dev -p ${PORT}`,
        // Waiting on a page (not just the port) makes the dev server compile it before the first test.
        url: `http://localhost:${PORT}/`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
        env: {
            NEXT_PUBLIC_DEMO_MODE: "true",
            NEXT_PUBLIC_SUPABASE_URL: "https://demo.supabase.co",
            NEXT_PUBLIC_SUPABASE_ANON_KEY: "demo",
        },
    },
});
