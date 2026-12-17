import type { Metadata } from "next";
import Link from "next/link";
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

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 pt-7 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
        {/* 1. Hero Header + Unified Transcript Workspace */}
        <section id="get-transcript">
          <div className="mb-3 sm:mb-5">
            <h1 className="text-[28px] leading-[1.12] font-bold tracking-[-0.03em] text-ink sm:text-[48px]">
              Instagram Reels Transcript
            </h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-6 text-muted sm:text-[17px] sm:leading-7">
              Paste a public Instagram Reels link to get clean text, SRT, or
              VTT.
            </p>
            <a
              href="#reels-links"
              className="mt-1 inline-flex min-h-[44px] items-center text-[13px] font-semibold text-accent underline-offset-4 transition-colors hover:text-accent-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:min-h-[28px]"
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
        </section>

        <article className="mt-16 space-y-16 text-[16px] leading-[1.7] text-muted sm:mt-20 sm:space-y-20">
          {/* 2. Three Steps: Large 01 / 02 / 03 visual breakpoints */}
          <section id="reels-how-to" aria-labelledby="reels-how-to-heading">
            <h2
              id="reels-how-to-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              How to turn an Instagram Reel into text
            </h2>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              <li className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-6">
                <span className="font-mono text-4xl leading-none font-light text-accent/50 tabular-nums sm:text-5xl">
                  01
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    Copy the single Reel link
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.65] text-muted">
                    Open the public Reel in the Instagram app or browser and
                    copy the link to that single video, not a profile or hashtag
                    feed.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-6">
                <span className="font-mono text-4xl leading-none font-light text-accent/50 tabular-nums sm:text-5xl">
                  02
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    Paste into the form above
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.65] text-muted">
                    Paste the URL into the{" "}
                    <a href="#get-transcript" className={linkClass}>
                      form above
                    </a>{" "}
                    and click Get transcript. Captions are extracted first, with
                    Deepgram speech-to-text fallback when captions are missing.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-6">
                <span className="font-mono text-4xl leading-none font-light text-accent/50 tabular-nums sm:text-5xl">
                  03
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    Copy or download your files
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.65] text-muted">
                    Review the timestamped lines directly in the workspace above
                    and export TXT, SRT, or VTT in one click.
                  </p>
                </div>
              </li>
            </ol>
          </section>

          {/* 3. Use Cases: 2x2 borderless text grid */}
          <section id="reels-uses" aria-labelledby="reels-uses-heading">
            <h2
              id="reels-uses-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Why transcribe Instagram Reels
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Repost key takeaways as text
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Turn a spoken Reel into an X thread, newsletter blurb, or
                  blog draft instead of asking readers to watch a video.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Pull exact creator quotes
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Capture exact wording from interviews, product teardowns, and
                  short tutorials without manually scrubbing playback.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Analyze hooks and scripts
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Compare how creators open their Reels, structure transitions,
                  and deliver calls to action line by line.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Reuse timed captions anywhere
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-muted">
                  Export SRT for desktop editors or VTT for HTML5 web embeds
                  from the same transcript pass.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Formats: Sticky Left Heading + Right 3 Blocks */}
          <section id="reels-formats" aria-labelledby="reels-formats-heading">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:gap-12">
              <div className="md:sticky md:top-24 md:self-start">
                <h2
                  id="reels-formats-heading"
                  className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  TXT, SRT, and VTT downloads
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                  See the full{" "}
                  <Link href="/#formats" className={linkClass}>
                    format guide
                  </Link>{" "}
                  for details on choosing between plain text and timed
                  subtitles.
                </p>
              </div>

              <div className="divide-y divide-line border-t border-line md:border-t-0">
                <div className="py-5 first:pt-0">
                  <h3 className="flex items-baseline gap-2.5 text-lg font-semibold text-ink">
                    <span className="font-mono text-sm font-semibold text-accent">
                      TXT
                    </span>
                    <span>Plain spoken transcript</span>
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">
                    Clean paragraphs to paste into X posts, blog drafts,
                    newsletters, or team notes without timecodes.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="flex items-baseline gap-2.5 text-lg font-semibold text-ink">
                    <span className="font-mono text-sm font-semibold text-accent">
                      SRT
                    </span>
                    <span>Video editor subtitles</span>
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">
                    Timestamped subtitle cues ready to import into desktop video
                    editors and captioning tools.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="flex items-baseline gap-2.5 text-lg font-semibold text-ink">
                    <span className="font-mono text-sm font-semibold text-accent">
                      VTT
                    </span>
                    <span>WebVTT browser captions</span>
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">
                    WebVTT captions built for HTML5 video embeds and
                    browser-based media players.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Supported Reel Links: Compact 3-column row list */}
          <section id="reels-links" aria-labelledby="reels-links-heading">
            <h2
              id="reels-links-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Which Reel links work
            </h2>
            <p className="mt-3 text-[16px] leading-[1.7] text-muted">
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

            <div className="mt-6 divide-y divide-line border-y border-line">
              {reelsLinks.map((row) => (
                <div
                  key={row.format}
                  className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[240px_minmax(0,1fr)_auto] sm:items-center sm:gap-5"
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
          </section>

          {/* 6. FAQ: Single-level <details>, hairline dividers, NO cards */}
          <section id="reels-faq" aria-labelledby="reels-faq-heading">
            <h2
              id="reels-faq-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              FAQ
            </h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faq.map((item) => (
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
