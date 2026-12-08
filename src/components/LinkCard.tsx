import Image from "next/image";
import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  clicks: number;
  onClick: () => void;
};

export default function LinkCard({ link, clicks, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block w-full rounded-3xl border border-white/70 bg-white/45 px-10 py-5 text-center shadow-[0_8px_32px_rgba(170,110,80,0.12)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_12px_40px_rgba(170,110,80,0.18)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70"
    >
      <span className="flex items-center justify-center gap-2 text-[1.05rem] font-semibold tracking-tight text-stone-800">
        {/* 로고가 있으면 제목 글자 대신 로고만 표시 (제목은 대체 텍스트로 사용) */}
        {link.icon ? (
          <Image
            src={link.icon.src}
            alt={link.title}
            width={link.icon.width}
            height={link.icon.height}
            className="h-5 w-auto"
          />
        ) : (
          link.title
        )}
      </span>
      <span className="mt-1 block break-all text-[0.8rem] text-stone-500">
        {link.description}
      </span>
      <span
        aria-label={`클릭 ${clicks}회`}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-[0.7rem] font-medium tabular-nums text-stone-400"
      >
        {clicks.toLocaleString()}
      </span>
    </a>
  );
}
