import Calendar from "@/components/Calendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">강의 일정 대시보드</h1>
            <p className="text-xs text-gray-500">실시간 업데이트 · 날짜 클릭 시 상세 정보 확인</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Calendar />
      </div>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 pb-8">
        <div className="text-center text-xs text-gray-400">
          2026 KTO 교육과정 시행계획 · 데이터 출처: KTO_WBS_자동화.xlsx
        </div>
      </footer>
    </main>
  );
}
