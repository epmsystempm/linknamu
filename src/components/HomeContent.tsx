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
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
