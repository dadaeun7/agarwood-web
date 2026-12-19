export interface SubMenuItem {
  label: string;
  href: string;
}

export interface MenuItem {
  id: string;
  label: string;
  href: string;
  subMenus: SubMenuItem[];
}

export const NAV_MENUS: MenuItem[] = [
  {
    id: "about",
    label: "ABOUT",
    href: "#about",
    subMenus: [
      { label: "협회 소개", href: "#about" },
      { label: "설립 철학 & 비전", href: "#about-purpose" },
      { label: "IAA & IAMA", href: "#about-iaa-iama" },
      { label: "걸어온 길", href: "/about/history" },
    ],
  },
  {
    id: "science",
    label: "SCIENCE",
    href: "#science",
    subMenus: [
      { label: "베트남 침향의 가치", href: "#science" },
      { label: "IAA의 차별점", href: "#science" },
      { label: "참향 연구", href: "#science-analysis" },
    ],
  },
  {
    id: "agarwood",
    label: "AGARWOOD",
    href: "#agarwood",
    subMenus: [
      { label: "침향의 탄생", href: "#agarwood" },
      { label: "침향의 효능", href: "#agarwood-efficacy" },
      { label: "자연산과 재배산", href: "#agarwood-difference" },
      { label: "침향 갤러리", href: "#agarwood-gallery" },
    ],
  },
  {
    id: "journal",
    label: "JOURNAL",
    href: "#journal",
    subMenus: [
      { label: "침향 역사", href: "#journal" },
      { label: "침향 명상", href: "#journal-archive" },
      { label: "침향 클래스", href: "#journal-archive" },
    ],
  },
  {
    id: "experience",
    label: "EXPERIENCE",
    href: "#experience",
    subMenus: [
      { label: "언론 보도", href: "#experience" },
      { label: "IAA 제품 소개", href: "#experience" },
      { label: "참향 Q&A", href: "#experience-contact" },
    ],
  },
];
