// The status the Vite plugin injects at build time (see node/vite/lxrazielPlugin.ts).

export interface PageStatus {
  version: string;
  license: { valid: boolean; code: number; message: string; checkedAt: string };
  update: { updateAvailable: boolean; code: number; message: string; current: string; latest: string | null } | null;
}

declare global {
  const __APP_STATUS__: PageStatus;
}

export const pageStatus: PageStatus = __APP_STATUS__;
