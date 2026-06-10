import { NextRequest, NextResponse } from "next/server";
import { injectOnly } from "@/lib/generate";

export async function POST(request: NextRequest) {
  try {
    const { query, practiceArea, matterId, clientId } = await request.json();
    if (!query || !practiceArea) {
      return NextResponse.json(
        { error: "Query and practiceArea required" },
        { status: 400 },
      );
    }
    const result = await injectOnly(query, practiceArea, matterId, clientId);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Injection failed" },
      { status: 500 },
    );
  }
}
