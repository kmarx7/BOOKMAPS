"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [count] = useState(247);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || status === "loading") return;

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-6 animate-scaleIn">
        <div className="text-4xl mb-3">🎉</div>
        <p className="font-semibold text-lg text-[var(--accent)]">등록 완료!</p>
        <p className="text-[var(--muted)] text-sm mt-1">
          베타 오픈 시 가장 먼저 알려드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일을 입력하세요"
          required
          className="flex-1 px-4 py-3 rounded-xl border-2 border-[var(--border)] bg-white text-sm focus:outline-none focus:border-[var(--accent)] transition-colors placeholder:text-gray-400"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-5 py-3 bg-[var(--accent-warm)] text-white rounded-xl font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading" ? "등록 중..." : "얼리어답터 등록"}
        </button>
      </form>
      {status === "error" && (
        <p className="text-red-500 text-xs mt-2">
          오류가 발생했습니다. 다시 시도해 주세요.
        </p>
      )}
      <p className="text-xs text-[var(--muted)] mt-2">
        현재 <strong className="text-[var(--foreground)]">{count}명</strong>이 대기 중 · 스팸 없음 · 언제든 해제 가능
      </p>
    </div>
  );
}
