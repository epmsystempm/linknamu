import { headers } from "next/headers";
import HomeContent from "@/components/HomeContent";
import type { Lang } from "@/data/profile";

export default function Home() {
  // 첫 화면의 언어: 브라우저(OS) 언어가 한국어면 Korean, 그 외는 English
  const acceptLanguage = headers().get("accept-language") ?? "";
  const initialLang: Lang = acceptLanguage.trim().toLowerCase().startsWith("ko")
    ? "ko"
    : "en";

  return <HomeContent initialLang={initialLang} />;
}
