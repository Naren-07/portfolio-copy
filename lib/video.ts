export function isDirectVideoUrl(url: string): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(url.trim());
}

export function buildEmbedAutoplayUrl(url: string): string {
  if (!url) return url;
  return url.includes("?") ? `${url}&autoplay=1` : `${url}?autoplay=1`;
}

