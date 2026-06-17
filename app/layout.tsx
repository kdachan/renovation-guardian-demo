import type { Metadata } from "next";

import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "裝修護航 | Web Demo",
  description:
    "屋主裝修顧問平台，提供源頭材料、透明報價、工程管治、驗收清單與家居護照。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
