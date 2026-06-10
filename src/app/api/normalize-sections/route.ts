import { NextRequest, NextResponse } from "next/server";
import { normalizeSections } from "@/lib/section-normalizer";

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();
    if (!text) {
      return NextResponse.json({ error: "Text required" }, { status: 400 });
    }
    const result = await normalizeSections(text);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Normalization failed" },
      { status: 500 },
    );
  }
}
