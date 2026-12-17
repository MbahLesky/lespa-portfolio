import { Download } from "lucide-react";

/** A link to a project's full-resolution image zip. */
export function DownloadButton({ download, name, compact = false }) {
  if (!download) return null;
  return (
    <a
      href={download.url}
      download
      className={`inline-flex items-center gap-2 rounded-lg border border-project-soft bg-project-faint font-mono text-xs uppercase tracking-wider text-project transition-colors duration-fast hover:border-project ${
        compact ? "px-3 py-2" : "px-5 py-3"
      }`}
      aria-label={`Download ${name} images, ${download.count} files, about ${download.sizeMB} MB`}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      <span>
        {compact ? "Zip" : "Download images"} · {download.sizeMB} MB
      </span>
    </a>
  );
}
