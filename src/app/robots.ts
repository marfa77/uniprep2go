import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/site";

const aiCrawlers = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-Web",
  "Anthropic-AI",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/stripe/"],
      },
      // Cut UTM catalog duplicates that flooded GSC after llms.txt was listed as Sitemap.
      // AI bots keep full Allow via their own rules below; /llms.txt stays crawlable.
      // Brave Search crawler does not advertise a distinct UA — it follows Googlebot
      // robots rules (search.brave.com/help/brave-search-crawler). Do not Disallow
      // Googlebot paths we still want Brave to fetch.
      {
        userAgent: "Googlebot",
        allow: "/",
        // UTM LLM catalog dupes. Markdown mirrors stay crawlable so Googlebot sees their
        // X-Robots-Tag: noindex and rel=canonical headers.
        // Googlebot ignores the "*" group once it has its own, so private paths repeat here.
        disallow: ["/admin", "/api/stripe/", "/*?utm_source=llm"],
      },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
    ],
    // Only the HTML sitemap. /llms.txt + /llms-full.txt stay linked from GEO surfaces
    // and llm-sitemap.xml — never declare them as Sitemap: again.
    sitemap: [`${siteConfig.url}/sitemap.xml`],
    host: siteConfig.url,
  };
}
