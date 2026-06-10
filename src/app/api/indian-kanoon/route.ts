import { NextRequest, NextResponse } from "next/server";
import { searchIndianKanoon } from "@/lib/indian-kanoon";

export async function POST(request: NextRequest) {
  try {
    const { query, maxResults } = await request.json();
    if (!query) {
      return NextResponse.json({ error: "Query required" }, { status: 400 });
    }
    const result = await searchIndianKanoon(query, maxResults ?? 5);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "IK search failed" },
      { status: 500 },
    );
  }
}
