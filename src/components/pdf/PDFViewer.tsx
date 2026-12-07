"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Document, pdfjs } from "react-pdf";
import type { PDFDocumentProxy } from "pdfjs-dist";
import "react-pdf/dist/Page/TextLayer.css";
import { profilePdf } from "@/data/company";
import { PDFPage } from "./PDFPage";
import { PDFToolbar } from "./PDFToolbar";
import { PDFFallback } from "./PDFFallback";

// The worker must be configured in the same module that renders <Document>,
// and must come from the pdfjs-dist version bundled with react-pdf.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
const MIN_ZOOM = ZOOM_STEPS[0]!;
const MAX_ZOOM = ZOOM_STEPS[ZOOM_STEPS.length - 1]!;
const PAGE_GAP = 24;
/** Never render wider than this at 100% so pages stay readable on big screens. */
const MAX_FIT_WIDTH = 1400;

export default function PDFViewer() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [scrollEl, setScrollEl] = useState<HTMLDivElement | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [aspectRatio, setAspectRatio] = useState(9 / 16);
  const [containerWidth, setContainerWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  // This component never renders on the server (loaded with ssr: false), so
  // browser globals are safe in lazy initialisers.
  const [canFullscreen] = useState(() => Boolean(document.fullscreenEnabled));
  const [failed, setFailed] = useState(false);
  // Cap at 2x: sharper on retina without exhausting memory on phones.
  const [dpr] = useState(() => Math.min(window.devicePixelRatio || 1, 2));
  const currentPageRef = useRef(1);
  /** Page requested via the toolbar/keyboard, until the reader scrolls manually. */
  const targetPageRef = useRef<number | null>(null);

  // Measure the scroll container so pages fit its width.
  useEffect(() => {
    if (!scrollEl) return;
    const ro = new ResizeObserver(([entry]) => {
      // Ignore transient 0px measurements (e.g. a hidden tab) so pages and the
      // reading position are not thrown away.
      const width = entry?.contentRect.width ?? 0;
      if (width > 0) setContainerWidth(width);
    });
    ro.observe(scrollEl);
    return () => ro.disconnect();
  }, [scrollEl]);

  useEffect(() => {
    const onChange = () => setIsFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const horizontalPadding = containerWidth < 640 ? 12 : 32;
  const fitWidth = Math.max(0, Math.min(containerWidth - horizontalPadding * 2, MAX_FIT_WIDTH));
  const pageWidth = Math.floor(fitWidth * zoom);

  // Track the page closest to the centre of the viewport.
  useEffect(() => {
    if (!scrollEl || !numPages) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = scrollEl.getBoundingClientRect();
      const mid = box.top + box.height / 3;
      let best = 0;
      let bestDist = Infinity;
      scrollEl.querySelectorAll<HTMLElement>("[data-pdf-page]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const dist =
          r.top <= mid && r.bottom >= mid
            ? 0
            : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
        if (dist < bestDist) {
          bestDist = dist;
          best = Number(el.dataset.pdfPage);
        }
      });
      if (!best) return;
      // The last pages can't reach the reading line when scrolled to the end.
      const atEnd = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2;
      if (atEnd && scrollEl.scrollTop > 0) {
        const target = targetPageRef.current;
        best = target && target >= best ? target : numPages;
      }
      currentPageRef.current = best;
      setCurrentPage(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const clearTarget = () => {
      targetPageRef.current = null;
    };
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    scrollEl.addEventListener("wheel", clearTarget, { passive: true });
    scrollEl.addEventListener("touchstart", clearTarget, { passive: true });
    update();
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      scrollEl.removeEventListener("wheel", clearTarget);
      scrollEl.removeEventListener("touchstart", clearTarget);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scrollEl, numPages]);

  const goToPage = useCallback(
    (page: number, behavior: ScrollBehavior = "smooth") => {
      if (!scrollEl) return;
      const el = scrollEl.querySelector<HTMLElement>(`[data-pdf-page="${page}"]`);
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollEl.scrollTo({ top: el.offsetTop - PAGE_GAP, behavior: reduce ? "auto" : behavior });
      targetPageRef.current = page;
      currentPageRef.current = page;
      setCurrentPage(page);
    },
    [scrollEl],
  );

  // Keep the same page in view when the zoom level or container size changes.
  // Compare against the last laid-out width so re-running this effect for any
  // other reason never moves the reader.
  const laidOutWidth = useRef(0);
  useLayoutEffect(() => {
    if (!numPages || pageWidth === laidOutWidth.current) return;
    const isFirstLayout = laidOutWidth.current === 0;
    laidOutWidth.current = pageWidth;
    if (!isFirstLayout) goToPage(currentPageRef.current, "auto");
  }, [pageWidth, numPages, goToPage]);

  const zoomIn = () => setZoom((z) => ZOOM_STEPS.find((s) => s > z + 0.001) ?? MAX_ZOOM);
  const zoomOut = () =>
    setZoom((z) => [...ZOOM_STEPS].reverse().find((s) => s < z - 0.001) ?? MIN_ZOOM);
  const fitToWidth = () => setZoom(1);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await rootRef.current?.requestFullscreen();
    } catch {
      /* Full screen can be refused by the browser; the viewer still works. */
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === "INPUT" || e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        goToPage(Math.min(currentPage + 1, numPages));
        break;
      case "ArrowLeft":
        e.preventDefault();
        goToPage(Math.max(currentPage - 1, 1));
        break;
      case "+":
      case "=":
        e.preventDefault();
        zoomIn();
        break;
      case "-":
        e.preventDefault();
        zoomOut();
        break;
      case "0":
        e.preventDefault();
        fitToWidth();
        break;
    }
  };

  const onLoadSuccess = async (pdf: PDFDocumentProxy) => {
    setNumPages(pdf.numPages);
    try {
      const first = await pdf.getPage(1);
      const vp = first.getViewport({ scale: 1 });
      setAspectRatio(vp.height / vp.width);
    } catch {
      /* keep default 16:9 */
    }
  };

  if (failed) return <PDFFallback />;

  return (
    <div ref={rootRef} onKeyDown={onKeyDown} className="bg-ink/95 flex h-full min-h-0 flex-col">
      <PDFToolbar
        currentPage={currentPage}
        numPages={numPages}
        zoom={zoom}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        isFullscreen={isFullscreen}
        canFullscreen={canFullscreen}
        onPrev={() => goToPage(Math.max(currentPage - 1, 1))}
        onNext={() => goToPage(Math.min(currentPage + 1, numPages))}
        onGoTo={(p) => goToPage(p)}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onFitWidth={fitToWidth}
        onToggleFullscreen={toggleFullscreen}
      />
      <div
        ref={setScrollEl}
        tabIndex={0}
        aria-label={`Company profile document, ${numPages || profilePdf.pages} pages. Use arrow keys to change page.`}
        className="relative min-h-0 flex-1 overflow-auto overscroll-contain bg-[#2a2a2a] focus-visible:outline-offset-[-4px]"
        style={{ paddingInline: horizontalPadding }}
      >
        <Document
          file={profilePdf.href}
          onLoadSuccess={onLoadSuccess}
          onLoadError={() => setFailed(true)}
          onSourceError={() => setFailed(true)}
          loading={<ViewerLoading />}
          error={<PDFFallback />}
          className="flex w-max min-w-full flex-col items-center"
        >
          {pageWidth > 0
            ? Array.from({ length: numPages }, (_, i) => (
                <div
                  key={i + 1}
                  style={{ paddingTop: PAGE_GAP, paddingBottom: i === numPages - 1 ? PAGE_GAP : 0 }}
                >
                  <PDFPage
                    pageNumber={i + 1}
                    width={pageWidth}
                    aspectRatio={aspectRatio}
                    root={scrollEl}
                    devicePixelRatio={dpr}
                  />
                </div>
              ))
            : null}
        </Document>
      </div>
    </div>
  );
}

function ViewerLoading() {
  return (
    <div className="flex h-[60vh] w-full flex-col items-center justify-center gap-4" role="status">
      <span className="border-paper/20 border-t-paper size-10 animate-spin rounded-full border-2" />
      <span className="label-mono text-paper/70">Loading company profile…</span>
    </div>
  );
}
