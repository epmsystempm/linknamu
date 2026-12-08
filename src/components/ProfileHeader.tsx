import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  imageUrl: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/50 p-1.5 shadow-[0_10px_40px_rgba(170,110,80,0.18)] ring-1 ring-white/80 backdrop-blur-md">
        <Image
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-[1.65rem] font-bold tracking-tight text-stone-800">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-[0.95rem] leading-relaxed text-stone-500">
        {bio}
      </p>
    </header>
  );
}
