"use client";

import { memo, Suspense, useEffect, useRef, useState } from "react";
import { Page } from "react-pdf";

interface PDFPageProps {
  pageNumber: number;
  width: number;
  /** height / width of the page, used for the placeholder before rendering. */
  aspectRatio: number;
  /** Scroll container used as the IntersectionObserver root. */
  root: HTMLElement | null;
  devicePixelRatio: number;
}

/**
 * A single PDF page that only renders its canvas while it is near the
 * viewport. Off-screen pages keep a correctly-sized placeholder so scrolling
 * and page positions stay stable (no layout shift) while memory stays low.
 */
function PDFPageImpl({ pageNumber, width, aspectRatio, root, devicePixelRatio }: PDFPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(pageNumber <= 2);
  const height = Math.round(width * aspectRatio);

  useEffect(() => {
    const el = ref.current;
    if (!el || !root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry?.isIntersecting ?? false),
      // Render one-and-a-half screens ahead/behind; release canvases beyond that.
      { root, rootMargin: "150% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [root]);

  return (
    <div
      ref={ref}
      data-pdf-page={pageNumber}
      role="region"
      aria-label={`Page ${pageNumber}`}
      className="relative mx-auto bg-white shadow-[0_10px_40px_-12px_rgb(0_0_0/0.45)]"
      style={{ width, height }}
    >
      {near ? (
        // Page rendering can suspend; this boundary keeps that local to the page
        // instead of hiding the whole viewer (which would reset the scroll position).
        <Suspense fallback={<PagePlaceholder pageNumber={pageNumber} />}>
          <Page
            pageNumber={pageNumber}
            width={width}
            devicePixelRatio={devicePixelRatio}
            renderAnnotationLayer={false}
            renderTextLayer
            loading={<PagePlaceholder pageNumber={pageNumber} />}
            error={<PagePlaceholder pageNumber={pageNumber} failed />}
          />
        </Suspense>
      ) : (
        <PagePlaceholder pageNumber={pageNumber} />
      )}
    </div>
  );
}

function PagePlaceholder({ pageNumber, failed }: { pageNumber: number; failed?: boolean }) {
  return (
    <div className="bg-stone absolute inset-0 flex items-center justify-center">
      <span className="label-mono text-muted">
        {failed ? `Page ${pageNumber} could not be displayed` : `Page ${pageNumber}`}
      </span>
    </div>
  );
}

export const PDFPage = memo(PDFPageImpl);
