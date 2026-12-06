import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stock Simulator",
  description: "株式投資を学べるシミュレーター",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
