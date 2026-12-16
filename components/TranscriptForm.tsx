"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "./track-event";
import { TranscriptResult, type TranscriptView } from "./TranscriptResult";

type ApiError = {
  error?: string;
  code?: string;
};

type TranscriptFormProps = {
  layout?: "stacked" | "workspace";
  placeholder?: string;
  emptyError?: string;
  inputLabel?: string;
  exampleUrl?: string;
  exampleLabel?: string;
};

export function TranscriptForm({
  layout = "stacked",
  placeholder = "Paste a TikTok or Reels link",
  emptyError = "Paste a TikTok or Instagram Reels URL first.",
  inputLabel = "Video link",
  exampleUrl = "https://www.tiktok.com/t/ZPLE1vFWb/",
  exampleLabel = "Try an example",
}: TranscriptFormProps = {}) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [progress, setProgress] = useState("Getting your transcript…");
  const [result, setResult] = useState<TranscriptView | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submitUrl(rawUrl: string) {
    if (status === "loading") return;

    const trimmed = rawUrl.trim();
    if (!trimmed) {
      setStatus("error");
      setError(emptyError);
      return;
    }

    setStatus("loading");
    setError(null);
    setResult(null);
    setProgress("Fetching captions or transcribing audio…");
    trackEvent("transcribe_start");

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 95_000);

    try {
      const response = await fetch("/api/transcribe/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
        signal: controller.signal,
      });
      const data = (await response.json()) as TranscriptView & ApiError;
      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong while getting this transcript.",
        );
      }
      setResult({
        text: data.text,
        srt: data.srt,
        vtt: data.vtt,
        lang: data.lang,
        source: data.source,
      });
      setStatus("success");
      trackEvent("transcribe_success", {
        source: data.source,
        lang: data.lang,
      });
    } catch (cause) {
      const timedOut =
        cause instanceof DOMException && cause.name === "AbortError";
      setStatus("error");
      setError(
        timedOut
          ? "Processing timed out. Please try again."
          : cause instanceof Error
            ? cause.message
            : "Something went wrong while getting this transcript. Please try again.",
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitUrl(url);
  }

  function onTryExample() {
    if (status === "loading") return;
    setUrl(exampleUrl);
    void submitUrl(exampleUrl);
  }

  if (layout === "workspace") {
    return (
      <div className="grid grid-cols-1 overflow-hidden rounded-[10px] border border-line bg-card shadow-[0_12px_28px_-24px_rgba(20,83,45,0.35)] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section
          className="flex min-w-0 flex-col"
          aria-labelledby="workspace-source-heading"
        >
          <div className="flex min-h-[50px] items-center justify-between border-b border-line bg-accent-soft/75 px-4 py-2">
            <h2
              id="workspace-source-heading"
              className="text-sm font-bold text-ink"
            >
              Source
            </h2>
          </div>

          <form onSubmit={onSubmit} className="grid gap-3 p-4">
            <label
              htmlFor="video-url"
              className="text-[13px] font-semibold text-ink"
            >
              {inputLabel}
            </label>

            <div className="relative flex items-center">
              <input
                id="video-url"
                name="url"
                type="url"
                inputMode="url"
                autoComplete="off"
                placeholder={placeholder}
                aria-describedby="workspace-limits"
                aria-invalid={status === "error" ? true : undefined}
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setError(null);
                  }
                }}
                className="min-h-[44px] w-full min-w-0 rounded-[8px] border border-line bg-card pr-9 pl-3 text-[16px] text-ink outline-none transition-colors placeholder:text-muted/80 focus:border-accent focus:ring-2 focus:ring-accent/15"
              />
              {url ? (
                <button
                  type="button"
                  onClick={() => {
                    setUrl("");
                    setError(null);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-label="Clear link"
                  className="absolute right-1.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] text-muted transition-colors hover:bg-line/70 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-accent px-4 text-[15px] font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-80"
            >
              {status === "loading" ? (
                <>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                    className="animate-spin"
                  >
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  <span>Working…</span>
                </>
              ) : (
                <span>Get transcript</span>
              )}
            </button>

            <div className="flex items-center">
              <button
                type="button"
                onClick={onTryExample}
                disabled={status === "loading"}
                className="inline-flex min-h-[44px] cursor-pointer items-center text-[13px] font-semibold text-accent underline decoration-accent/45 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-60 sm:min-h-[32px]"
              >
                {exampleLabel}
              </button>
            </div>

            {status === "error" && error ? (
              <p
                className="rounded-[8px] border border-danger/25 bg-danger-soft px-3 py-2 text-[13px] leading-5 text-danger"
                role="alert"
              >
                {error}
              </p>
            ) : null}
          </form>

          <p
            id="workspace-limits"
            className="mt-auto border-t border-line px-4 py-3 text-xs leading-5 text-muted"
          >
            Public TikTok &amp; Instagram Reels · Up to 3 minutes per clip
            <br />3 new transcripts per day per IP · No sign-up
          </p>
        </section>

        <TranscriptResult
          layout="workspace"
          result={result}
          status={status}
          progress={progress}
        />
      </div>
    );
  }

  // Default "stacked" layout preserved intact for /instagram-reels-transcript/
  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-2xl">
        <form onSubmit={onSubmit}>
          <label htmlFor="video-url" className="sr-only">
            {inputLabel}
          </label>
          <div className="flex flex-col gap-2 rounded-[10px] border border-line-strong bg-card p-2 shadow-[0_2px_10px_-4px_rgba(20,22,26,0.08)] transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15 sm:flex-row sm:items-center">
            <div className="relative flex flex-1 items-center">
              <input
                id="video-url"
                name="url"
                type="url"
                inputMode="url"
                autoComplete="off"
                placeholder={placeholder}
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setError(null);
                  }
                }}
                className="min-h-[48px] w-full rounded-[8px] bg-transparent pr-9 pl-3.5 text-[16px] text-ink outline-none placeholder:text-muted/70 sm:min-h-[44px]"
              />
              {url ? (
                <button
                  type="button"
                  onClick={() => {
                    setUrl("");
                    setError(null);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-label="Clear link"
                  className="absolute right-1.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[8px] text-muted transition-colors hover:bg-line/70 hover:text-ink"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-accent px-5 text-[15px] font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-80 sm:min-h-[44px] sm:w-auto sm:min-w-[148px]"
            >
              {status === "loading" ? (
                <>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                    className="animate-spin"
                  >
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  <span>Working…</span>
                </>
              ) : (
                <span>Get transcript</span>
              )}
            </button>
          </div>
        </form>

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13px] text-muted">
          <span>3 free new transcripts / IP / UTC day · Up to 3 min</span>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <button
            type="button"
            onClick={onTryExample}
            disabled={status === "loading"}
            className="cursor-pointer font-medium text-accent underline decoration-accent/45 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent-hover disabled:opacity-60"
          >
            {exampleLabel}
          </button>
        </div>

        {status === "loading" ? (
          <p className="mt-3 text-center text-sm text-accent" role="status">
            {progress}
          </p>
        ) : null}

        {status === "error" && error ? (
          <p
            className="mt-3 rounded-[10px] border border-danger/20 bg-danger-soft px-3.5 py-2.5 text-center text-sm text-danger"
            role="alert"
          >
            {error}
          </p>
        ) : null}
      </div>

      <TranscriptResult result={result} status={status} progress={progress} />
    </div>
  );
}
