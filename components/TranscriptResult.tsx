"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { trackEvent } from "./track-event";

export type TranscriptView = {
  text: string;
  srt: string;
  vtt?: string;
  lang?: string;
  source?: "captions" | "asr";
};

type CueLine = {
  time: string;
  isoDuration: string;
  text: string;
};

type DownloadFormat = "txt" | "srt" | "vtt";

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(href);
}

function parseTimeParts(raw: string): { display: string; iso: string } {
  const clean = raw.trim().split(/[.,]/)[0] || "";
  const parts = clean.split(":").map((p) => Number(p) || 0);
  if (parts.length === 3) {
    const [hh, mm, ss] = parts;
    const display =
      hh === 0
        ? `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
        : `${hh}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
    const totalSec = hh * 3600 + mm * 60 + ss;
    return { display, iso: `PT${totalSec}S` };
  }
  return { display: clean || "00:00", iso: "PT0S" };
}

function parseSubtitleCues(srt?: string, fallbackText?: string): CueLine[] {
  if (srt && srt.includes("-->")) {
    const blocks = srt
      .replace(/\r\n/g, "\n")
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter(Boolean);

    const cues: CueLine[] = [];
    for (const block of blocks) {
      const lines = block
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      const timeIdx = lines.findIndex((l) => l.includes("-->"));
      if (timeIdx === -1) continue;
      const startRaw = lines[timeIdx].split("-->")[0] || "";
      const text = lines
        .slice(timeIdx + 1)
        .join(" ")
        .replace(/<[^>]+>/g, "")
        .trim();
      if (text) {
        const parsed = parseTimeParts(startRaw);
        cues.push({
          time: parsed.display,
          isoDuration: parsed.iso,
          text,
        });
      }
    }
    if (cues.length > 0) return cues;
  }

  if (fallbackText?.trim()) {
    return fallbackText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => ({ time: "00:00", isoDuration: "PT0S", text: line }));
  }

  return [];
}

