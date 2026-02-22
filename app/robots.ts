import { NextResponse } from "next/server";

export function GET() {
  const robots = `
User-agent: *
Allow: /
Disallow: *?lightbox=

Sitemap: https://fixrightnashville.com/sitemap.xml
`;
  return new NextResponse(robots, {
    headers: { "Content-Type": "text/plain" },
  });
}
