import { ARTICLES_BY_DATE, SITE_URL } from "@/lib/data";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = ARTICLES_BY_DATE.map((a) => {
    const url = `${SITE_URL}/journal/${a.id}`;
    return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${a.published}T09:00:00+05:30`).toUTCString()}</pubDate>
      <category>${esc(a.category)}</category>
      <description>${esc(a.description)}</description>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Ember &amp; Oak Journal</title>
    <link>${SITE_URL}/journal</link>
    <atom:link href="${SITE_URL}/journal/feed.xml" rel="self" type="application/rss+xml" />
    <description>Notes from a pure vegetarian, wood-fired kitchen on VIP Road, Ahmedabad.</description>
    <language>en-IN</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
