import { NextResponse } from "next/server";
import { getMatters } from "@/lib/repository";

export async function GET() {
  const matters = await getMatters();
  return NextResponse.json(matters);
}
