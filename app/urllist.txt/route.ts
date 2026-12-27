import sitemap from "../sitemap";

export const revalidate = 3600;

// Lista svih adresa, generise se iz istog izvora kao sitemap.xml pa se sama azurira.
export async function GET() {
  const items = await sitemap();
  const urls = Array.from(new Set(items.map((i) => i.url)));
  return new Response(urls.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
