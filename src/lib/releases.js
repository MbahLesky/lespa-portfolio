/**
 * The latest published release of an app, from GitHub.
 *
 * Refreshed hourly. `downloadUrl` always points at the newest release, so the
 * button still works if GitHub can't be reached; only the version details are
 * left out.
 */
export async function getLatestRelease({ repo, apkName }) {
  const downloadUrl = `https://github.com/${repo}/releases/latest/download/${apkName}`;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { downloadUrl };
    const release = await response.json();
    const apk = release.assets?.find((asset) => asset.name === apkName);
    if (!apk) return { downloadUrl };
    return {
      downloadUrl,
      version: release.tag_name.replace(/^v/, ""),
      publishedAt: release.published_at,
      sizeMB: Math.round(apk.size / 1e6),
      // The release notes' bullet points, without their Markdown emphasis.
      notes: (release.body ?? "")
        .split(/\r?\n/)
        .filter((line) => /^[-*] /.test(line))
        .map((line) => line.slice(2).replace(/\*\*|`/g, "").trim()),
    };
  } catch {
    return { downloadUrl };
  }
}
