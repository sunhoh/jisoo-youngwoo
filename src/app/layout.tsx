import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/toaster";
import { invitation } from "@/config/invitation";
import {
  amatic,
  neucha,
  patrick,
  playball,
  script,
  serif,
  suit,
} from "./fonts";
import "./globals.css";

const { share } = invitation;

export const metadata: Metadata = {
  title: "지수,영우 결혼합니다",
  description: "지수와 영우의 결혼식에 초대합니다.",
  openGraph: {
    type: "website",
    url: share.url,
    title: share.title,
    description: share.description,
    images: [
      {
        url: share.imageUrl,
        width: share.imageWidth,
        height: share.imageHeight,
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// 처음 열었을 때의 화면 높이를 --app-h 로 고정한다. 카카오톡 인앱 브라우저는 스크롤할 때 위아래 바가
// 숨었다 나오며 화면 크기 자체가 바뀌어 vh·svh·dvh 가 모두 따라 변하므로, 폭이 바뀔 때(회전)만 다시 잰다.
const FIX_APP_HEIGHT = `(function(){var w=0;function f(){if(innerWidth===w)return;w=innerWidth;document.documentElement.style.setProperty("--app-h",innerHeight+"px")}f();addEventListener("resize",f)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning // FIX_APP_HEIGHT 가 hydration 전에 style 을 바꾼다
      className={`${suit.variable} ${script.variable} ${serif.variable} ${playball.variable} ${amatic.variable} ${patrick.variable} ${neucha.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: FIX_APP_HEIGHT }} />
        <main className="mx-auto min-h-dvh max-w-invite bg-paper">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
