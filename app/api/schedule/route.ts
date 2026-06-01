import { NextResponse } from "next/server";
import { fetchSchedule } from "@/lib/sheets";

export const revalidate = 60; // 60초마다 캐시 갱신

export async function GET() {
  try {
    const events = await fetchSchedule();
    return NextResponse.json(events);
  } catch (error) {
    console.error("Google Sheets fetch error:", error);
    return NextResponse.json(
      { error: "일정을 불러오는 데 실패했습니다." },
      { status: 500 }
    );
  }
}