export function TranscriptResult({
  result,
  status = "idle",
  progress = "Getting your transcript…",
  layout = "stacked",
  emptyLabel = "Paste a link above and your timestamped transcript lines will appear here.",
}: {
  result: TranscriptView | null;
  status?: "idle" | "loading" | "success" | "error";
  progress?: string;
  layout?: "stacked" | "workspace";
  emptyLabel?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const prevResultRef = useRef<TranscriptView | null>(null);

  const cues = useMemo(
    () =>
      result ? parseSubtitleCues(result.srt || result.vtt, result.text) : [],
    [result],
  );

  // Close download menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;

    function onDocMouseDown(event: MouseEvent) {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    function onDocKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onDocKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onDocKeyDown);
    };
  }, [menuOpen]);

  // On mobile workspace, scroll Transcript heading into view when a new result arrives without stealing focus
  useEffect(() => {
    if (
      layout === "workspace" &&
      result &&
      result !== prevResultRef.current &&
      window.innerWidth < 768
    ) {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      headingRef.current?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "nearest",
      });
    }
    prevResultRef.current = result;
  }, [layout, result]);

  async function onCopy() {
    if (!result?.text) return;
    try {
      await navigator.clipboard.writeText(result.text);
    } catch {
      return;
    }
    setCopied(true);
    trackEvent("copy_click");
    window.setTimeout(() => setCopied(false), 2000);
  }

  function onDownload(format: DownloadFormat) {
    if (!result) return;
    if (format === "txt") {
      downloadFile("transcript.txt", result.text, "text/plain;charset=utf-8");
    } else if (format === "srt") {
      downloadFile(
        "transcript.srt",
        result.srt || result.text,
        "application/x-subrip",
      );
    } else {
      downloadFile(
        "transcript.vtt",
        result.vtt || result.srt || result.text,
        "text/vtt;charset=utf-8",
      );
    }
    setMenuOpen(false);
    triggerRef.current?.focus();
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      if (!menuOpen && (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        setMenuOpen(true);
        window.requestAnimationFrame(() => itemRefs.current[0]?.focus());
      }
    }
  }

  function onMenuItemKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const count = 3;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      itemRefs.current[(index + 1) % count]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      itemRefs.current[(index - 1 + count) % count]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      itemRefs.current[count - 1]?.focus();
    } else if (event.key === "Tab") {
      setMenuOpen(false);
    }
  }

  if (layout === "workspace") {
    const sourceLabel =
      result?.source === "captions"
        ? "Captions"
        : result?.source === "asr"
          ? "Speech-to-text"
          : null;

    return (
      <section
        className="flex min-w-0 flex-col border-t border-line md:border-t-0 md:border-l"
        aria-labelledby="workspace-transcript-heading"
      >
        <div className="flex min-h-[50px] flex-wrap items-center justify-between gap-2 border-b border-line bg-accent-soft/75 px-4 py-2">
          <h2
            ref={headingRef}
            id="workspace-transcript-heading"
            className="text-sm font-bold text-ink"
          >
            Transcript
          </h2>

          {result ? (
            <div
              className="flex flex-wrap items-center gap-2"
              role="toolbar"
              aria-label="Transcript actions"
            >
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[8px] border border-line bg-card px-3 text-[13px] font-semibold text-ink transition-colors hover:border-line-strong hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 sm:min-h-[34px]"
              >
                {copied ? "Copied" : "Copy text"}
              </button>

              <div ref={menuContainerRef} className="relative">
                <button
                  ref={triggerRef}
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-controls="workspace-download-menu"
                  onClick={() => {
                    const next = !menuOpen;
                    setMenuOpen(next);
                    if (next) {
                      window.requestAnimationFrame(() =>
                        itemRefs.current[0]?.focus(),
                      );
                    }
                  }}
                  onKeyDown={onTriggerKeyDown}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-line bg-card px-3 text-[13px] font-semibold text-ink transition-colors hover:border-line-strong hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 sm:min-h-[34px]"
                >
                  <span>Download</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {menuOpen ? (
                  <div
                    id="workspace-download-menu"
                    role="menu"
                    aria-label="Download format"
                    className="absolute right-0 z-20 mt-1.5 min-w-[132px] rounded-[8px] border border-line bg-card p-1 shadow-[0_10px_24px_-12px_rgba(20,22,26,0.22)]"
                  >
                    {(
                      [
                        { id: "txt", label: "TXT", hint: "Plain text" },
                        { id: "srt", label: "SRT", hint: "Subtitles" },
                        { id: "vtt", label: "VTT", hint: "WebVTT" },
                      ] as const
                    ).map((item, idx) => (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        type="button"
                        role="menuitem"
                        onClick={() => onDownload(item.id)}
                        onKeyDown={(e) => onMenuItemKeyDown(e, idx)}
                        className="flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] px-2.5 py-1.5 text-left text-[13px] text-ink transition-colors hover:bg-accent-soft/70 focus-visible:bg-accent-soft focus-visible:outline-none sm:min-h-[34px]"
                      >
                        <span className="font-mono font-semibold">
                          {item.label}
                        </span>
                        <span className="text-xs text-muted">{item.hint}</span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <span className="text-xs text-muted" aria-live="polite">
              {status === "loading" ? "Working…" : "Waiting for a link"}
            </span>
          )}
        </div>

        {status === "loading" ? (
          <div
            className="flex min-h-[160px] flex-1 flex-col items-center justify-center px-6 py-8 text-center md:min-h-[240px]"
            role="status"
            aria-live="polite"
          >
            <p className="text-sm font-medium text-accent">{progress}</p>
          </div>
        ) : !result ? (
          <div className="flex min-h-[140px] flex-1 flex-col items-center justify-center px-6 py-8 text-center md:min-h-[240px]">
            <p className="text-[15px] font-semibold text-ink">
              Your transcript will appear here.
            </p>
            <p className="mt-1.5 text-[13px] text-muted">
              Paste a public link or try an example to see timestamps and export
              options.
            </p>
          </div>
        ) : (
          <>
            <ol className="max-h-[420px] flex-1 divide-y divide-line/80 overflow-y-auto overscroll-contain px-4">
              {cues.map((cue, idx) => (
                <li
                  key={`${cue.time}-${idx}`}
                  className="grid grid-cols-[54px_minmax(0,1fr)] items-baseline gap-3 py-3 text-[15px] leading-[1.65]"
                >
                  <time
                    dateTime={cue.isoDuration}
                    className="font-mono text-[13px] font-medium text-accent tabular-nums select-none"
                  >
                    {cue.time}
                  </time>
                  <span className="min-w-0 break-words text-ink">
                    {cue.text}
                  </span>
                </li>
              ))}
            </ol>
            <p
              className="border-t border-line px-4 py-2 text-xs text-muted"
              aria-live="polite"
            >
              {copied
                ? "Transcript text copied"
                : [
                    sourceLabel,
                    result.lang ? result.lang.toUpperCase() : null,
                    `${cues.length} ${cues.length === 1 ? "line" : "lines"}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
            </p>
          </>
        )}
      </section>
    );
  }

  // Default "stacked" layout preserved intact for /instagram-reels-transcript/
  const disabled = !result;

  return (
    <section
      className="overflow-hidden rounded-[10px] border border-line bg-card shadow-[0_1px_3px_rgba(20,22,26,0.04)]"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-background/60 px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span
            className={
              result
                ? "h-2 w-2 rounded-full bg-accent"
                : "h-2 w-2 rounded-full bg-line-strong"
            }
          />
          <span className="font-mono font-medium text-ink">Transcript</span>
          {result?.source ? (
            <span>
              · {result.source === "captions" ? "Captions" : "Speech-to-text"}
            </span>
          ) : null}
        </div>

        <div
          className="flex items-center gap-1.5"
          role="toolbar"
          aria-label="Transcript actions"
        >
          <button
            type="button"
            disabled={disabled}
            onClick={onCopy}
            className={
              disabled
                ? "rounded-[8px] border border-line bg-card px-2.5 py-1 text-xs font-medium text-muted/75"
                : "cursor-pointer rounded-[8px] bg-accent px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
            }
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onDownload("txt")}
            className={
              disabled
                ? "rounded-[8px] border border-line bg-card px-2.5 py-1 font-mono text-xs font-medium text-muted/75"
                : "cursor-pointer rounded-[8px] px-2.5 py-1 font-mono text-xs font-medium text-ink transition-colors hover:bg-line/70"
            }
          >
            TXT
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onDownload("srt")}
            className={
              disabled
                ? "rounded-[8px] border border-line bg-card px-2.5 py-1 font-mono text-xs font-medium text-muted/75"
                : "cursor-pointer rounded-[8px] px-2.5 py-1 font-mono text-xs font-medium text-ink transition-colors hover:bg-line/70"
            }
          >
            SRT
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onDownload("vtt")}
            className={
              disabled
                ? "rounded-[8px] border border-line bg-card px-2.5 py-1 font-mono text-xs font-medium text-muted/75"
                : "cursor-pointer rounded-[8px] px-2.5 py-1 font-mono text-xs font-medium text-ink transition-colors hover:bg-line/70"
            }
          >
            VTT
          </button>
        </div>
      </div>

      {!result ? (
        <div>
          <div className="divide-y divide-line/70 px-4 py-1 sm:px-5">
            <div className="grid grid-cols-[64px_1fr] items-baseline gap-4 py-3 text-[15px] text-muted">
              <span className="font-mono text-xs font-medium text-accent/70 tabular-nums">
                00:00
              </span>
              <span>{emptyLabel}</span>
            </div>
            <div className="grid grid-cols-[64px_1fr] items-baseline gap-4 py-3 text-[15px] text-muted">
              <span className="font-mono text-xs font-medium text-accent/70 tabular-nums">
                00:04
              </span>
              <span>
                Copy plain text or download TXT, SRT, and VTT from the tab bar
                above.
              </span>
            </div>
          </div>
          <div className="border-t border-line/70 bg-background/40 px-4 py-2 text-[13px] text-muted sm:px-5">
            Run one transcript to unlock export
          </div>
        </div>
      ) : (
        <div className="max-h-[440px] divide-y divide-line/70 overflow-y-auto overscroll-contain px-4 py-1 sm:px-5">
          {cues.map((cue, idx) => (
            <div
              key={`${cue.time}-${idx}`}
              className="grid grid-cols-[64px_1fr] items-baseline gap-4 py-2.5 text-[16px] leading-[1.65]"
            >
              <span className="font-mono text-xs font-medium text-accent tabular-nums select-none">
                {cue.time}
              </span>
              <p className="min-w-0 break-words text-ink">{cue.text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
