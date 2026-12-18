import { site } from "@/lib/site";

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: "Frontend Developer",
      url: site.url,
      sameAs: Object.values(site.profiles).map((profile) => profile.url),
      knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "GSAP", "Three.js"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: ["en", "pl"],
      about: { "@id": `${site.url}/#person` },
    },
  ],
};

export function PersonData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
