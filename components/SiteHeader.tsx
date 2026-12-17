"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";

const navItems = [
  { href: "/", label: "TikTok" },
  { href: "/instagram-reels-transcript/", label: "Reels" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="sticky top-0 z-30 w-full border-b border-line bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
        <Link
          href="/"
          className="shrink-0 rounded-[10px] outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          aria-label="textfromvideos.com home"
        >
          <BrandLogo hideTextOnMobile />
        </Link>

        <nav
          aria-label="Primary"
          className="flex shrink-0 items-center gap-0.5 rounded-full bg-line/60 p-1"
        >
          {navItems.map((item) => {
            const normalizedPath = pathname.endsWith("/")
              ? pathname
              : `${pathname}/`;
            const isActive =
              item.href === "/"
                ? normalizedPath === "/"
                : normalizedPath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "rounded-full bg-card px-3 py-1 text-[13px] font-semibold text-accent shadow-[0_1px_2px_rgba(20,22,26,0.08)] transition-colors"
                    : "rounded-full px-3 py-1 text-[13px] font-medium text-muted transition-colors hover:text-ink"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
