"use client";

import { useState } from "react";

type Book = {
  title: string;
  author: string;
  level?: "입문" | "이론" | "심화" | "응용";
  reason: string;
};

type BookMapData = {
  keyword: string;
  depthBooks: {
    category: string;
    books: Book[];
  }[];
  expansionBooks: {
    genre: string;
    emoji: string;
    books: Book[];
  }[];
};

const SAMPLE_DATA: Record<string, BookMapData> = {
  행동경제학: {
    keyword: "행동경제학",
    depthBooks: [
      {
        category: "인지심리학 기초",
        books: [
          {
            title: "생각에 관한 생각",
            author: "다니엘 카너먼",
            level: "입문",
            reason:
              "시스템 1·2 사고 모델로 행동경제학의 심리적 토대를 설명하는 필수 입문서",
          },
          {
            title: "넛지",
            author: "리처드 탈러·캐스 선스타인",
            level: "이론",
            reason: "선택 설계와 기본값 효과—행동경제학의 정책 적용 이론의 핵심",
          },
        ],
      },
      {
        category: "행동경제학 이론",
        books: [
          {
            title: "상식 밖의 경제학",
            author: "댄 애리얼리",
            level: "이론",
            reason: "가격·앵커링·사회적 규범이 의사결정에 미치는 영향을 실험으로 증명",
          },
          {
            title: "예측 가능한 비이성",
            author: "댄 애리얼리",
            level: "심화",
            reason: "인간의 비합리적 패턴이 왜 '예측 가능'한지 심층 분석",
          },
        ],
      },
      {
        category: "실전 적용",
        books: [
          {
            title: "행동경제학 마케팅",
            author: "남수현",
            level: "응용",
            reason: "손실 회피·프레이밍 효과를 실제 마케팅 전략에 적용하는 실무 가이드",
          },
        ],
      },
    ],
    expansionBooks: [
      {
        genre: "소설",
        emoji: "📖",
        books: [
          {
            title: "파친코",
            author: "이민진",
            reason: "세대를 넘긴 경제적 선택의 누적이 삶을 어떻게 구성하는지 서사로 보여줌",
          },
        ],
      },
      {
        genre: "에세이",
        emoji: "✍️",
        books: [
          {
            title: "돈의 속성",
            author: "김승호",
            reason: "돈을 다루는 심리와 습관—행동경제학 원리를 실생활 언어로 풀어낸 에세이",
          },
        ],
      },
      {
        genre: "철학",
        emoji: "🧠",
        books: [
          {
            title: "정의란 무엇인가",
            author: "마이클 샌델",
            reason: "경제적 합리성의 한계를 윤리·공동선의 관점에서 재검토",
          },
        ],
      },
      {
        genre: "인문",
        emoji: "🌍",
        books: [
          {
            title: "사피엔스",
            author: "유발 하라리",
            reason: "인류의 경제 행동을 거시적 역사 흐름에서 바라보는 시각 제공",
          },
        ],
      },
    ],
  },
  인공지능: {
    keyword: "인공지능",
    depthBooks: [
      {
        category: "AI 기초 이해",
        books: [
          {
            title: "AI 슈퍼파워",
            author: "카이푸 리",
            level: "입문",
            reason: "미·중 AI 경쟁 구도 속에서 AI의 현재와 미래를 조망하는 입문서",
          },
          {
            title: "딥러닝",
            author: "이안 굿펠로우 외",
            level: "이론",
            reason: "딥러닝의 수학적·알고리즘적 토대를 체계적으로 다루는 표준 교재",
          },
        ],
      },
      {
        category: "LLM·생성AI",
        books: [
          {
            title: "GPT-4와 챗GPT 활용법",
            author: "올리버 케언즈",
            level: "심화",
            reason: "대형 언어 모델의 작동 원리와 프롬프트 엔지니어링 실전 가이드",
          },
        ],
      },
      {
        category: "AI 철학·사회",
        books: [
          {
            title: "인간은 필요 없다",
            author: "제리 카플란",
            level: "응용",
            reason: "자동화가 노동시장과 사회 구조에 미치는 영향을 비판적으로 분석",
          },
        ],
      },
    ],
    expansionBooks: [
      {
        genre: "소설",
        emoji: "📖",
        books: [
          {
            title: "클라라와 태양",
            author: "가즈오 이시구로",
            reason: "AI 관점에서 인간의 감정·유대·존재를 탐구하는 부커상 수상작",
          },
        ],
      },
      {
        genre: "철학",
        emoji: "🧠",
        books: [
          {
            title: "마음의 사회",
            author: "마빈 민스키",
            reason: "지능과 의식의 본질을 다수의 미세 에이전트로 설명하는 AI 철학의 고전",
          },
        ],
      },
      {
        genre: "사회과학",
        emoji: "🏛️",
        books: [
          {
            title: "제2의 기계 시대",
            author: "에릭 브린욜프슨·앤드루 맥아피",
            reason: "디지털 기술이 경제 불평등과 사회 구조를 어떻게 재편하는지 분석",
          },
        ],
      },
      {
        genre: "에세이",
        emoji: "✍️",
        books: [
          {
            title: "나는 AI다",
            author: "김대식",
            reason: "뇌과학자의 시각으로 AI와 인간 의식의 경계를 탐색하는 국내 에세이",
          },
        ],
      },
    ],
  },
  기후변화: {
    keyword: "기후변화",
    depthBooks: [
      {
        category: "기후과학 기초",
        books: [
          {
            title: "기후변화의 심리학",
            author: "조지 마샬",
            level: "입문",
            reason: "왜 우리는 기후변화를 알면서도 행동하지 않는지 심리학적으로 탐구",
          },
          {
            title: "지구 온도 이야기",
            author: "가브리엘 워커",
            level: "이론",
            reason: "빙하코어부터 온실가스까지 기후 메커니즘을 과학적으로 서술",
          },
        ],
      },
      {
        category: "탄소경제·정책",
        books: [
          {
            title: "그린 뉴딜",
            author: "제러미 리프킨",
            level: "심화",
            reason: "탈탄소 경제로의 전환 경로와 정책 프레임워크 제시",
          },
        ],
      },
      {
        category: "실천과 기술",
        books: [
          {
            title: "드로다운",
            author: "폴 호컨",
            level: "응용",
            reason: "100가지 기후 솔루션을 탄소 감축 효과 순으로 정리한 실천 가이드",
          },
        ],
      },
    ],
    expansionBooks: [
      {
        genre: "소설",
        emoji: "📖",
        books: [
          {
            title: "MaddAddam",
            author: "마거릿 애트우드",
            reason: "생태 붕괴 이후 세계를 그린 디스토피아—기후 위기의 서사적 상상",
          },
        ],
      },
      {
        genre: "철학",
        emoji: "🧠",
        books: [
          {
            title: "인류세란 무엇인가",
            author: "클라이브 해밀턴",
            reason: "지질학적 시대로서 인류세의 의미와 인간 중심주의 비판",
          },
        ],
      },
      {
        genre: "인문",
        emoji: "🌍",
        books: [
          {
            title: "이 모든 것이 사라지기 전에",
            author: "웬 스테파노",
            reason: "기후 위기와 인간의 관계를 감성적 언어로 풀어낸 자연 에세이",
          },
        ],
      },
      {
        genre: "사회과학",
        emoji: "🏛️",
        books: [
          {
            title: "이 불평등한 세상",
            author: "제이슨 히켈",
            reason: "기후 위기와 경제 불평등의 구조적 연결고리를 비판적으로 분석",
          },
        ],
      },
    ],
  },
};

