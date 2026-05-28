import BookMapDemo from "@/components/BookMapDemo";
import WaitlistForm from "@/components/WaitlistForm";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-xl">🗺️</span>
          <span className="font-bold text-lg tracking-tight">BookMap</span>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-700 font-medium">
          베타 준비 중
        </span>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-16 pb-12 text-center">
        <div className="animate-fadeInUp">
          <span className="inline-block text-xs px-3 py-1.5 rounded-full bg-green-100 text-green-700 font-medium mb-6">
            AI 도서 추천 서비스
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-6 text-[var(--foreground)]">
            키워드 하나로,
            <br />
            <span className="text-[var(--accent)]">읽어야 할 책의 지도</span>를 만듭니다.
          </h1>
          <p className="text-lg text-[var(--muted)] leading-relaxed max-w-xl mx-auto">
            AI가 두 방향으로 책을 분류합니다.
            <br />
            전문가처럼 깊어지고, 사상가처럼 넓어지세요.
          </p>
        </div>

        {/* Two directions preview */}
        <div className="grid grid-cols-2 gap-4 mt-10 mb-12 animate-fadeInUp delay-200">
          <div className="bg-white border border-[var(--border)] rounded-2xl p-5 text-left hover:shadow-md transition-shadow">
            <div className="text-2xl mb-2">📚</div>
            <h3 className="font-bold text-sm mb-1 text-[var(--accent)]">A. 전문 깊이</h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              키워드 직결 분야를
              <br />
              입문 → 심화 → 응용 순으로
            </p>
          </div>
          <div className="bg-white border border-[var(--border)] rounded-2xl p-5 text-left hover:shadow-md transition-shadow">
            <div className="text-2xl mb-2">🌿</div>
            <h3 className="font-bold text-sm mb-1 text-[var(--accent)]">B. 사고의 확장</h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              소설·에세이·철학·인문 등
              <br />
              장르별 연계 도서로
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-8 shadow-sm animate-fadeInUp delay-300">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-2 text-xs text-[var(--muted)]">BookMap 데모</span>
          </div>
          <BookMapDemo />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-[var(--border)] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2">어떻게 작동하나요?</h2>
          <p className="text-center text-[var(--muted)] text-sm mb-12">
            세 단계로 완성되는 나만의 책 지도
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "키워드 입력",
                desc: "관심 주제나 탐구하고 싶은 키워드를 자유롭게 입력합니다.",
                icon: "🔍",
              },
              {
                step: "02",
                title: "AI 분석",
                desc: "AI가 전문 깊이와 사고의 확장, 두 방향으로 핵심 도서를 선별합니다.",
                icon: "🤖",
              },
              {
                step: "03",
                title: "책 지도 완성",
                desc: "난이도순 읽기 경로와 각 도서가 연결되는 이유를 함께 제시합니다.",
                icon: "🗺️",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-xs font-mono text-[var(--accent)] mb-2">{item.step}</div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For whom */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center mb-10">이런 분께 딱 맞습니다</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: "🔬", text: "한 분야를 깊게 파고들면서 관련 전문서를 체계적으로 읽고 싶은 분" },
            { icon: "🌐", text: "같은 주제를 소설·철학·인문 등 다양한 시각으로 넓히고 싶은 분" },
            { icon: "😵", text: "서점에서 뭘 골라야 할지 몰라 결국 베스트셀러만 사는 분" },
            { icon: "📋", text: "체계적인 독서 로드맵을 원하지만 직접 정리할 시간이 없는 분" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex gap-4 bg-white border border-[var(--border)] rounded-2xl p-5 hover:shadow-sm transition-shadow"
            >
              <span className="text-2xl shrink-0">{item.icon}</span>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Waitlist CTA */}
      <section className="bg-[var(--accent)] px-6 py-16">
        <div className="max-w-xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">얼리어답터로 참여하세요</h2>
          <p className="text-green-200 mb-8 leading-relaxed">
            베타 오픈 시 가장 먼저 알림을 받고,
            <br />첫 번째 책 지도를 무료로 만들어보세요.
          </p>
          <div className="bg-white rounded-2xl p-6">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-xs text-[var(--muted)] border-t border-[var(--border)]">
        <div className="flex items-center justify-center gap-1 mb-2">
          <span>🗺️</span>
          <span className="font-bold text-sm text-[var(--foreground)]">BookMap</span>
        </div>
        <p>© 2025 BookMap. 모든 권리 보유.</p>
      </footer>
    </main>
  );
}
