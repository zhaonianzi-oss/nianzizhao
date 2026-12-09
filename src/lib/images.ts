/** Return the small gallery asset for an artwork image, if one is available. */
export function artworkThumbnail(imagePath: string): string {
  const match = imagePath.match(/^(.*\/images\/)([^/]+?)(\.[^.]+)$/);
  if (!match) return imagePath;
  return `${match[1]}thumbs/${match[2]}.jpg`;
}
