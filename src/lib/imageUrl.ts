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

const preloadedImages = new Map<string, HTMLImageElement>();

/**
 * Preloads and retains decoded Image instances in memory so route switches
 * render project thumbnails immediately without re-fetching or flicker.
 */
export function preloadImages(urls: (string | undefined)[]): void {
  if (typeof window === 'undefined') return;
  for (const raw of urls) {
    const normalized = normalizeImageUrl(raw);
    if (!normalized || preloadedImages.has(normalized)) continue;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.decoding = 'sync';
    img.src = normalized;
    preloadedImages.set(normalized, img);
  }
}
