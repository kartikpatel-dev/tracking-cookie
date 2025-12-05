// resources/js/env.d.ts (or src/env.d.ts)
/// <reference types="vite/client" />

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

interface ImportMetaEnv {
    readonly VITE_TOLGEE_API_URL: string;
    readonly VITE_TOLGEE_API_KEY: string;
    readonly VITE_APP_URL: string;
    // Add other environment variables as needed
}