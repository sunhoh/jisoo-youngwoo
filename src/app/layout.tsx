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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${suit.variable} ${script.variable} ${serif.variable} ${playball.variable} ${amatic.variable} ${patrick.variable} ${neucha.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <main className="mx-auto min-h-dvh max-w-invite bg-paper">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
