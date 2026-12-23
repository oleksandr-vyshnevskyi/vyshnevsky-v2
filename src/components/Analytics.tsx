"use client";

import Script from "next/script";
import { useEffect } from "react";
import { site } from "@/lib/site";

type Umami = { track: (event: string, data?: Record<string, string>) => void };

const websiteId = process.env.NEXT_PUBLIC_UMAMI_ID;
const domains = "vyshnevsky.com,www.vyshnevsky.com,vyshnevsky-v2-mu.vercel.app";

const profiles = Object.entries(site.profiles).map(([name, profile]) => ({
  name,
  url: profile.url.replace(/\/$/, ""),
}));

function describe(target: Element): [string, Record<string, string>] | null {
  const tracked = target.closest<HTMLElement>("[data-track]");
  if (tracked?.dataset.track) {
    const data: Record<string, string> = { page: location.pathname };
    if (tracked.dataset.trackTo) data.to = tracked.dataset.trackTo;
    return [tracked.dataset.track, data];
  }

  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return null;
  const href = link.href;
  const page = location.pathname;

  if (href.startsWith("mailto:")) return ["email-open", { page }];
  if (/\.pdf($|\?)/.test(href)) {
    return ["cv-download", { language: href.includes("cv-pl") ? "pl" : "en", page }];
  }

  const url = new URL(href, location.href);
  if (url.origin === location.origin) return null;

  const clean = href.replace(/\/$/, "");
  const profile = profiles.find((item) => clean === item.url);
  if (profile) return ["profile", { site: profile.name, page }];
  return ["outbound", { host: url.hostname.replace(/^www\./, ""), page }];
}

export function Analytics() {
  useEffect(() => {
    if (!websiteId) return;
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      if (!(event.target instanceof Element)) return;
      const found = describe(event.target);
      if (!found) return;
      const umami = (window as Window & { umami?: Umami }).umami;
      umami?.track(found[0], found[1]);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);

  if (!websiteId) return null;

  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      data-domains={domains}
      strategy="afterInteractive"
    />
  );
}
