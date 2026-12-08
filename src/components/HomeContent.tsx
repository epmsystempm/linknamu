"use client";

import { useEffect, useRef, useState } from "react";
import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import LanguageToggle from "@/components/LanguageToggle";
import { profile, links, type Lang } from "@/data/profile";

type Props = {
  initialLang: Lang;
};

export default function HomeContent({ initialLang }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const chosenByUser = useRef(false);
  // 받기 전에는 모두 0, 받으면 실제 값으로 갱신
  const [clicks, setClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Record<string, number> | null) => {
        if (!data) return;
        // 응답이 오기 전에 누른 클릭은 그대로 살려 둔다
        setClicks((prev) => {
          const next = { ...data };
          for (const [id, count] of Object.entries(prev)) {
            next[id] = Math.max(next[id] ?? 0, count);
          }
          return next;
        });
      })
      .catch(() => {});
  }, []);

  const handleLinkClick = (id: string) => {
    // 화면은 바로 +1, 저장은 뒤에서 (새 탭이 열려도 요청이 끝까지 가도록 keepalive)
    setClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch(`/api/clicks/${encodeURIComponent(id)}`, { method: "POST", keepalive: true }).catch(
      () => {},
    );
  };

  // 브라우저에서 OS 언어를 한 번 더 확인 (사용자가 직접 고르기 전까지만)
  useEffect(() => {
    if (chosenByUser.current) return;
    const osLang = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase();
    setLang(osLang.startsWith("ko") ? "ko" : "en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleChange = (next: Lang) => {
    chosenByUser.current = true;
    setLang(next);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* 유리 효과가 살아나도록 뒤에 깔아 두는 부드러운 색 번짐 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#ffc9a8] opacity-50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-[55%] h-80 w-80 rounded-full bg-[#ffd9b8] opacity-60 blur-3xl"
      />

      <div className="absolute right-5 top-5 z-10 sm:right-8 sm:top-8">
        <LanguageToggle lang={lang} onChange={handleChange} />
      </div>

      <div className="relative mx-auto flex w-full max-w-md flex-col items-center px-7 pb-20 pt-24 sm:px-8 sm:pt-28">
        <ProfileHeader name={profile.name} bio={profile.bio[lang]} imageUrl={profile.imageUrl} />

        <ul className="mt-12 flex w-full flex-col gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard
                link={link}
                clicks={clicks[link.id] ?? 0}
                onClick={() => handleLinkClick(link.id)}
              />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
