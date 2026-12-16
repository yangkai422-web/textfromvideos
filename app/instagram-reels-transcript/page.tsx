import type { Metadata } from "next";
import Link from "next/link";
import { GuideHashOpener } from "@/components/GuideHashOpener";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TranscriptForm } from "@/components/TranscriptForm";
import { SITE_URL } from "@/lib/config";

const title = "Instagram Reels Transcript – Free Reel to Text";
const description =
  "Paste a public Instagram Reels link to convert Instagram Reels to text in seconds. Free Reels transcript generator with TXT, SRT, and VTT downloads.";
const canonical = `${SITE_URL}/instagram-reels-transcript/`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
  },
  openGraph: {
    type: "website",
    url: canonical,
    siteName: "textfromvideos.com",
    title,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Instagram Reels Transcript – Free Reel to Text",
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
    question: "Which Reel links work in this Reels transcript generator?",
    answer:
      "Paste public instagram.com/reel/ and instagram.com/reels/ links, /p/ post links, username-prefixed paths, or Instagram share and /s/ links that redirect to a public Reel or post. You can omit https:// and keep tracking parameters. Profile pages, stories, YouTube URLs, and uploaded files are not supported.",
  },
  {
    question: "How do I download TXT, SRT, or VTT files from a Reel?",
    answer:
      "Paste a public Reel link into the form at the top of this page and click Get transcript. Once the text appears on the same page, copy the plain text or click TXT, SRT, or VTT to download your files right away.",
  },
  {
    question: "Why can a Reel fail when I try to turn a Reel into text?",
    answer:
      "Private, login-gated, deleted, or music-only Reels cannot be transcribed. A private Reel returns “This video is private.” A music-only or silent Reel returns “This video has no usable audio or captions.” Any Reel over three minutes returns “This video is longer than 3 minutes. The free limit is 3 minutes.”",
  },
  {
    question: "Is the free daily limit shared between Reels and TikTok?",
    answer:
      "Yes. You get up to three new public transcripts per IP address each UTC day across Reels and TikTok combined. If a Reel was transcribed within the last seven days, the cached result is returned without counting toward your daily limit.",
  },
];

