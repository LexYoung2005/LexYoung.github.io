import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "杨乐行 Lexing Yang | 数字孪生与机器人学习",
    template: "%s | Lexing Yang",
  },
  description: "杨乐行，已推免至北京航空航天大学软件工程博士，研究方向数字孪生。Research in digital twins, decision-aware learning, and robotic systems. FLIT & YAW.",
  metadataBase: new URL("https://lexyoung2005.github.io"),
  openGraph: {
    title: "Lexing Yang / 杨乐行",
    description: "Incoming Ph.D. student at Beihang University. Digital twins, robot learning, and decision-aware modeling.",
    type: "website",
    url: "https://lexyoung2005.github.io",
    images: [{ url: "/images/research/yaw-overview.webp", width: 1473, height: 948 }],
  },
};

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
