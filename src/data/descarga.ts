// Generado por scripts/sync-release.mjs: no lo edites a mano.
// Copia el ultimo Release de pinolrent/pinolrent-app (version, apk, ipa).
export type Descarga = {
  /** Version publicada, sin la v del tag. */
  version: string;
  /** Release del que salen los enlaces. */
  release: string;
  apk: { url: string; mb: number };
  /** null mientras el Release no traiga el ipa. */
  ipa: { url: string; mb: number } | null;
};

export const descarga: Descarga = {
  "version": "1.1.2",
  "release": "https://github.com/pinolrent/pinolrent-app/releases/tag/v1.1.2",
  "apk": {
    "url": "https://github.com/pinolrent/pinolrent-app/releases/download/v1.1.2/pinolrent-1.1.2.apk",
    "mb": 94
  },
  "ipa": null
};
