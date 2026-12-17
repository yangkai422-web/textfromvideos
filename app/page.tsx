import type { Metadata } from "next";
import Link from "next/link";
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

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 pt-7 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
        {/* 1. Hero Header + Unified Transcript Workspace */}
        <section id="get-transcript">
          <div className="mb-3 sm:mb-5">
            <h1 className="text-[28px] leading-[1.12] font-bold tracking-[-0.03em] text-ink sm:text-[48px]">
              Free TikTok Transcript Generator
            </h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-6 text-muted sm:text-[17px] sm:leading-7">
              Paste a public TikTok or Instagram Reels link.
            </p>
            <a
              href="#supported-links"
              className="mt-1 inline-flex min-h-[44px] items-center text-[13px] font-semibold text-accent underline-offset-4 transition-colors hover:text-accent-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:min-h-[28px]"
            >
              Supported links &amp; limits
            </a>
          </div>

          <TranscriptForm
            layout="workspace"
            placeholder="Paste your video link"
            exampleLabel="Try an example"
          />
        </section>

        <article className="mt-16 space-y-16 text-[16px] leading-[1.7] text-muted sm:mt-20 sm:space-y-20">
          {/* 2. Three Steps: Large 01 / 02 / 03 visual breakpoints */}
          <section id="how-to" aria-labelledby="how-to-heading">
            <h2
              id="how-to-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              How to get a TikTok transcript
            </h2>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              <li className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-6">
                <span className="font-mono text-4xl leading-none font-light text-accent/50 tabular-nums sm:text-5xl">
                  01
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    Copy the public video link
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.65] text-muted">
                    Copy any public TikTok URL (long username URL, share link,
                    or short tiktok.com/t/ link) or an{" "}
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
              <li className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-6">
                <span className="font-mono text-4xl leading-none font-light text-accent/50 tabular-nums sm:text-5xl">
                  02
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    Paste it above and submit
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.65] text-muted">
                    Our converter checks attached captions first and falls back
                    to Deepgram speech-to-text automatically when a clip has no
                    captions.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-6">
                <span className="font-mono text-4xl leading-none font-light text-accent/50 tabular-nums sm:text-5xl">
                  03
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    Copy or export TXT, SRT, and VTT
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.65] text-muted">
                    Review the timestamped transcript lines right in the
                    workspace above, copy the clean text, or download TXT, SRT,
                    or VTT in one click.
                  </p>
                </div>
              </li>
            </ol>
          </section>

          {/* 3. Use Cases: 2x2 borderless text grid */}
          <section id="overview" aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              What you can do with a TikTok video transcript
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Study hooks and pacing
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Read the exact opening lines and structure of high-performing
                  short-form clips without replaying the video ten times.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Quote creators accurately
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Pull verified spoken quotes into research notes, articles, or
                  newsletters—even when the original clip has no caption track.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Repurpose into written posts
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Turn a 60-second tutorial or breakdown into a clean draft for
                  X threads, blog sections, or team documentation in seconds.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Export ready-to-edit subtitles
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Download timed SRT or VTT subtitle cues for CapCut, Premiere
                  Pro, DaVinci Resolve, or HTML5 web video players.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Formats: Asymmetric 2-col (Sticky Left Heading + Right 3 Blocks) */}
          <section id="formats" aria-labelledby="formats-heading">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:gap-12">
              <div className="md:sticky md:top-24 md:self-start">
                <h2
                  id="formats-heading"
                  className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  When to use TXT, SRT, or VTT
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                  Every transcript generates all three formats from the same
                  result. Pick the file that fits your workflow.
                </p>
              </div>

              <div className="divide-y divide-line border-t border-line md:border-t-0">
                <div className="py-5 first:pt-0">
                  <h3 className="flex items-baseline gap-2.5 text-lg font-semibold text-ink">
                    <span className="font-mono text-sm font-semibold text-accent">
                      TXT
                    </span>
                    <span>Clean reading text</span>
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">
                    A plain-text file with spoken words and punctuation, without
                    timecodes. Use TXT to paste a quote into a document, email,
                    script, or blog post—the on-page Copy text button gives you
                    this same plain transcript.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="flex items-baseline gap-2.5 text-lg font-semibold text-ink">
                    <span className="font-mono text-sm font-semibold text-accent">
                      SRT
                    </span>
                    <span>Editor subtitle file</span>
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">
                    Breaks speech into timed cues for video editors, desktop
                    players, and platforms that ask for a .srt file. Timestamps
                    come from word-level speech timing or the original caption
                    cues.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="flex items-baseline gap-2.5 text-lg font-semibold text-ink">
                    <span className="font-mono text-sm font-semibold text-accent">
                      VTT
                    </span>
                    <span>WebVTT for web players</span>
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">
                    The web-friendly subtitle format built for HTML5 video and
                    browser players. The spoken content matches SRT; only the
                    file wrapper and timestamp punctuation differ for .vtt
                    support.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Supported Links: Compact 3-column row list */}
          <section
            id="supported-links"
            aria-labelledby="supported-links-heading"
          >
            <h2
              id="supported-links-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Which link formats are supported
            </h2>
            <p className="mt-3 text-[16px] leading-[1.7] text-muted">
              Works on public TikTok and Instagram Reels clips up to 3 minutes.
              For full Reel URL details, see our{" "}
              <Link href="/instagram-reels-transcript/" className={linkClass}>
                Instagram Reels transcript
              </Link>{" "}
              guide, which also covers{" "}
              <Link href="/instagram-reels-transcript/" className={linkClass}>
                why Reels can be harder to transcribe than TikTok
              </Link>
              .
            </p>

            <div className="mt-6 divide-y divide-line border-y border-line">
              {supportedLinks.map((row) => (
                <div
                  key={row.format}
                  className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[230px_minmax(0,1fr)_auto] sm:items-center sm:gap-5"
                >
                  <span className="font-mono text-[13px] font-medium text-ink">
                    {row.format}
                  </span>
                  <span className="text-[14px] leading-6 text-muted">
                    {row.detail}
                  </span>
                  <span
                    className={
                      row.supported
                        ? "w-fit rounded-[8px] bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent"
                        : "w-fit rounded-[8px] bg-line/70 px-2.5 py-0.5 text-xs font-medium text-muted"
                    }
                  >
                    {row.supported ? "Supported" : "Not supported"}
                  </span>
                </div>
              ))}
            </div>

            <p
              id="free-quota"
              className="mt-5 text-[15px] leading-[1.7] text-muted"
            >
              Free quota: 3 new (cache-miss) transcripts per IP per UTC day,
              capped at 3 minutes per clip. Completed transcripts are cached for
              7 days by video ID—repeating a cached link returns immediately and
              does not consume your daily limit. Read more on our{" "}
              <Link href="/about/" className={linkClass}>
                About page
              </Link>
              .
            </p>
          </section>

          {/* 6. Troubleshooting & FAQ: Single-level <details>, hairline dividers, NO cards */}
          <section id="faq" aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Troubleshooting &amp; FAQ
            </h2>

            <div
              id="troubleshooting"
              className="mt-6 divide-y divide-line border-y border-line"
            >
              {faq.map((item) => (
                <details key={item.id} id={item.id} className="group py-4">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-ink sm:min-h-0">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-lg font-normal text-muted transition-transform duration-150 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-[16px] leading-[1.7] text-muted">
                    {item.answer}
                  </p>
                </details>
              ))}

              {troubleshooting.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-ink sm:min-h-0">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-lg font-normal text-muted transition-transform duration-150 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-[16px] leading-[1.7] text-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
