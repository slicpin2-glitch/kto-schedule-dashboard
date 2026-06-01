import { readFileSync } from "fs";
import path from "path";

export interface LectureEvent {
  id: string;
  date: string;       // YYYY-MM-DD
  session: string;    // 차수
  title: string;      // 강의명
  instructor: string; // 강사명
  startTime: string;  // HH:MM
  endTime: string;    // HH:MM
  location: string;   // 지역
  lunchProvided: boolean;
  cat?: string;       // 과정분류
  sub?: string;       // 하위과정 (AI/AX/Data)
  method?: string;    // 방법
  level?: string;     // 난이도
  hours?: string;     // 시간
}

export async function fetchSchedule(): Promise<LectureEvent[]> {
  const dataPath = path.join(process.cwd(), "data", "courses.json");
  const raw = readFileSync(dataPath, "utf-8");
  return JSON.parse(raw) as LectureEvent[];
}
