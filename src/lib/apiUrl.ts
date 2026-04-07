/**
 * Health URL из базового URL чата (`NEXT_PUBLIC_API_URL`).
 */
function chatUrlToHealthUrl(chatUrl: string): string {
  if (chatUrl.endsWith('/chat')) {
    return chatUrl.replace('/chat', '/health');
  }
  return `${chatUrl.replace(/\/$/, '')}/health`;
}

export function getVelvetSpaHealthUrl(): string | null {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) {
    return null;
  }
  return chatUrlToHealthUrl(base);
}

/** Один URL для health; массив для совместимости с циклом в LanguageContext. */
export function getVelvetSpaHealthUrls(): string[] {
  const u = getVelvetSpaHealthUrl();
  return u ? [u] : [];
}
