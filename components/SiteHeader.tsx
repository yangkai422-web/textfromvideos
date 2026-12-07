"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";

const navItems = [
  { href: "/", label: "TikTok" },
  { href: "/instagram-reels-transcript/", label: "Reels" },
  { href: "/about/", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="sticky top-0 z-30 w-full border-b border-line bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <Link
          href="/"
          className="rounded-[10px] outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          aria-label="textfromvideos.com home"
        >
          <BrandLogo />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1">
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
                    ? "rounded-[10px] bg-accent-soft px-3 py-1.5 text-[14px] font-semibold text-accent transition-colors"
                    : "rounded-[10px] px-3 py-1.5 text-[14px] font-medium text-muted transition-colors hover:bg-line/60 hover:text-ink"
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
