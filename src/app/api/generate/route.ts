import { NextRequest, NextResponse } from "next/server";
import { generateAllLevels } from "@/lib/generate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, matterId, useLLMClassification } = body;

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 },
      );
    }

    const result = await generateAllLevels(
      query,
      matterId,
      useLLMClassification ?? false,
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 },
    );
  }
}
