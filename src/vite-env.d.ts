/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** Google Analytics (index.html da yuklanadi) */
declare function gtag(...args: unknown[]): void;
