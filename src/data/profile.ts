// 프로필과 링크 카드 데이터입니다. 내용을 바꿀 때는 이 파일만 수정하면 됩니다.

export type Lang = "ko" | "en";

export type Profile = {
  name: string;
  bio: Record<Lang, string>;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  description: string;
  url: string;
  // 제목 글자 대신 표시할 로고 이미지 (public/ 기준 경로, 선택)
  icon?: { src: string; width: number; height: number };
};

export const profile: Profile = {
  name: "EPM T/9",
  bio: {
    ko: "조선/해양산업을 위한 신생산관리시스템",
    en: "New Project System for Shipbuilding and Offshore",
  },
  imageUrl: "/T9.png",
};

export const links: LinkItem[] = [
  {
    id: "epm-system",
    title: "EPM SYSTEM",
    icon: { src: "/EPM.png", width: 551, height: 122 },
    description: "www.epmsystem.com",
    url: "https://www.epmsystem.com/",
  },
  {
    id: "project-management",
    title: "Project Management",
    description: "www.epmsystem.com/mobile/#campus_images",
    url: "https://www.epmsystem.com/mobile/#campus_images",
  },
  {
    id: "aps",
    title: "APS",
    description: "www.epmsystem.com/mobile/#APS",
    url: "https://www.epmsystem.com/mobile/#APS",
  },
];