const reelsLinks = [
  {
    format: "instagram.com/reel/… · /reels/…",
    detail:
      "Direct public Reel URLs, with or without www, m, or tracking params",
    supported: true,
  },
  {
    format: "instagram.com/user/reel/… · /p/…",
    detail: "Username-prefixed Reel paths and public video post links",
    supported: true,
  },
  {
    format: "instagr.am · /s/ share links",
    detail: "Short Instagram share redirects pointing to a single public Reel",
    supported: true,
  },
  {
    format: "Profiles · Stories · Private · Uploads",
    detail: "Account feeds, login-gated Reels, YouTube URLs, and uploaded MP4s",
    supported: false,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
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
      name: "Instagram Reels Transcript Generator",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      url: canonical,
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

export default function InstagramReelsTranscriptPage() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 pt-7 pb-14 sm:px-6 sm:pt-10 sm:pb-16">
        {/* Hero Header + Unified Transcript Workspace */}
        <div id="get-transcript">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <h1 className="text-[26px] leading-[1.12] font-bold tracking-[-0.03em] text-ink sm:text-[38px]">
                Instagram Reels Transcript
              </h1>
              <p className="mt-2 text-[15px] leading-6 text-muted sm:text-base">
                Paste a public Instagram Reels link to get clean text, SRT, or
                VTT.
              </p>
            </div>
            <a
              href="#reels-links"
              className="inline-flex min-h-[44px] items-center text-[13px] font-semibold text-accent underline-offset-4 transition-colors hover:text-accent-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:min-h-[32px]"
            >
              Supported links &amp; limits
            </a>
          </div>

          <TranscriptForm
            layout="workspace"
            placeholder="Paste a public Instagram Reels link"
            emptyError="Paste a public Instagram Reels or TikTok URL first."
            inputLabel="Instagram Reels link"
            exampleUrl="https://www.instagram.com/reel/Dfe7uFcTSBj/"
            exampleLabel="Try an example Reel"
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
            {/* Topic 1: How to turn a Reel into text */}
            <details className="group/topic py-1">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[14px] font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>How to transcribe an Instagram Reel</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base leading-none font-normal text-muted transition-transform duration-150 group-open/topic:rotate-45"
                >
                  +
                </span>
              </summary>
              <section
                id="reels-how-to"
                aria-labelledby="reels-how-to-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="reels-how-to-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  How to turn an Instagram Reel into text
                </h2>
                <ol className="mt-4 divide-y divide-line border-y border-line">
                  <li className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[60px_minmax(0,1fr)]">
                    <span className="font-mono text-2xl leading-none font-light text-accent/50 tabular-nums">
                      01
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">
                        Copy the single Reel link
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Open the public Reel in the Instagram app or browser and
                        copy the link to that single video, not a profile or
                        hashtag feed.
                      </p>
                    </div>
                  </li>
                  <li className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[60px_minmax(0,1fr)]">
                    <span className="font-mono text-2xl leading-none font-light text-accent/50 tabular-nums">
                      02
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">
                        Paste into the form above
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Paste the URL into the{" "}
                        <a href="#get-transcript" className={linkClass}>
                          form above
                        </a>{" "}
                        and click Get transcript. Captions are extracted first,
                        with Deepgram speech-to-text fallback when captions are
                        missing.
                      </p>
                    </div>
                  </li>
                  <li className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[60px_minmax(0,1fr)]">
                    <span className="font-mono text-2xl leading-none font-light text-accent/50 tabular-nums">
                      03
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">
                        Copy or download your files
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Review the timestamped lines directly in the subtitle
                        editor and export TXT, SRT, or VTT in one click.
                      </p>
                    </div>
                  </li>
                </ol>
              </section>
            </details>

            {/* Topic 2: Why transcribe Instagram Reels */}
            <details className="group/topic py-1">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[14px] font-semibold text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>Ways to use a Reel transcript</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base leading-none font-normal text-muted transition-transform duration-150 group-open/topic:rotate-45"
                >
                  +
                </span>
              </summary>
              <section
                id="reels-uses"
                aria-labelledby="reels-uses-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="reels-uses-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  Why transcribe Instagram Reels
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Repost key takeaways as text
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Turn a spoken Reel into an X thread, newsletter blurb, or
                      blog draft instead of asking readers to watch a video.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Pull exact creator quotes
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Capture exact wording from interviews, product teardowns,
                      and short tutorials without manually scrubbing playback.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Analyze hooks and scripts
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Compare how creators open their Reels, structure
                      transitions, and deliver calls to action line by line.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Reuse timed captions anywhere
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Export SRT for desktop editors or VTT for HTML5 web embeds
                      from the same transcript pass.
                    </p>
                  </div>
                </div>
              </section>
            </details>

            {/* Topic 3: TXT, SRT, and VTT downloads */}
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
                id="reels-formats"
                aria-labelledby="reels-formats-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="reels-formats-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  TXT, SRT, and VTT downloads
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-muted">
                  See the full{" "}
                  <Link href="/#formats" className={linkClass}>
                    format guide
                  </Link>{" "}
                  for details on choosing between plain text and timed
                  subtitles.
                </p>
                <div className="mt-4 divide-y divide-line border-t border-line">
                  <div className="py-3.5">
                    <h3 className="flex items-baseline gap-2 text-[15px] font-semibold text-ink">
                      <span className="font-mono text-xs font-semibold text-accent">
                        TXT
                      </span>
                      <span>Plain spoken transcript</span>
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Clean paragraphs to paste into X posts, blog drafts,
                      newsletters, or team notes without timecodes.
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h3 className="flex items-baseline gap-2 text-[15px] font-semibold text-ink">
                      <span className="font-mono text-xs font-semibold text-accent">
                        SRT
                      </span>
                      <span>Video editor subtitles</span>
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Timestamped subtitle cues ready to import into desktop
                      video editors and captioning tools.
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h3 className="flex items-baseline gap-2 text-[15px] font-semibold text-ink">
                      <span className="font-mono text-xs font-semibold text-accent">
                        VTT
                      </span>
                      <span>WebVTT browser captions</span>
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      WebVTT captions built for HTML5 video embeds and
                      browser-based media players.
                    </p>
                  </div>
                </div>
              </section>
            </details>

            {/* Topic 4: Supported Reel links & limits */}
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
                id="reels-links"
                aria-labelledby="reels-links-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="reels-links-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  Which Reel links work
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-muted">
                  Both Instagram Reels and our{" "}
                  <Link href="/" className={linkClass}>
                    TikTok transcript generator
                  </Link>{" "}
                  share the same{" "}
                  <Link href="/#free-quota" className={linkClass}>
                    free daily quota
                  </Link>{" "}
                  (3 new public clips per IP per UTC day, 3-minute max, 7-day
                  cache).
                </p>

                <div className="mt-4 divide-y divide-line border-y border-line">
                  {reelsLinks.map((row) => (
                    <div
                      key={row.format}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[230px_minmax(0,1fr)_auto] sm:items-center sm:gap-4"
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
              </section>
            </details>

            {/* Topic 5: FAQ */}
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
                id="reels-faq"
                aria-labelledby="reels-faq-heading"
                className="pt-2 pb-4"
              >
                <h2
                  id="reels-faq-heading"
                  className="text-lg font-bold tracking-tight text-ink"
                >
                  FAQ
                </h2>
                <div className="mt-3 divide-y divide-line border-t border-line">
                  {faq.map((item) => (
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
