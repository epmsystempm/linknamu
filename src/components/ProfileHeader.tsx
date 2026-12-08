import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = {
  profile: Profile;
};

export default function ProfileHeader({ profile }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={112}
        height={112}
        priority
        className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md"
      />
      <h1 className="mt-4 text-2xl font-bold text-gray-900">{profile.name}</h1>
      <p className="mt-1 text-base text-gray-600">{profile.bio}</p>
    </header>
  );
}
