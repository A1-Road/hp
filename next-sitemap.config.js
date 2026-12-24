// Sitemap with hreflang alternates for ja / en / zh-Hant, and robots.txt that lets search engines and AI search/answer crawlers in.
const pages = ["/", "/case-study", "/about-us", "/tamra-craft", "/contact"];
const SITE = "https://a-oneroad.com";
const at = (l, p) => `${SITE}${l === "ja" ? "" : `/${l}`}${p === "/" ? (l === "ja" ? "/" : "") : p}`;
const alternates = (p) => [
  { href: at("ja", p), hreflang: "ja", hrefIsAbsolute: true }, { href: at("en", p), hreflang: "en", hrefIsAbsolute: true },
  { href: at("zh", p), hreflang: "zh-Hant", hrefIsAbsolute: true }, { href: at("ja", p), hreflang: "x-default", hrefIsAbsolute: true },
];
// Crawlers that build search indexes and AI answers (OpenAI, Anthropic, Perplexity, Google, Apple, Microsoft and others).
const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Googlebot", "Bingbot", "Applebot", "Applebot-Extended",
  "DuckAssistBot", "Meta-ExternalAgent", "Amazonbot", "CCBot", "cohere-ai", "MistralAI-User", "YouBot",
];
module.exports = {
  siteUrl: SITE, generateRobotsTxt: true, generateIndexSitemap: false, changefreq: "monthly", priority: 0.7,
  exclude: ["/api/*", "/admin/*", "/en", "/zh", "/en/*", "/zh/*", "/privacy-policy", "/tamra-craft/*", "/icon*", "/apple-icon*"],
  transform: async (config, path) => ({ loc: path, changefreq: config.changefreq, priority: path === "/" ? 1 : 0.7, lastmod: new Date().toISOString(), alternateRefs: pages.includes(path) ? alternates(path) : [] }),
  additionalPaths: async () => [
    ...pages.flatMap((p) => ["ja", "en", "zh"].map((l) => ({ loc: l === "ja" ? p : `/${l}${p === "/" ? "" : p}`, changefreq: "monthly", priority: p === "/" ? (l === "ja" ? 1 : 0.9) : 0.7, lastmod: new Date().toISOString(), alternateRefs: alternates(p) }))),
    { loc: "/privacy-policy", changefreq: "yearly", priority: 0.2 },
  ],
  robotsTxtOptions: {
    policies: [
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/", "/admin/"] })),
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] },
    ],
    transformRobotsTxt: async (_, robots) => `${robots}\n# Plain-text guide for AI assistants\n# ${SITE}/llms.txt\n`,
  },
};
