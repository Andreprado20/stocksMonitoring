import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get("ticker");
  
  if (!ticker) {
    return new NextResponse("Ticker parameter is required", { status: 400 });
  }

  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
    const cleanBase = baseUrl.replace(/\/+$/, "");
    const url = `${cleanBase}/${ticker.toLowerCase()}/`;
    
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return new NextResponse(`Failed to fetch from investidor10: ${response.statusText}`, { status: response.status });
    }

    const html = await response.text();
    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, max-age=0, must-revalidate",
      },
    });
  } catch (err: any) {
    console.error("Proxy error fetching stock HTML:", err);
    return new NextResponse(err.message || "Internal Server Error", { status: 500 });
  }
}
