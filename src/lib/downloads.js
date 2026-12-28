/**
 * The files an app offers, each with the counted link its button uses.
 *
 * /download/<app>/<platform> notes the download and sends the visitor on to the
 * file, so the link stays the same from one version to the next. It is the link
 * to share: a link straight to the file is not counted.
 */
export function appDownloads(product) {
  const { release } = product;
  // An app that isn't out yet has no release, so nothing to download.
  if (!release) return [];
  const files = release.downloads ?? [{ platform: product.platform, size: release.size, file: release.file }];
  return files.map((d) => {
    const key = d.platform.toLowerCase();
    return { ...d, key, href: `/download/${product.slug}/${key}`, fileName: d.file.split("/").pop() };
  });
}
