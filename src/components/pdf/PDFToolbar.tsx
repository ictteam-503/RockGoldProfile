"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize,
  Minimize,
  MoveHorizontal,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { profilePdf } from "@/data/company";
import { cn } from "@/lib/utils";

interface PDFToolbarProps {
  currentPage: number;
  numPages: number;
  zoom: number;
  minZoom: number;
  maxZoom: number;
  isFullscreen: boolean;
  canFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (page: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitWidth: () => void;
  onToggleFullscreen: () => void;
}

function ToolButton({
  label,
  onClick,
  disabled,
  children,
  active,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        "text-paper inline-flex size-10 items-center justify-center transition-colors",
        "hover:bg-paper/10 disabled:pointer-events-none disabled:opacity-35",
        active && "bg-paper/15",
      )}
    >
      {children}
    </button>
  );
}

const linkClass =
  "text-paper hover:bg-paper/10 inline-flex h-10 items-center gap-2 px-2.5 font-mono text-[0.68rem] font-bold tracking-[0.1em] uppercase transition-colors";

export function PDFToolbar(props: PDFToolbarProps) {
  const { currentPage, numPages, zoom } = props;
  const [draft, setDraft] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = Number.parseInt(draft ?? "", 10);
    if (Number.isFinite(n)) props.onGoTo(Math.min(Math.max(n, 1), numPages));
    setDraft(null);
  };

  return (
    <div
      role="toolbar"
      aria-label="PDF viewer controls"
      className="bg-ink text-paper border-paper/10 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b px-2 py-1 sm:px-3"
    >
      {/* Page navigation */}
      <div className="flex items-center">
        <ToolButton label="Previous page" onClick={props.onPrev} disabled={currentPage <= 1}>
          <ChevronLeft className="size-5" />
        </ToolButton>
        <form onSubmit={submit} className="flex items-center gap-1.5 font-mono text-xs">
          <label htmlFor="pdf-page-input" className="sr-only">
            Current page
          </label>
          <input
            id="pdf-page-input"
            inputMode="numeric"
            pattern="[0-9]*"
            value={draft ?? String(currentPage)}
            onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
            onFocus={(e) => e.currentTarget.select()}
            onBlur={submit}
            className="bg-paper/10 focus:bg-paper/20 h-8 w-10 text-center text-sm tabular-nums outline-none"
          />
          <span className="text-paper/70 whitespace-nowrap" aria-live="polite">
            / {numPages || "–"}
          </span>
        </form>
        <ToolButton label="Next page" onClick={props.onNext} disabled={currentPage >= numPages}>
          <ChevronRight className="size-5" />
        </ToolButton>
      </div>

      {/* Zoom */}
      <div className="flex items-center">
        <ToolButton label="Zoom out" onClick={props.onZoomOut} disabled={zoom <= props.minZoom}>
          <ZoomOut className="size-5" />
        </ToolButton>
        <span
          className="text-paper/80 w-12 text-center font-mono text-xs tabular-nums"
          aria-live="polite"
        >
          {Math.round(zoom * 100)}%
        </span>
        <ToolButton label="Zoom in" onClick={props.onZoomIn} disabled={zoom >= props.maxZoom}>
          <ZoomIn className="size-5" />
        </ToolButton>
        <ToolButton label="Fit to width" onClick={props.onFitWidth} active={zoom === 1}>
          <MoveHorizontal className="size-5" />
        </ToolButton>
        {props.canFullscreen ? (
          <ToolButton
            label={props.isFullscreen ? "Exit full screen" : "Full screen"}
            onClick={props.onToggleFullscreen}
          >
            {props.isFullscreen ? <Minimize className="size-5" /> : <Maximize className="size-5" />}
          </ToolButton>
        ) : null}
      </div>

      {/* File actions */}
      <div className="flex items-center">
        <a href={profilePdf.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <ExternalLink aria-hidden className="size-4" />
          <span className="hidden md:inline">Open in new tab</span>
          <span className="sr-only md:hidden">Open PDF in a new tab</span>
        </a>
        <a
          href={profilePdf.href}
          download={profilePdf.downloadName}
          className={cn(linkClass, "bg-brand hover:bg-brand-light")}
        >
          <Download aria-hidden className="size-4" />
          <span className="hidden sm:inline">Download</span>
          <span className="sr-only sm:hidden">Download PDF</span>
        </a>
      </div>
    </div>
  );
}
