import type { Metadata } from "next";
import Link from "next/link";
import { GuideHashOpener } from "@/components/GuideHashOpener";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TranscriptForm } from "@/components/TranscriptForm";
import { SITE_URL } from "@/lib/config";

const title = "TikTok Transcript – Free Video to Text Generator";
const description =
  "Paste a TikTok or Instagram Reels link and get a clean text transcript in seconds. Copy it, or download TXT, SRT, or VTT.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "textfromvideos.com",
    title,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TikTok Transcript Generator – Free video to text",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

const faq = [
  {
    id: "faq-tiktok",
    question: "How do I get a transcript from a TikTok video?",
    answer:
      "Paste a public TikTok link above and click Get transcript to copy text or download TXT, SRT, or VTT.",
  },
  {
    id: "faq-reels",
    question: "Does this work with Instagram Reels?",
    answer:
      "Yes. Public Reels up to three minutes with spoken audio work here or on the Reels page.",
  },
  {
    id: "faq-youtube",
    question: "Is YouTube supported?",
    answer: "Not yet. Only TikTok and Instagram Reels are supported.",
  },
  {
    id: "faq-free",
    question: "Is it free?",
    answer:
      "Yes—three new public videos per IP each UTC day (max 3 minutes). Seven-day cached results do not count.",
  },
];

const troubleshooting = [
  {
    question: "Why does it say the video has no usable audio or captions?",
    answer:
      "The clip may be silent, music-only, or rely only on burned-in on-screen text. Speech-to-text transcribes spoken words when no caption track exists, so try a public clip where someone is clearly speaking.",
  },
  {
    question:
      "What if a TikTok link is private, deleted, or longer than 3 minutes?",
    answer:
      "Private, friends-only, and deleted videos cannot be fetched. Clips over 180 seconds are rejected before speech-to-text runs because the 3-minute cutoff is a hard free limit.",
  },
  {
    question: "Why did I hit the daily limit or timeout?",
    answer:
      "Each IP gets 3 new (cache-miss) transcripts per UTC day, and repeated failed retries are capped. Previously transcribed videos are cached for 7 days and can be opened again without using your daily quota.",
  },
];

