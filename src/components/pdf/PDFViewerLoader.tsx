"use client";

import dynamic from "next/dynamic";

/**
 * PDF.js touches browser-only APIs when imported, so the viewer is loaded on
 * the client only, in its own chunk (keeps it out of the home page bundle).
 */
const PDFViewer = dynamic(() => import("./PDFViewer"), {
  ssr: false,
  loading: () => (
    <div className="bg-ink flex h-full items-center justify-center" role="status">
      <span className="label-mono text-paper/70">Loading viewer…</span>
    </div>
  ),
});

export function PDFViewerLoader() {
  return <PDFViewer />;
}
