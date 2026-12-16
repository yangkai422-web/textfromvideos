"use client";

import { useEffect } from "react";

function openAndScrollToHash(rawHash: string, smooth: boolean) {
  const id = decodeURIComponent(rawHash.replace(/^#/, "")).trim();
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) return;

  // Open target if it is a <details> element itself
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
  }

  // Open every ancestor <details> (outer Guide & FAQ + nested topic)
  let current: HTMLElement | null = target.parentElement;
  let openedAny = target instanceof HTMLDetailsElement;
  while (current) {
    if (current instanceof HTMLDetailsElement) {
      current.open = true;
      openedAny = true;
    }
    current = current.parentElement;
  }

  if (openedAny) {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: smooth && !prefersReduced ? "smooth" : "auto",
        block: "start",
      });
    });
  }
}

export function GuideHashOpener() {
  useEffect(() => {
    if (window.location.hash) {
      openAndScrollToHash(window.location.hash, false);
    }

    function onHashOrPop() {
      if (window.location.hash) {
        openAndScrollToHash(window.location.hash, false);
      }
    }

    function onDocumentClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement | null)?.closest("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const pathPart = href.slice(0, hashIndex);
      if (pathPart && pathPart !== "/" && pathPart !== window.location.pathname) {
        return;
      }

      const hash = href.slice(hashIndex);
      if (hash.length > 1) {
        openAndScrollToHash(hash, true);
      }
    }

    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);
    document.addEventListener("click", onDocumentClick);

    return () => {
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
      document.removeEventListener("click", onDocumentClick);
    };
  }, []);

  return null;
}
