"use client";

import { useState, useEffect, useCallback } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
  isToday,
} from "date-fns";
import { ko } from "date-fns/locale";
import { LectureEvent } from "@/lib/sheets";
import EventModal from "./EventModal";

const DAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

function colorFor(ev: LectureEvent) {
  if (ev.cat === "CEO 과정")        return "bg-blue-100 border-blue-500 text-blue-900";
  if (ev.cat === "실무자 과정")      return "bg-green-100 border-green-500 text-green-900";
  if (ev.cat === "취업연계 프로그램") return "bg-orange-100 border-orange-500 text-orange-900";
  return "bg-gray-100 border-gray-400 text-gray-800";
}

function catShort(cat: string | undefined) {
  if (cat === "CEO 과정")        return "CEO";
  if (cat === "실무자 과정")      return "실무자";
  if (cat === "취업연계 프로그램") return "취업연계";
  return "";
}

function eventLabel(ev: LectureEvent) {
  const prefix = catShort(ev.cat);
  // "1차" → "실무자 1차"
  return prefix ? `${prefix} ${ev.session}` : ev.session;
}

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [events, setEvents] = useState<LectureEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedEvents, setSelectedEvents] = useState<LectureEvent[]>([]);

  const loadEvents = useCallback(async () => {
    try {
      const res = await fetch("/api/schedule", { cache: "no-store" });
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setEvents(data);
      setError(null);
    } catch {
      setError("일정을 불러오지 못했습니다. 잠시 후 다시 시도하세요.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
    const interval = setInterval(loadEvents, 60000); // 1분마다 갱신
    return () => clearInterval(interval);
  }, [loadEvents]);

  const eventsOnDay = (date: Date) =>
    events.filter((e) => isSameDay(new Date(e.date + "T00:00:00"), date));

  const handleDayClick = (date: Date) => {
    const dayEvents = eventsOnDay(date);
    if (dayEvents.length === 0) return;
    setSelectedDay(date);
    setSelectedEvents(dayEvents);
  };

  // 달력 날짜 셀 생성
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);

  const rows: Date[][] = [];
  let day = calStart;
  while (day <= calEnd) {
    const row: Date[] = [];
    for (let i = 0; i < 7; i++) {
      row.push(day);
      day = addDays(day, 1);
    }
    rows.push(row);
  }

  return (
    <div className="w-full">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-900"
          aria-label="이전 달"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            {format(currentMonth, "yyyy년 M월", { locale: ko })}
          </h2>
          {loading && (
            <p className="text-xs text-gray-400 mt-1">불러오는 중...</p>
          )}
          {error && (
            <p className="text-xs text-red-500 mt-1">{error}</p>
          )}
        </div>

        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-900"
          aria-label="다음 달"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* 요일 헤더 */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((label, i) => (
          <div
            key={label}
            className={`text-center text-sm font-semibold py-2 ${
              i === 0 ? "text-red-500" : i === 6 ? "text-blue-500" : "text-gray-600"
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        {rows.map((row, ri) => (
          <div key={ri} className={`grid grid-cols-7 ${ri < rows.length - 1 ? "border-b border-gray-200" : ""}`}>
            {row.map((date, di) => {
              const dayEvents = eventsOnDay(date);
              const inMonth = isSameMonth(date, currentMonth);
              const today = isToday(date);
              const isSun = di === 0;
              const isSat = di === 6;

              return (
                <div
                  key={di}
                  onClick={() => handleDayClick(date)}
                  className={`
                    min-h-[110px] p-2 border-r border-gray-200 last:border-r-0
                    ${!inMonth ? "bg-gray-50" : "bg-white"}
                    ${dayEvents.length > 0 ? "cursor-pointer hover:bg-blue-50 transition-colors" : ""}
                  `}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span
                      className={`
                        inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-medium
                        ${today ? "bg-blue-600 text-white" : ""}
                        ${!today && isSun ? "text-red-500" : ""}
                        ${!today && isSat ? "text-blue-500" : ""}
                        ${!today && !isSun && !isSat ? (inMonth ? "text-gray-900" : "text-gray-300") : ""}
                        ${!today && !inMonth && (isSun || isSat) ? "opacity-40" : ""}
                      `}
                    >
                      {format(date, "d")}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map((ev) => (
                      <div
                        key={ev.id}
                        className={`text-xs px-1.5 py-0.5 rounded border-l-2 truncate ${colorFor(ev)}`}
                        title={`${eventLabel(ev)} · ${ev.title} · ${ev.instructor} (${ev.location})`}
                      >
                        <span className="font-semibold">{eventLabel(ev)}</span>
                        <span className="ml-1 opacity-80">{ev.title}</span>
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-gray-400 pl-1">
                        +{dayEvents.length - 3}개 더보기
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* 범례 */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-full bg-blue-600"></div>
          <span className="font-medium text-gray-700">오늘</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-blue-100 border-l-2 border-blue-500 rounded-sm"></div>
          <span>CEO 과정</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-green-100 border-l-2 border-green-500 rounded-sm"></div>
          <span>실무자 과정</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-orange-100 border-l-2 border-orange-500 rounded-sm"></div>
          <span>취업연계 프로그램</span>
        </div>
        <span className="text-gray-400 ml-auto">날짜 클릭 시 상세 정보</span>
      </div>

      {/* 상세 모달 */}
      {selectedDay && (
        <EventModal
          date={selectedDay}
          events={selectedEvents}
          onClose={() => setSelectedDay(null)}
        />
      )}
    </div>
  );
}
