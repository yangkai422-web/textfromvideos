import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

const linkClass =
  "text-[13px] text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:text-accent";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/90">
      <div className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link
              href="/"
              className="inline-flex rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <BrandLogo size="sm" showDomain={false} />
            </Link>
            <p className="mt-2.5 text-[13px] leading-5 text-muted">
              Free public TikTok &amp; Reels transcripts.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Tools
            </p>
            <nav className="mt-2.5 flex flex-col gap-2" aria-label="Tools">
              <Link href="/" className={linkClass}>
                TikTok Transcript
              </Link>
              <Link href="/instagram-reels-transcript/" className={linkClass}>
                Instagram Reels Transcript
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Legal
            </p>
            <nav className="mt-2.5 flex flex-col gap-2" aria-label="Legal">
              <Link href="/privacy/" className={linkClass}>
                Privacy
              </Link>
              <Link href="/terms/" className={linkClass}>
                Terms
              </Link>
              <Link href="/about/" className={linkClass}>
                About
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Directory
            </p>
            <nav className="mt-2.5 flex flex-col gap-2" aria-label="Directory">
              <a
                href="https://aidirs.org/"
                target="_blank"
                rel="noopener"
                className={linkClass}
              >
                Featured on AIDirs
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-8 border-t border-line/75 pt-5 text-xs text-muted">
          © 2026 textfromvideos.com · Public TikTok &amp; Instagram Reels up to
          3 minutes · 3 free new transcripts per IP per UTC day.
        </div>
      </div>
    </footer>
  );
}
