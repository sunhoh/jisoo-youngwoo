import {
  Amatic_SC,
  Cormorant_Garamond,
  Gaegu,
  Neucha,
  Patrick_Hand_SC,
  Pinyon_Script,
  Playball,
} from "next/font/google";
import localFont from "next/font/local";

export const suit = localFont({
  variable: "--font-suit",
  display: "swap",
  src: [
    { path: "../fonts/SUIT-Light.woff2", weight: "300" },
    { path: "../fonts/SUIT-Regular.woff2", weight: "400" },
    { path: "../fonts/SUIT-Medium.woff2", weight: "500" },
    { path: "../fonts/SUIT-Bold.woff2", weight: "700" },
  ],
});

// 메인 타이틀 필기체 — The Californication 대체
export const script = Pinyon_Script({
  variable: "--font-pinyon",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// 영문 소제목 이탤릭 세리프 — HappyTimeTwo 대체
export const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

// 한글 손글씨 — 편지 본문 무드
export const handKo = Gaegu({
  variable: "--font-hand-ko",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

// 인트로 카드 날짜·이름 — 영문 필기체
export const playball = Playball({
  variable: "--font-playball",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// 인트로 카드 후보 — 길쭉한 스몰캡 손글씨 (얇은 400 말고 700)
export const amatic = Amatic_SC({
  variable: "--font-amatic",
  weight: "700",
  subsets: ["latin"],
  display: "swap",
});

// 인트로 카드 후보 — 둥근 스몰캡 손글씨
export const patrick = Patrick_Hand_SC({
  variable: "--font-patrick",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// 인트로 카드 후보 — 길쭉한 손글씨 (스몰캡이 아니라 uppercase 와 함께)
export const neucha = Neucha({
  variable: "--font-neucha",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});
