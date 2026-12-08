import type { Lang } from "@/data/profile";

type Props = {
  lang: Lang;
  onChange: (lang: Lang) => void;
};

const OPTIONS: { value: Lang; label: string }[] = [
  { value: "ko", label: "Korean" },
  { value: "en", label: "English" },
];

export default function LanguageToggle({ lang, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex rounded-full border border-white/70 bg-white/40 p-1 shadow-[0_4px_20px_rgba(170,110,80,0.10)] backdrop-blur-xl"
    >
      {OPTIONS.map((option) => {
        const active = option.value === lang;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
              active
                ? "bg-white/90 text-stone-800 shadow-sm"
                : "text-stone-500 hover:text-stone-800"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
