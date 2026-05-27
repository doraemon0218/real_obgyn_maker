import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "産婦人科専門医メーカー",
  description: "産婦人科専攻医向け専門医試験対策 & 非産婦人科医向け必須知識 — 公開ガイドライン準拠問題集",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="dark">
      <body>{children}</body>
    </html>
  );
}
