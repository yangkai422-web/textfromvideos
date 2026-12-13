"use client";

import { useMemo, useState } from "react";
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
  text: string;
};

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

function formatCompactTime(raw: string): string {
  const clean = raw.trim().split(/[.,]/)[0] || "";
  const parts = clean.split(":");
  if (parts.length === 3) {
    const [hh, mm, ss] = parts;
    return hh === "00" ? `${mm}:${ss}` : `${Number(hh)}:${mm}:${ss}`;
  }
  return clean || "00:00";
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
        cues.push({ time: formatCompactTime(startRaw), text });
      }
    }
    if (cues.length > 0) return cues;
  }

  if (fallbackText?.trim()) {
    return fallbackText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => ({ time: "00:00", text: line }));
  }

  return [];
}

export function TranscriptResult({
  result,
  emptyLabel = "Paste a link above and your timestamped transcript lines will appear here.",
}: {
  result: TranscriptView | null;
  emptyLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  const cues = useMemo(
    () =>
      result ? parseSubtitleCues(result.srt || result.vtt, result.text) : [],
    [result],
  );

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

  const disabled = !result;

  return (
    <section
      className="overflow-hidden rounded-[10px] border border-line bg-card shadow-[0_1px_3px_rgba(20,22,26,0.04)]"
      aria-live="polite"
    >
      {/* Subtitle Editor Top Tab Bar */}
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
            onClick={() =>
              result &&
              downloadFile(
                "transcript.txt",
                result.text,
                "text/plain;charset=utf-8",
              )
            }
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
            onClick={() =>
              result &&
              downloadFile(
                "transcript.srt",
                result.srt || result.text,
                "application/x-subrip",
              )
            }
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
            onClick={() =>
              result &&
              downloadFile(
                "transcript.vtt",
                result.vtt || result.srt || result.text,
                "text/vtt;charset=utf-8",
              )
            }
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

      {/* Monospace Timestamp + Single-Line Text Rows */}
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
              <p className="text-ink">{cue.text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
