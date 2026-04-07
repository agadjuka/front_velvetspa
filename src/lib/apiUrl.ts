/**
 * Health URL из базового URL чата (`NEXT_PUBLIC_API_URL`).
 * Примеры: …/chat → …/health ; …/chat/ → …/health
 */
function chatUrlToHealthUrl(chatUrl: string): string {
  const base = chatUrl.trim().replace(/\/+$/, '');
  if (base.endsWith('/chat')) {
    return `${base.slice(0, -'/chat'.length)}/health`;
  }
  return `${base}/health`;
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
