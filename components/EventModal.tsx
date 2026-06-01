"use client";

import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { LectureEvent } from "@/lib/sheets";
import { useEffect } from "react";

interface Props {
  date: Date;
  events: LectureEvent[];
  onClose: () => void;
}

export default function EventModal({ date, events, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 모달 헤더 */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
              {format(date, "yyyy년", { locale: ko })}
            </p>
            <h3 className="text-xl font-bold text-gray-900">
              {format(date, "M월 d일 (eee)", { locale: ko })}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 강의 목록 */}
        <div className="px-6 py-4 space-y-4">
          {events.map((ev) => (
            <div key={ev.id} className="rounded-xl border border-gray-200 overflow-hidden">
              {/* 카드 상단 - 과정분류별 색상 */}
              <div className={`px-4 py-3 ${
                ev.cat === "CEO 과정"
                  ? "bg-gradient-to-r from-blue-700 to-blue-500"
                  : ev.cat === "실무자 과정"
                  ? "bg-gradient-to-r from-green-700 to-green-500"
                  : "bg-gradient-to-r from-orange-600 to-orange-400"
              }`}>
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-white/90 text-xs font-semibold bg-white/20 px-2 py-0.5 rounded-full">{ev.session}</span>
                    {ev.sub && <span className="text-white/90 text-xs font-semibold bg-white/20 px-2 py-0.5 rounded-full">{ev.sub}</span>}
                    {ev.method && <span className="text-white/80 text-xs">{ev.method}</span>}
                  </div>
                  {ev.lunchProvided && (
                    <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                      🍱 중식 제공
                    </span>
                  )}
                </div>
                <h4 className="text-white font-bold text-base mt-1.5 leading-tight">
                  {ev.title}
                </h4>
                {ev.cat && <p className="text-white/70 text-xs mt-0.5">{ev.cat}</p>}
              </div>

              {/* 카드 하단 */}
              <div className="px-4 py-3 space-y-2 bg-gray-50">
                <InfoRow
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                  label="강사"
                  value={ev.instructor}
                />
                <InfoRow
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                  label="시간"
                  value={
                    ev.startTime && ev.endTime
                      ? `${ev.startTime} ~ ${ev.endTime}${ev.hours ? "  (" + ev.hours + ")" : ""}`
                      : ev.startTime || "-"
                  }
                />
                <InfoRow
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  }
                  label="지역"
                  value={ev.location}
                />
                {ev.level && (
                  <InfoRow
                    icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
                    label="난이도"
                    value={ev.level}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 pb-5">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-colors text-sm"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span className="text-gray-400 flex-shrink-0">{icon}</span>
      <span className="text-gray-400 w-8 flex-shrink-0">{label}</span>
      <span className="font-medium text-gray-800">{value || "-"}</span>
    </div>
  );
}
