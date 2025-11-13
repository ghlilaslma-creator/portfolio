/// <reference types="vite/client" />

// Optional: explicit ImportMetaEnv declaration if your editor still complains
interface ImportMetaEnv {
  readonly VITE_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
