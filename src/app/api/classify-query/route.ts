import { NextRequest, NextResponse } from "next/server";
import { classifyOnly } from "@/lib/generate";

export async function POST(request: NextRequest) {
  try {
    const { query, matterId } = await request.json();
    if (!query) {
      return NextResponse.json({ error: "Query required" }, { status: 400 });
    }
    const result = await classifyOnly(query, matterId);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Classification failed" },
      { status: 500 },
    );
  }
}