const supportedLinks = [
  {
    format: "tiktok.com/@user/video/…",
    detail:
      "Standard public TikTok video URLs with or without https:// and tracking params",
    supported: true,
  },
  {
    format: "vm.tiktok.com · tiktok.com/t/…",
    detail:
      "Short share links and /share/video/ URLs from the TikTok mobile app",
    supported: true,
  },
  {
    format: "instagram.com/reel/ · /reels/",
    detail: "Public Instagram Reels links (single spoken clip up to 3 minutes)",
    supported: true,
  },
  {
    format: "instagram.com/p/ · /s/ share",
    detail:
      "Public video post URLs and Instagram share redirects to a single Reel",
    supported: true,
  },
  {
    format: "YouTube · Private · Local files",
    detail:
      "YouTube URLs, private/deleted clips, profiles, stories, and MP4 uploads",
    supported: false,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: [...faq, ...troubleshooting].map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "SoftwareApplication",
      name: "TikTok Transcript Generator",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/`,
      description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

const linkClass =
  "font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent-hover";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 pt-7 pb-14 sm:px-6 sm:pt-10 sm:pb-16">
        {/* Hero Header + Unified Transcript Workspace */}
        <div id="get-transcript">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <h1 className="text-[26px] leading-[1.12] font-bold tracking-[-0.03em] text-ink sm:text-[38px]">
                Free TikTok Transcript Generator
              </h1>
              <p className="mt-2 text-[15px] leading-6 text-muted sm:text-base">
                Paste a public TikTok or Instagram Reels link.
              </p>
            </div>
            <a
              href="#supported-links"
              className="inline-flex min-h-[44px] items-center text-[13px] font-semibold text-accent underline-offset-4 transition-colors hover:text-accent-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:min-h-[32px]"
            >
              Supported links &amp; limits
            </a>
          </div>

          <TranscriptForm
            layout="workspace"
            placeholder="Paste your video link"
            exampleLabel="Try an example"
          />
        </div>

        {/* Collapsible Guide & FAQ (Server-rendered, collapsed by default, auto-expands on hash) */}
        <details id="guide-faq" className="group/guide mt-7 border-y border-line">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[14px] font-semibold text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
            <span>Guide &amp; FAQ</span>
            <span
              aria-hidden="true"
              className="font-mono text-lg leading-none font-normal text-muted transition-transform duration-150 group-open/guide:rotate-45"
            >
              +
            </span>
          </summary>

          <div className="divide-y divide-line border-t border-line px-1 pb-3 text-[15px] leading-[1.7] text-muted sm:px-3">
            {/* Topic 1: How to transcribe a video (#how-to) */}
            <details className="group/topic py-1">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[14px] font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>How to transcribe a video</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base leading-none font-normal text-muted transition-transform duration-150 group-open/topic:rotate-45"
                >
                  +
                </span>
              </summary>
              <section id="how-to" aria-labelledby="how-to-heading" className="pt-2 pb-4">
                <h2
                  id="how-to-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  How to get a TikTok transcript
                </h2>
                <ol className="mt-4 divide-y divide-line border-y border-line">
                  <li className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[60px_minmax(0,1fr)]">
                    <span className="font-mono text-2xl leading-none font-light text-accent/50 tabular-nums">
                      01
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">
                        Copy the public video link
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Copy any public TikTok URL (long username URL, share
                        link, or short tiktok.com/t/ link) or an{" "}
                        <Link
                          href="/instagram-reels-transcript/"
                          className={linkClass}
                        >
                          Instagram Reels transcript
                        </Link>{" "}
                        link.
                      </p>
                    </div>
                  </li>
                  <li className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[60px_minmax(0,1fr)]">
                    <span className="font-mono text-2xl leading-none font-light text-accent/50 tabular-nums">
                      02
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">
                        Paste it above and submit
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Our converter checks attached captions first and falls
                        back to Deepgram speech-to-text automatically when a
                        clip has no captions.
                      </p>
                    </div>
                  </li>
                  <li className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[60px_minmax(0,1fr)]">
                    <span className="font-mono text-2xl leading-none font-light text-accent/50 tabular-nums">
                      03
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">
                        Copy or export TXT, SRT, and VTT
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Review the timestamped transcript lines right in the
                        editor above, copy the clean text, or download TXT, SRT,
                        or VTT in one click.
                      </p>
                    </div>
                  </li>
                </ol>
              </section>
            </details>

            {/* Topic 2: Ways to use your transcript (#overview) */}
            <details className="group/topic py-1">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[14px] font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>Ways to use your transcript</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base leading-none font-normal text-muted transition-transform duration-150 group-open/topic:rotate-45"
                >
                  +
                </span>
              </summary>
              <section
                id="overview"
                aria-labelledby="overview-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="overview-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  What you can do with a TikTok video transcript
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Study hooks and pacing
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Read the exact opening lines and structure of
                      high-performing short-form clips without replaying the
                      video ten times.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Quote creators accurately
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Pull verified spoken quotes into research notes, articles,
                      or newsletters—even when the original clip has no caption
                      track.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Repurpose into written posts
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Turn a 60-second tutorial or breakdown into a clean draft
                      for X threads, blog sections, or team documentation in
                      seconds.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Export ready-to-edit subtitles
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Download timed SRT or VTT subtitle cues for CapCut,
                      Premiere Pro, DaVinci Resolve, or HTML5 web video players.
                    </p>
                  </div>
                </div>
              </section>
            </details>

            {/* Topic 3: TXT, SRT and VTT formats (#formats) */}
            <details className="group/topic py-1">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[14px] font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>TXT, SRT and VTT formats</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base leading-none font-normal text-muted transition-transform duration-150 group-open/topic:rotate-45"
                >
                  +
                </span>
              </summary>
              <section
                id="formats"
                aria-labelledby="formats-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="formats-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  When to use TXT, SRT, or VTT
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-muted">
                  Every transcript generates all three formats from the same
                  result. Pick the file that fits your workflow.
                </p>
                <div className="mt-4 divide-y divide-line border-t border-line">
                  <div className="py-3.5">
                    <h3 className="flex items-baseline gap-2 text-[15px] font-semibold text-ink">
                      <span className="font-mono text-xs font-semibold text-accent">
                        TXT
                      </span>
                      <span>Clean reading text</span>
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      A plain-text file with spoken words and punctuation,
                      without timecodes. Use TXT to paste a quote into a
                      document, email, script, or blog post—the on-page Copy
                      button gives you this same plain transcript.
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h3 className="flex items-baseline gap-2 text-[15px] font-semibold text-ink">
                      <span className="font-mono text-xs font-semibold text-accent">
                        SRT
                      </span>
                      <span>Editor subtitle file</span>
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Breaks speech into timed cues for video editors, desktop
                      players, and platforms that ask for a .srt file.
                      Timestamps come from word-level speech timing or the
                      original caption cues.
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h3 className="flex items-baseline gap-2 text-[15px] font-semibold text-ink">
                      <span className="font-mono text-xs font-semibold text-accent">
                        VTT
                      </span>
                      <span>WebVTT for web players</span>
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      The web-friendly subtitle format built for HTML5 video and
                      browser players. The spoken content matches SRT; only the
                      file wrapper and timestamp punctuation differ for .vtt
                      support.
                    </p>
                  </div>
                </div>
              </section>
            </details>

            {/* Topic 4: Supported links & limits (#supported-links, #free-quota) */}
            <details className="group/topic py-1">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[14px] font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>Supported links &amp; limits</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base leading-none font-normal text-muted transition-transform duration-150 group-open/topic:rotate-45"
                >
                  +
                </span>
              </summary>
              <section
                id="supported-links"
                aria-labelledby="supported-links-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="supported-links-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  Which link formats are supported
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-muted">
                  Works on public TikTok and Instagram Reels clips up to 3
                  minutes. For full Reel URL details, see our{" "}
                  <Link
                    href="/instagram-reels-transcript/"
                    className={linkClass}
                  >
                    Instagram Reels transcript
                  </Link>{" "}
                  guide, which also covers{" "}
                  <Link
                    href="/instagram-reels-transcript/"
                    className={linkClass}
                  >
                    why Reels can be harder to transcribe than TikTok
                  </Link>
                  .
                </p>

                <div className="mt-4 divide-y divide-line border-y border-line">
                  {supportedLinks.map((row) => (
                    <div
                      key={row.format}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[220px_minmax(0,1fr)_auto] sm:items-center sm:gap-4"
                    >
                      <span className="font-mono text-xs font-medium text-ink">
                        {row.format}
                      </span>
                      <span className="text-[13px] leading-5 text-muted">
                        {row.detail}
                      </span>
                      <span
                        className={
                          row.supported
                            ? "w-fit rounded-[8px] bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent"
                            : "w-fit rounded-[8px] bg-line/70 px-2 py-0.5 text-xs font-medium text-muted"
                        }
                      >
                        {row.supported ? "Supported" : "Not supported"}
                      </span>
                    </div>
                  ))}
                </div>

                <p
                  id="free-quota"
                  className="mt-4 text-sm leading-6 text-muted"
                >
                  Free quota: 3 new (cache-miss) transcripts per IP per UTC day,
                  capped at 3 minutes per clip. Completed transcripts are cached
                  for 7 days by video ID—repeating a cached link returns
                  immediately and does not consume your daily limit. Read more
                  on our{" "}
                  <Link href="/about/" className={linkClass}>
                    About page
                  </Link>
                  .
                </p>
              </section>
            </details>

            {/* Topic 5: Troubleshooting & common questions (#faq, #troubleshooting, #faq-*) */}
            <details className="group/topic py-1">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[14px] font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>Troubleshooting &amp; common questions</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base leading-none font-normal text-muted transition-transform duration-150 group-open/topic:rotate-45"
                >
                  +
                </span>
              </summary>
              <section
                id="faq"
                aria-labelledby="faq-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="faq-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  Troubleshooting &amp; FAQ
                </h2>
                <div
                  id="troubleshooting"
                  className="mt-3 divide-y divide-line border-t border-line"
                >
                  {faq.map((item) => (
                    <div key={item.id} id={item.id} className="py-3.5">
                      <h3 className="text-[15px] font-semibold text-ink">
                        {item.question}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {item.answer}
                      </p>
                    </div>
                  ))}

                  {troubleshooting.map((item) => (
                    <div key={item.question} className="py-3.5">
                      <h3 className="text-[15px] font-semibold text-ink">
                        {item.question}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </details>
          </div>
        </details>
      </main>

      <SiteFooter />
      <GuideHashOpener />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
