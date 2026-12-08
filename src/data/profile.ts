// 보여주기용 더미 데이터입니다. 실제 내용으로 이 파일만 교체하면 됩니다.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  description: string;
  url: string;
};

export const profile: Profile = {
  name: "EPM T/9",
  bio: "조선산업 생산관리시스템",
  imageUrl: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    description: "github.com/example",
    url: "https://github.com/example",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "linkedin.com/in/example",
    url: "https://www.linkedin.com/in/example",
  },
  {
    id: "blog",
    title: "Blog",
    description: "blog.example.com",
    url: "https://blog.example.com",
  },
];
