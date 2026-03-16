import { NextResponse } from "next/server";
import { songs } from "@/lib/data/songs";

export async function GET() {
  return NextResponse.json(songs);
}
