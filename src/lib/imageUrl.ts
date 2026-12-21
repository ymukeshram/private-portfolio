/**
 * Converts a Google Drive share/view/open/uc URL into a direct thumbnail image URL.
 * Returns other image URLs unchanged.
 */
export function normalizeImageUrl(rawUrl?: string): string {
  const url = (rawUrl || '').trim();
  if (!url) return '';

  const patterns = [
    /https?:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/,
    /https?:\/\/drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*\bid=([a-zA-Z0-9_-]+)/,
  ];

  for (const re of patterns) {
    const match = url.match(re);
    if (match?.[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`;
    }
  }

  return url;
}