const LEVEL_COLORS: Record<string, string> = {
  입문: "bg-green-100 text-green-700",
  이론: "bg-blue-100 text-blue-700",
  심화: "bg-purple-100 text-purple-700",
  응용: "bg-orange-100 text-orange-700",
};

const SUGGESTED_KEYWORDS = ["행동경제학", "인공지능", "기후변화"];

export default function BookMapDemo() {
  const [input, setInput] = useState("");
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"depth" | "expansion">("depth");
  const [expandedBook, setExpandedBook] = useState<string | null>(null);

  const data = activeKeyword ? SAMPLE_DATA[activeKeyword] : null;

  function handleSearch(keyword: string) {
    const normalized = keyword.trim();
    if (!normalized) return;

    setIsLoading(true);
    setActiveKeyword(null);
    setExpandedBook(null);

    setTimeout(() => {
      const matched = Object.keys(SAMPLE_DATA).find((k) => normalized.includes(k));
      setActiveKeyword(matched || "행동경제학");
      setIsLoading(false);
      setActiveTab("depth");
    }, 1400);
  }

  return (
    <div className="w-full">
      {/* Search bar */}
      <div className="relative flex gap-2 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(input)}
          placeholder="관심 키워드를 입력하세요 (예: 행동경제학)"
          className="flex-1 px-5 py-4 rounded-xl border-2 border-[var(--border)] bg-white text-base focus:outline-none focus:border-[var(--accent)] transition-colors placeholder:text-gray-400"
        />
        <button
          onClick={() => handleSearch(input)}
          disabled={isLoading}
          className="px-6 py-4 bg-[var(--accent)] text-white rounded-xl font-medium hover:bg-[var(--accent-light)] transition-colors disabled:opacity-60 disabled:cursor-wait whitespace-nowrap"
        >
          {isLoading ? "분석 중..." : "지도 만들기"}
        </button>
      </div>

      {/* Suggested keywords */}
      {!activeKeyword && !isLoading && (
        <div className="flex gap-2 flex-wrap mb-2">
          <span className="text-sm text-[var(--muted)]">샘플 키워드:</span>
          {SUGGESTED_KEYWORDS.map((kw) => (
            <button
              key={kw}
              onClick={() => {
                setInput(kw);
                handleSearch(kw);
              }}
              className="text-sm px-3 py-1 rounded-full border border-[var(--border)] bg-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              {kw}
            </button>
          ))}
        </div>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="animate-fadeIn">
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-[var(--border)]" />
              <div className="absolute inset-0 rounded-full border-4 border-t-[var(--accent)] animate-spin" />
            </div>
            <div className="text-center">
              <p className="text-[var(--accent)] font-medium">책 지도를 그리는 중...</p>
              <p className="text-sm text-[var(--muted)] mt-1">AI가 두 방향으로 도서를 분류하고 있습니다</p>
            </div>
          </div>
        </div>
      )}

      {/* Result */}
      {data && !isLoading && (
        <div className="animate-scaleIn">
          {/* Keyword badge */}
          <div className="flex items-center gap-3 mb-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white rounded-full text-sm font-medium">
              <span>🗺️</span>
              <span>{data.keyword}</span>
            </div>
            <span className="text-[var(--muted)] text-sm">의 책 지도</span>
          </div>

          {/* Tab switcher */}
          <div className="flex gap-1 mb-5 p-1 bg-[var(--border)] rounded-xl w-fit">
            <button
              onClick={() => setActiveTab("depth")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "depth"
                  ? "bg-white text-[var(--accent)] shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              📚 A. 전문 깊이
            </button>
            <button
              onClick={() => setActiveTab("expansion")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "expansion"
                  ? "bg-white text-[var(--accent)] shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              🌿 B. 사고의 확장
            </button>
          </div>

          {/* Depth view */}
          {activeTab === "depth" && (
            <div className="space-y-4 animate-fadeIn">
              <p className="text-xs text-[var(--muted)] mb-3">
                키워드 직결 도서 · 난이도순 읽기 경로
              </p>
              {data.depthBooks.map((cat, ci) => (
                <div key={ci} className="relative pl-6">
                  {/* Vertical line */}
                  {ci < data.depthBooks.length - 1 && (
                    <div className="absolute left-2.5 top-8 bottom-0 w-0.5 bg-[var(--border)]" />
                  )}
                  {/* Circle */}
                  <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-[var(--accent)] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{ci + 1}</span>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-[var(--accent)] mb-2">{cat.category}</h4>
                    <div className="space-y-2">
                      {cat.books.map((book, bi) => (
                        <div
                          key={bi}
                          onClick={() =>
                            setExpandedBook(
                              expandedBook === `d-${ci}-${bi}` ? null : `d-${ci}-${bi}`
                            )
                          }
                          className="bg-white border border-[var(--border)] rounded-xl p-4 cursor-pointer hover:border-[var(--accent-light)] hover:shadow-sm transition-all"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-medium text-sm">『{book.title}』</span>
                                {book.level && (
                                  <span
                                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                      LEVEL_COLORS[book.level]
                                    }`}
                                  >
                                    {book.level}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[var(--muted)] mt-0.5">{book.author}</p>
                            </div>
                            <span className="text-[var(--muted)] text-xs mt-0.5 shrink-0">
                              {expandedBook === `d-${ci}-${bi}` ? "▲" : "▼"}
                            </span>
                          </div>
                          {expandedBook === `d-${ci}-${bi}` && (
                            <p className="text-xs text-[var(--muted)] mt-2 pt-2 border-t border-[var(--border)] leading-relaxed animate-fadeIn">
                              💡 {book.reason}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Expansion view */}
          {activeTab === "expansion" && (
            <div className="animate-fadeIn">
              <p className="text-xs text-[var(--muted)] mb-3">
                장르별 연계 도서 · 사고를 넓히는 독서 경로
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.expansionBooks.map((genre, gi) => (
                  <div
                    key={gi}
                    className="bg-white border border-[var(--border)] rounded-xl p-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">{genre.emoji}</span>
                      <span className="font-semibold text-sm text-[var(--accent)]">
                        {genre.genre}
                      </span>
                    </div>
                    {genre.books.map((book, bi) => (
                      <div
                        key={bi}
                        onClick={() =>
                          setExpandedBook(
                            expandedBook === `e-${gi}-${bi}` ? null : `e-${gi}-${bi}`
                          )
                        }
                        className="cursor-pointer"
                      >
                        <p className="font-medium text-sm">『{book.title}』</p>
                        <p className="text-xs text-[var(--muted)]">{book.author}</p>
                        {expandedBook === `e-${gi}-${bi}` && (
                          <p className="text-xs text-[var(--muted)] mt-2 pt-2 border-t border-[var(--border)] leading-relaxed animate-fadeIn">
                            💡 {book.reason}
                          </p>
                        )}
                        {expandedBook !== `e-${gi}-${bi}` && (
                          <p className="text-xs text-[var(--accent-light)] mt-1">
                            탭하여 연결 이유 보기 →
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Demo notice */}
          <div className="mt-5 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-xs text-amber-700">
              ✨ <strong>샘플 데모</strong> — 실제 서비스에서는 어떤 키워드든 AI가 실시간으로 책 지도를 생성합니다.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
