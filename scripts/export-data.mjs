// Run: node scripts/export-data.mjs
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

// xlsx 라이브러리로 엑셀 파싱
const { default: XLSX } = await import("xlsx");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const excelPath = path.resolve(__dirname, "../../KTO_WBS_자동화.xlsx");
const outPath = path.resolve(__dirname, "../data/courses.json");

mkdirSync(path.dirname(outPath), { recursive: true });

const wb = XLSX.readFile(excelPath);
const ws = wb.Sheets["강의DB"];
const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });

// 헤더: NO 과정분류 차수 월 일 요일 운영시간 시간 지역 하위과정 난이도 기간 방법 연계사업 교육명 강사 중식 교육일
const events = [];
for (let i = 1; i < rows.length; i++) {
  const r = rows[i];
  if (!r[0]) continue;

  const mon = parseInt(String(r[3]).replace(/\D/g, "")) || 0;
  const dayStr = String(r[4] || "");
  const dayMatch = dayStr.match(/\d+/);
  const day = dayMatch ? parseInt(dayMatch[0]) : 0;
  const dayEndMatch = dayStr.match(/\d+~(\d+)/);
  const dayEnd = dayEndMatch ? parseInt(dayEndMatch[1]) : day;

  if (!mon || !day) continue;

  const timeRange = String(r[6] || "");
  const [startTime = "", endTime = ""] = timeRange.split("~");

  // 연속 일정이면 날짜별로 분리
  for (let d = day; d <= dayEnd; d++) {
    const dateStr = `2026-${String(mon).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    events.push({
      id: `${r[0]}-${d}`,
      date: dateStr,
      session: String(r[2] || ""),       // 차수
      title: String(r[14] || ""),        // 교육명
      instructor: String(r[15] || ""),   // 강사
      startTime: startTime.trim(),
      endTime: endTime.trim(),
      location: String(r[8] || ""),      // 지역
      lunchProvided: ["제공", "O", "o", "y"].includes(String(r[16] || "").trim()),
      // 추가 필드
      cat: String(r[1] || ""),
      sub: String(r[9] || ""),
      method: String(r[12] || ""),
      level: String(r[10] || ""),
      hours: String(r[7] || ""),
    });
  }
}

writeFileSync(outPath, JSON.stringify(events, null, 2), "utf-8");
console.log(`✅ ${events.length}개 이벤트 → ${outPath}`);
